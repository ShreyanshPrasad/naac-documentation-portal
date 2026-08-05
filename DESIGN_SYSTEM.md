# Design System

Live, interactive reference: run the app and open **`/style-guide`**.
This file is the written companion — read it alongside that page.

## Typography

Implemented as components in `components/ui/typography.tsx`, not ad-hoc
Tailwind classes. Always import `H1`/`H2`/`H3`/`H4`/`Lead`/`P`/`Muted`/
`Small`/`InlineCode` rather than hand-writing `text-2xl font-semibold`.

| Component    | Style                          | Use for                        |
| ------------ | ------------------------------- | ------------------------------- |
| `H1`         | `text-3xl/4xl font-bold`        | Page titles                     |
| `H2`         | `text-2xl font-semibold`        | Section titles                  |
| `H3`         | `text-xl font-semibold`         | Card / subsection titles        |
| `H4`         | `text-lg font-medium`           | Minor headings                  |
| `Lead`       | `text-lg text-muted-foreground` | Intro paragraphs                |
| `P`          | `text-sm leading-relaxed`       | Body copy                       |
| `Muted`      | `text-sm text-muted-foreground` | Secondary / meta text           |
| `Small`      | `text-xs`                       | Captions, timestamps, counts    |
| `InlineCode` | `font-mono text-xs`             | File names, paths               |

Font families: **Inter** (sans, UI/body) and **JetBrains Mono** (mono,
file names / code), loaded via `next/font/google` in `app/layout.tsx`.

## Spacing

Tailwind's default 4px grid, used consistently rather than arbitrary
values:

- `gap-2` — tight groups (icon + label)
- `gap-3` / `gap-4` — related elements within a component (card internals)
- `gap-6` / `gap-8` — separation between sections
- `p-4` — compact cards (FolderCard/FileCard)
- `p-6` — standard cards, dialogs, page padding

## Color Palette

Every color is an HSL CSS variable in `app/globals.css`, consumed via
`tailwind.config.ts`'s `hsl(var(--x))` pattern — this is what makes
light/dark mode a variable swap instead of a class-name rewrite.

**Core:** `background`, `foreground`, `card`, `popover`, `primary`,
`secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`.

**Semantic (added this module):** `success`, `warning`, `info` — each
with a matching `-foreground` pair, used by `Badge` and future status
indicators.

**Explorer-specific:** `explorer-hover`, `explorer-selected`,
`explorer-selected-foreground`, `explorer-border` — hover/active states
for the Sidebar nav and FolderCard/FileCard, kept separate from the
generic `accent` token so the file-tree UI can be retuned independently.

## Component Inventory

### Primitives (`components/ui/`)

| Component      | Built on                          |
| --------------- | ---------------------------------- |
| Button          | `@radix-ui/react-slot` (asChild)   |
| Card            | plain markup                       |
| Dialog          | `@radix-ui/react-dialog`           |
| Sheet           | `@radix-ui/react-dialog`           |
| Input / Textarea | plain markup                      |
| Label           | `@radix-ui/react-label`            |
| DropdownMenu    | `@radix-ui/react-dropdown-menu`    |
| Tooltip         | `@radix-ui/react-tooltip`          |
| Badge           | plain markup + `cva` variants      |
| Breadcrumb      | plain markup (no Radix package exists for this) |
| Separator       | `@radix-ui/react-separator`        |
| ScrollArea      | `@radix-ui/react-scroll-area`      |
| Skeleton        | plain markup                       |
| LoadingSpinner  | plain markup + lucide `Loader2`    |
| ThemeToggle     | `next-themes`                      |
| Typography      | plain markup                       |

### App shell (`components/layout/`)

Navbar, Sidebar (desktop collapsible aside + mobile Sheet drawer, one
shared `NavItemLink` renderer), Footer, MainLayout (composition root),
PageTransition (route-change fade).

### Domain cards (`components/cards/`)

`FolderCard`, `FileCard` — presentational, fed by `FolderCardData`/
`FileCardData` (`types/file-system.ts`). Field names mirror Google
Drive's `files.list` resource (`name`, `mimeType`, `size`,
`modifiedTime`) so Module 2's real Drive data drops in without a rename
pass. `ItemGrid` lays these out in a responsive, staggered-entrance
grid — reused wherever a folder/file listing appears.

## Animation

All Framer Motion variants live in `styles/motion.ts` — `fadeIn`,
`fadeInUp`, `slideInFromLeft`, `staggerContainer`. Never define a
transition curve inline; import from here so motion feels consistent
app-wide. Currently used by: `PageTransition` (route fade), `ItemGrid`
(staggered card entrance), `Sheet` (mobile sidebar slide, via
`tailwindcss-animate` data-state classes rather than Framer Motion,
since it's driven by Radix's open/closed state).

## Dark Mode / Light Mode

`next-themes`, `attribute="class"`, defaults to `system`. Toggle via the
button in the Navbar (`components/ui/theme-toggle.tsx`). Every token
above has a `.dark` override in `app/globals.css` — components should
never hard-code a light- or dark-specific color.

## Responsive Layout

- Sidebar: hidden `<aside>` below `md`, replaced by a Sheet drawer
  triggered from the Navbar's menu button.
- `ItemGrid`: `grid-cols-2` → `sm:grid-cols-3` → `md:grid-cols-4` →
  `lg:grid-cols-5`.
- Navbar brand label hides below `sm` (`hidden sm:inline`), icon always
  visible.
