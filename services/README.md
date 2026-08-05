# services/

The data-access layer — everything that talks to Google Drive lives
here, and nowhere else in the app does.

| File | Responsibility |
| --- | --- |
| `google-drive.ts` | Public API: `listFolderChildren`, `getFolderById`, `getFileById`, `getRootFolderId`. The only file that knows the Apps Script endpoint exists, builds its URL, or calls `fetch`. |
| `drive-schemas.ts` | Zod schemas validating the Apps Script's JSON response at runtime — the external HTTP boundary is never trusted with a raw type cast. |
| `errors.ts` | `DriveServiceError` + `DriveErrorCode` — every function above throws this, so callers can branch on `.code` instead of parsing message strings. |

Drive access itself goes through a **Google Apps Script Web App**
(`apps-script/Code.gs` at the project root — deployed separately, see
`apps-script/README.md`), not the `googleapis` Node SDK. No
service-account JSON key is needed; the script runs under the deploying
Google account's own Drive access.

This is a service layer only — no UI, no Route Handlers yet. A future
module wires Server Components (and possibly a `/api/revalidate` Route
Handler, since every fetch here is already tagged for
`revalidateTag()`) on top of these functions.
