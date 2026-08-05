# Deploying the Drive service (Google Apps Script)

`Code.gs` in this folder is **not** part of the Next.js app and isn't
built or deployed by `npm`/Vercel — it's a separate script that runs on
Google's servers. Deploy it once, then point the Next.js app at its URL
via `.env.local`.

## 1. Create the Apps Script project

1. Go to [script.google.com](https://script.google.com) → **New project**.
2. Rename it (top-left) to something like `naac-portal-drive-service`.
3. Delete the default empty `Code.gs` content and paste in the contents
   of `Code.gs` from this folder.

## 2. Enable the Drive API advanced service

The script uses the `Drive` object (Drive API v3), which isn't
available by default — it must be turned on per-project:

1. In the left sidebar, click **Services** (the `+` icon).
2. Find **Drive API** in the list, click **Add**.
3. Confirm it now appears in the sidebar as `Drive`.

## 3. Set the shared-secret token (recommended)

Without this, anyone who obtains the deployed URL can query any
folder/file ID your Google account can see — the URL itself is the only
thing protecting it.

1. Click the gear icon (**Project Settings**) in the left sidebar.
2. Under **Script Properties**, click **Add script property**.
3. Key: `API_TOKEN`. Value: any long random string (e.g. generate one
   with `openssl rand -hex 32` locally).
4. Save. Copy this same value into the Next.js app's
   `GOOGLE_APPS_SCRIPT_TOKEN` (`.env.local`).

## 4. Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" → **Web app**.
3. Description: anything (e.g. "v1").
4. **Execute as:** `Me` (your account) — this is what gives the script
   Drive access; it does **not** give the caller access to your whole
   Drive, only to whatever the script code explicitly reads.
5. **Who has access:** `Anyone` — required for the Next.js server to
   call it without a Google OAuth flow. This is safe as long as you set
   `API_TOKEN` above and never expose the URL to the browser (it's only
   ever called from `services/google-drive.ts`, server-side).
6. Click **Deploy**, authorize the requested permissions (Drive
   read-only), and copy the **Web app URL** — it ends in `/exec`.

## 5. Configure the Next.js app

In `.env.local`:

```bash
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycb.../exec
GOOGLE_APPS_SCRIPT_TOKEN=<the same value as API_TOKEN above>
GOOGLE_DRIVE_ROOT_FOLDER_ID=<the folder ID from your Drive folder's URL>
```

## 6. Verify it directly (optional, before wiring up any app code)

Visit in a browser (this is a GET request, safe to test manually):

```
https://script.google.com/macros/s/AKfycb.../exec?action=getFolder&folderId=<ROOT_FOLDER_ID>&token=<API_TOKEN>
```

You should get back JSON like:

```json
{ "ok": true, "data": { "type": "folder", "id": "...", "name": "...", ... } }
```

If instead you see an HTML sign-in page, the deployment's **Who has
access** setting isn't `Anyone` — redo step 4.

## Redeploying after editing Code.gs

Apps Script Web App URLs are versioned — editing `Code.gs` does **not**
update the live `/exec` URL until you deploy again:

**Deploy → Manage deployments → (pencil icon) → Version: New version → Deploy.**

The `/exec` URL stays the same across this, so no `.env.local` change is
needed for updates — only for a brand new deployment.
