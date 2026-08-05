# NAAC Documentation Portal

A modern, static-feeling web app that acts as a live viewer over a Google
Drive folder hierarchy. Google Drive is the **only** source of truth — the
app never stores files locally, and every visit reflects Drive's current
state.

> **Status:** Project Foundation ✅ · Design System ✅ · Routing ✅ · Drive Service Layer ✅ · Explorer UI ✅ · File Preview ✅ · Live Search ✅ · Accessibility & Polish ✅ · Live Dashboard ✅
> `/dashboard` now shows real counts (folders, files, storage, file
> types, by-section and by-type breakdowns) instead of the sample
> numbers left over from the Routing module — see **Live Dashboard**
> below. `Button` and `Breadcrumb` also had a latent missing `"use
> client"` directive fixed (Radix `Slot` calls `createContext()` at
> module load, which isn't valid in a Server Component's import graph).
> Skip link, reduced-motion support, layout-matching loading skeletons,
> a generic empty-state primitive, and SEO metadata are all in. See
> **Accessibility & Polish** below for specifics.

## Tech Stack

| Layer      | Choice                                                |
| ---------- | ------------------------------------------------------ |
| Framework  | Next.js 15 (App Router, TypeScript)                    |
| Styling    | Tailwind CSS + shadcn/ui + Lucide React icons          |
| Motion     | Framer Motion                                          |
| Data       | Google Drive API v3 (via `googleapis`)                 |
| State      | TanStack Query (server data) + React Context (UI state)|
| Deployment | Vercel                                                  |

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in Google Drive credentials (Module 2)
npm run dev
```

Open http://localhost:3000.

## Folder Structure (as of Module 1)

```
naac-documentation-portal/
├── app/                          Next.js App Router routes
│   ├── layout.tsx                Root layout: fonts, metadata, MainLayout, providers
│   ├── page.tsx                  Home page (placeholder until Module 2)
│   ├── globals.css               Tailwind layers + design-token CSS variables
│   ├── icon.svg                  Favicon (App Router metadata-file convention)
│   ├── loading.tsx                Route-level loading UI (Next.js convention)
│   ├── error.tsx                  Route-level error boundary (Next.js convention)
│   ├── global-error.tsx           Root-layout-level error boundary (Next.js convention)
│   └── not-found.tsx              404 page (Next.js convention)
├── components/
│   ├── ui/                       shadcn/ui primitives: Button, Sheet, Separator,
│   │                              ScrollArea, Skeleton, Sonner toaster, ThemeToggle,
│   │                              LoadingSpinner
│   ├── layout/                   App shell
│   │   ├── navbar.tsx             Top bar: mobile menu trigger, brand, theme toggle
│   │   ├── sidebar.tsx            Desktop collapsible aside + mobile Sheet drawer
│   │   ├── nav-item.tsx           Single nav-link renderer shared by both surfaces
│   │   ├── footer.tsx             Site footer
│   │   └── main-layout.tsx        Composes Navbar + Sidebar + Footer around {children}
│   ├── providers/                 Adapters for third-party providers
│   │   ├── app-providers.tsx      Single entry point combining all providers
│   │   ├── theme-provider.tsx     Light/dark theme (next-themes)
│   │   └── query-provider.tsx     TanStack Query client
│   └── error-boundary.tsx         Reusable class-based boundary for wrapping any widget
├── context/                       Custom React Context (ours, not a library adapter)
│   └── sidebar-context.tsx        Sidebar open/collapsed state + useSidebar() hook
├── services/                      (reserved) Google Drive data-access layer — Module 2
├── lib/                            App infrastructure
│   ├── utils.ts                    `cn()` class-merge helper used everywhere
│   └── env.ts                      Validated, typed server env access (zod)
├── utils/                          Pure, portable helper functions
│   └── format.ts                   formatBytes / formatDate / truncate
├── styles/                         Non-CSS style presets
│   └── motion.ts                   Shared Framer Motion variants
├── hooks/                          (reserved) shared React hooks — Module 2+
├── types/
│   └── nav.ts                      NavItem type shared by Sidebar/Navbar
├── config/
│   ├── site.ts                     Site name/description constants
│   └── nav.ts                      Central nav item list
├── public/                         Static assets (currently just a README)
├── components.json                 shadcn/ui CLI config
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── .env.example                    Documents required env vars (Module 2)
```

### Why these folders exist

- **`components/ui`** — low-level primitives generated via the shadcn/ui
  CLI (`npx shadcn add <component>`) or hand-built in the same style.
  Never hand-duplicated; every new primitive goes here once and is
  reused everywhere.
- **`components/layout`** — the app shell. Pages never import
  Navbar/Sidebar/Footer directly — `app/layout.tsx` renders `MainLayout`
  once, around every page.
- **`components/providers` vs `context/`** — a deliberate split.
  `components/providers` holds components that adapt a *third-party*
  library into the tree (`next-themes`, TanStack Query) — nothing custom
  to reason about. `context/` holds Context objects that are genuinely
  ours (e.g. sidebar state) — no library behind them. If you're adding
  app-specific shared state, it goes in `context/`; if you're wiring up
  an external library, it goes in `components/providers`.
- **`lib/` vs `utils/`** — another deliberate split. `lib/` is app
  infrastructure with opinions about *this* app (`env.ts` knows this
  app's required variables; `utils.ts`'s `cn()` is tied to this app's
  Tailwind setup). `utils/` is pure, portable functions with zero
  knowledge of the app — `formatBytes`, `formatDate`, etc. — that could
  be dropped into any project unchanged.
- **`styles/`** — CSS design tokens live in `app/globals.css` (Next.js
  convention keeps global CSS there). `styles/` is for things that can't
  be CSS at all, like Framer Motion variant objects.
- **`services/`** — reserved and intentionally empty. Module 2 adds the
  Google Drive client here; nothing outside this folder is allowed to
  import `googleapis` directly.
- **`hooks/`, `types/`, `config/`** — `types/nav.ts` and `config/{site,nav}.ts`
  are populated now since the app shell needed them; `hooks/` stays
  reserved until Module 2's Drive data-fetching hooks.

## Error Handling & Loading States

Three layers, each with a distinct job:

1. **`app/error.tsx`** — Next.js's per-route error boundary. Catches
   render/data errors anywhere under `app/` and shows a retry UI without
   a full page reload.
2. **`app/global-error.tsx`** — only fires if the root layout itself
   throws. Deliberately has zero dependencies on the rest of the app (no
   shared components, no Tailwind) so it can't itself fail.
3. **`components/error-boundary.tsx`** — a plain React class component
   for isolating one widget inside an otherwise-working page (e.g. a
   single file preview panel in a later module), so one broken section
   doesn't take down the whole page.

`app/loading.tsx` (route-level) and `components/ui/loading-spinner.tsx`
(reusable, drop in anywhere) cover loading states the same way.

## Design System Notes

- All colors are CSS variables (`app/globals.css`) consumed via
  `tailwind.config.ts`, following the shadcn/ui convention — this is what
  makes light/dark theming a variable swap instead of a class-name
  rewrite.
- A dedicated `explorer.*` token set (`--explorer-hover`,
  `--explorer-selected`, ...) is already defined for the upcoming
  Explorer-style folder/file tree (Module 3), so its hover/selection
  states are themeable from day one instead of hard-coded later.

## Routing & Breadcrumbs

All routes are plain App Router pages under `app/` — `/`, `/dashboard`,
`/iqac`, `/naac`, `/search`, `/recent`, `/about`, `/contact`,
`/settings` (plus the non-nav `/style-guide`). Every one is wrapped in
`MainLayout` automatically via `app/layout.tsx` — no page imports
Navbar/Sidebar/Footer/breadcrumb itself.

**One registry drives both nav and breadcrumbs:** `config/routes.ts` is
the single list of `{ href, title, icon, group }` entries.
`config/nav.ts` filters it for the Sidebar; `lib/breadcrumbs.ts` looks
it up by `href` to title each breadcrumb segment (falling back to a
title-cased URL segment for anything unregistered — which is what lets
Module 3's dynamic Drive folder paths get reasonable breadcrumbs with
zero extra code). Add a page, add one entry to `routes.ts`, and both
the Sidebar and its breadcrumb trail are correct automatically.

`components/layout/route-breadcrumb.tsx` renders that trail once,
inside `MainLayout`, and hides itself entirely on `/` (a lone "Home"
crumb has no information).

**Route-level loading:** every route folder has its own `loading.tsx`
(all built on the shared `LoadingSpinner`) — Next.js shows these
automatically per-segment while that route's server component runs.
This is separate from `app/loading.tsx`, which only covers `/` itself.

**Pages needing interactivity but also `metadata`** (which requires
staying a Server Component) split the interactive part into a small
Client Component instead — see `components/forms/contact-form.tsx`
(`/contact`) and `components/settings/appearance-settings.tsx`
(`/settings`). This is the same pattern `components/cards/
file-card-demo.tsx` already used for `/style-guide` and `/recent`.

## Google Drive Service Layer

Drive access is a **service layer only** at this stage — `services/`
exports plain async functions; nothing renders them yet (that's the
Explorer UI module next). It's implemented via a **Google Apps
Script**, not the `googleapis` Node SDK:

```
Google Drive → apps-script/Code.gs (deployed at script.google.com) → services/google-drive.ts (fetch) → future pages
```

**Why Apps Script instead of the Node SDK:** the script runs under your
own Google account's Drive access, so there's no service-account JSON
key to generate, store as a secret, or rotate — just an exec URL and an
optional shared token. See **`apps-script/README.md`** for the
one-time deployment steps (create the script, enable the Drive
advanced service, deploy as a Web App, copy the URL into `.env.local`).

**Service layer (`services/google-drive.ts`):**

| Function | Purpose |
| --- | --- |
| `listFolderChildren(folderId?)` | Folder's own metadata + its direct child folders/files. Omit `folderId` for the configured root. |
| `getFolderById(folderId)` | Single folder's metadata. |
| `getFileById(fileId)` | Single file's metadata — `name`, `id`, `parentId`, `mimeType`, `modifiedTime`, `size`, `thumbnailLink`, `previewLink`, `downloadLink`. |
| `getRootFolderId()` | Reads `GOOGLE_DRIVE_ROOT_FOLDER_ID` — the only place a folder ID comes from config rather than an argument. |

**Reliability, by layer:**
- `services/errors.ts` — every function throws a typed `DriveServiceError` (`CONFIG_ERROR`, `NOT_FOUND`, `NETWORK_ERROR`, `TIMEOUT`, `INVALID_RESPONSE`, ...) instead of a plain `Error`, so callers can branch on `.code`.
- `services/drive-schemas.ts` — the Apps Script's JSON response is validated with zod before anything trusts its shape; a bad deployment fails as `INVALID_RESPONSE`, not a runtime crash three components later.
- Requests time out after 15s (`AbortController`) rather than hanging.

**Caching, two layers:**
- Next.js's persistent fetch cache (`next: { revalidate: DRIVE_CACHE_REVALIDATE_SECONDS, tags }`) — survives across requests, tagged per action+ID so a future `revalidateTag()` call could invalidate instantly instead of waiting out the window.
- React's `cache()` around the raw fetch — dedupes repeated calls for the same URL within one server render (e.g. a breadcrumb resolving the same folder a page body also needs).

## Explorer UI

`/naac` and `/iqac` now render live Google Drive data through the
service layer built in the previous module — nothing here calls
`fetch` or knows the Apps Script endpoint exists; both routes only
call `services/google-drive.ts` functions.

**Routing:** both use an optional catch-all —
`app/naac/[[...folderPath]]/page.tsx` — so `/naac` and
`/naac/<id>/<id>/...` are one file. Each URL segment is a live Drive
folder ID (never hardcoded); clicking a `FolderCard` navigates to
`{basePath}/{folder.id}`.

**Shared logic, not duplicated:** `components/explorer/drive-folder-page.tsx`
is the one implementation both routes call — it resolves the current
folder, resolves real names for every ancestor ID in the URL (for the
breadcrumb), and renders `DriveExplorer`. A future live section reuses
this instead of re-deriving the same logic.

**`/naac` and `/iqac` both resolve their own subfolder by name** under
the configured Drive root — `findChildFolderByName(rootId, "NAAC Application")` and
`findChildFolderByName(rootId, "IQAC")` respectively
(`services/google-drive.ts`), matching case-insensitively. Neither
section has its own env var or hardcoded folder ID; if the Drive root
doesn't contain a matching subfolder yet, that section falls back to
its original sample content with an explanatory note instead of
erroring.

**Breadcrumbs for dynamic segments:** `lib/breadcrumbs.ts`'s title
lookup previously only knew about `config/routes.ts`'s static entries.
It now also accepts a `titleOverrides` map, carried by
`context/breadcrumb-context.tsx` and handed down from a Server
Component page via `components/layout/set-breadcrumb-titles.tsx` — that
component renders nothing and runs no Drive logic itself; it just
carries the names the page already fetched server-side into the
client-rendered `RouteBreadcrumb`.

**`/recent`** calls the new `getRecentFiles()` (added to
`services/google-drive.ts` this module) — a bounded breadth-first crawl
from the root, since the Apps Script backend has no single "recent
files across the whole tree" query. Depth-limited (default 2 levels) on
purpose; see that function's doc comment for the tradeoff, and for why
the fix (if a deep tree ever needs it) would be a dedicated Apps Script
action rather than a deeper crawl here.

**File cards now open real links:** `components/explorer/drive-file-grid.tsx`
opens each file's actual Drive `previewLink`/`downloadLink` (in a new
tab) rather than a fake toast — that was only ever a `/style-guide` /
`/recent`-sample-data stand-in (`components/cards/file-card-demo.tsx`,
still used by `/style-guide` and untouched). An in-app preview, instead
of opening Drive's own viewer, is a later module.

**One config change:** `next.config.ts`'s `experimental.typedRoutes`
was removed. It was harmless while every route was static, but folder
URLs are now built from live data at request time, which that feature
isn't built for — and unlike `next dev`, a real `next build` (needed
for Vercel) type-checks strictly enough to fail on it.

## Reliability Fixes (Explorer follow-up)

Real usage against a live, multi-level Drive tree surfaced intermittent
`NETWORK_ERROR`s opening folders. Root causes found by review, all
fixed in `services/google-drive.ts` and the section pages:

- **Sidebar prefetch storm.** `next/link` prefetches every visible link
  by default. The Sidebar is on every page, so IQAC/NAAC/Recent were
  firing live Drive requests in the background just from being visible
  on screen — competing with whatever the user actually clicked.
  Fixed by a `noPrefetch` flag (`types/nav.ts`, set in
  `config/routes.ts` for those three routes, applied in
  `components/layout/nav-item.tsx`).
- **A genuinely redundant call.** `/naac` and `/iqac` re-resolved their
  section's subfolder ID (an extra `listFolderChildren` call) on
  *every* nested navigation, even though it's only needed at the
  section's own top level — a nested URL already names its folder
  directly. Now skipped once `folderPath` is non-empty.
- **Unbounded concurrent crawl.** `/recent`'s crawl fired every sibling
  folder's request at once via `Promise.all`; changed to a sequential
  walk. Apps Script Web Apps have real concurrent-execution limits.
  The same fix applied to breadcrumb ancestor-name resolution in
  `components/explorer/drive-folder-page.tsx`.
- **No retry.** `fetchDriveJson` now retries up to 3 attempts with
  exponential backoff (400ms, 800ms) for `NETWORK_ERROR`/`TIMEOUT`
  specifically — not for a bad HTTP status or malformed JSON, since
  those indicate a config/deployment problem retrying won't fix. The
  request timeout was also raised (15s → 20s) to tolerate Apps
  Script cold starts.

## File Preview

Clicking a file card in `/naac`, `/iqac`, or `/recent` now opens
`components/explorer/file-preview-dialog.tsx` — a Dialog embedding
Google Drive's own preview endpoint (`drive.google.com/file/d/<id>/preview`)
in an iframe, rather than opening Drive's viewer in a new tab. That
endpoint is Drive's dedicated embed URL (distinct from `webViewLink`,
our `previewLink` field, which sends an `X-Frame-Options` header that
blocks iframe embedding) and works generically across PDFs, images,
Office documents, and native Google Docs/Sheets/Slides — Drive picks
the right internal viewer itself, so there's no mimeType branching in
this app.

Not every file type previews perfectly (Drive decides what it can
render inline, and shows its own "can't preview this" message inside
the iframe when it can't) — "Open in Drive" and "Download" are always
shown alongside it as a guaranteed fallback, using the real
`previewLink`/`downloadLink` already returned by the service layer.

This lives in `components/explorer/drive-file-grid.tsx` (owns the
`previewFile` state) + `file-preview-dialog.tsx` (the dialog itself) —
`/style-guide`'s sample `FileCard`s (`components/cards/file-card-demo.tsx`)
are untouched and still just toast, since they use fake IDs Drive
can't actually preview.

## Live Search

`/search` is a plain GET `<form>` — no client JS, no TanStack Query.
Submitting navigates to `/search?q=...`; the page (a Server Component)
reads `searchParams` and calls `searchDrive()`
(`services/google-drive.ts`), which is what actually returns folder/file
data. The URL is the entire query state, which also makes a search
result shareable as a link.

**What it searches, honestly:** folder and file **names**, case-
insensitive substring match — not Drive's `fullText` (file *content*)
search. `apps-script/Code.gs` doesn't expose a fullText-search action,
and adding one wasn't worth touching the working backend for this
module. If content search is ever needed, the fix is a dedicated Apps
Script action; `searchDrive()`'s signature and the `/search` page
wouldn't need to change either way.

**How it works without a native search query:** `searchDrive()` reuses
`crawlFolderTree()` — the same bounded, sequential crawl `getRecentFiles()`
already used (both were unified onto one shared helper this module,
rather than each re-walking the tree separately) — across each section
in `config/drive-sections.ts`, then filters by name. Default depth is 5
levels (deeper than `/recent`'s 2, since a missed search result is a
worse experience than a missed "recent" one) — adjustable via
`searchDrive(query, { maxDepth })`.

**Cross-section results:** a search can match folders in both NAAC and
IQAC at once. Each result is tagged with `sectionBasePath` ("/naac" or
"/iqac") so `components/explorer/search-results.tsx` can link each one
into the right section — unlike `DriveFolderGrid`, which assumes every
folder in a listing shares one `basePath` (true for a normal folder
view, not true for search).

**One de-duplication, in passing:** `/naac` and `/iqac` previously each
hardcoded their own section's Drive folder name inline. Both now read
it from `config/drive-sections.ts` — the same list `searchDrive()`
iterates — so the name is declared exactly once.

## Accessibility & Polish

**Skip link.** `components/layout/main-layout.tsx` now renders a
visually-hidden "Skip to content" link, focusable-first via keyboard,
jumping straight to `<main id="main-content" tabIndex={-1}>` — lets
keyboard/screen-reader users bypass the Navbar and Sidebar on every
page instead of tabbing through them each time.

**Reduced motion, at two levels** (both needed — neither covers the
other):
- `app/globals.css` adds the standard global CSS override
  (`animation-duration`/`transition-duration` → near-zero under
  `prefers-reduced-motion: reduce`), covering everything CSS-driven:
  Radix's Dialog/Sheet open/close transitions, Tailwind's `animate-*`
  utilities, hover transitions.
- Framer Motion animates via JS-driven transforms, not CSS transitions,
  so that override doesn't reach it. `components/layout/page-transition.tsx`
  and `components/cards/item-grid.tsx` now call `useReducedMotion()`
  explicitly and skip the animated wrapper entirely (plain `div`)
  when it's set.

**Landmarks.** Sidebar's `<nav>` now has `aria-label="Main navigation"`,
distinguishing it from the breadcrumb's own `<nav aria-label="breadcrumb">`
for screen-reader users navigating by landmark.

**Decorative icons** in `FolderCard`/`FileCard`/`EmptyState` are marked
`aria-hidden="true"` — the name/description text next to them already
conveys the information, so the icon doesn't need its own
announcement.

**Search input** now has `aria-label="Search folders and files"` — a
placeholder alone isn't an accessible name (it disappears once there's
a query, and isn't reliably read by all screen readers as a label).

**Empty states, unified.** `components/ui/empty-state.tsx` is now the
one generic primitive (icon + optional title + description);
`ExplorerEmptyState` is a thin preset on top of it rather than its own
implementation. `/recent`'s "no files" case switched from a plain
`Muted` line to the same component every other empty state uses.

**Loading states now match their page's layout.** `components/ui/skeleton.tsx`
existed since the Design System module but was never actually used
anywhere. `components/explorer/explorer-loading.tsx` uses it to build
a heading-plus-card-grid skeleton, and `/naac`, `/iqac`, `/recent`, and
`/search`'s `loading.tsx` all use it instead of a centered spinner —
no layout shift once real content arrives. The skeleton shapes are
`aria-hidden`; a single `role="status"` + sr-only text is what's
actually announced.

**SEO/metadata polish.** `app/layout.tsx`'s metadata now reads from
`siteConfig` instead of duplicating the site name/description inline,
and adds `metadataBase` + Open Graph/Twitter fields for link-sharing
previews. `app/robots.ts` and `app/sitemap.ts` (Next.js's metadata-file
convention) were added, both reading from the existing
`config/routes.ts` registry rather than listing pages a third time —
live Drive folder paths under `/naac`/`/iqac` are deliberately excluded
from the sitemap (nothing stable to point a crawler at).

## Live Dashboard

`/dashboard` had been showing static sample numbers since the Routing
module ("connected to live Google Drive counts in a later module") —
that module never got explicitly scheduled, so this closes the gap.
`getDriveStats()` (`services/google-drive.ts`) computes everything
below by composing the existing `crawlFolderTree`/`listFolderChildren`,
same pattern as `getRecentFiles`/`searchDrive` — no dedicated Apps
Script action needed.

**What's shown:** total folders, total files, storage used (sum of
every file's `size`), and distinct file-type count, plus a secondary
row (files updated this week, most recent modification time) and two
breakdowns — by section (NAAC vs IQAC counts, each linking into that
section) and by file type (a simple CSS-width bar list — no charting
library is installed, and six proportion bars didn't need one).

**No "Contributors" stat.** That would need Drive's `lastModifyingUser`
field, which `apps-script/Code.gs` doesn't currently request — adding
it wasn't worth a backend change for one Dashboard card. File-type
grouping reuses `lib/file-icons.ts`'s existing mimeType/extension →
label mapping rather than a second copy of that table.

**Bug fixed in passing:** the initial version of `getDriveStats()`
referenced the `DriveStats` type without importing it — caught before
this got documented as "done," fixed alongside adding the richer stats
above.

## Roadmap (subsequent modules)

1. ~~Project setup & architecture foundation (app shell, theming, error/loading/404)~~ ✅
2. ~~Complete UI design system (tokens, primitives, FolderCard/FileCard)~~ ✅
3. ~~Routing (all primary routes, breadcrumbs, route-level loading)~~ ✅
4. ~~Google Drive service layer (Apps Script backend, typed/cached/validated reads)~~ ✅
5. ~~Explorer UI (live nested folder browsing, dynamic breadcrumbs, /recent)~~ ✅
6. ~~File preview (in-app PDF/image/doc viewer, rather than opening Drive's own viewer in a new tab)~~ ✅
7. ~~Live search (name search across NAAC/IQAC, via listFolderChildren — see Live Search below)~~ ✅
8. ~~Accessibility pass, empty states, final polish~~ ✅
9. Deployment & CI on Vercel

Each module only adds/modifies the files it needs — existing files are
never regenerated wholesale.
