# public/

Static assets served as-is at the site root (e.g. `public/foo.png` →
`/foo.png`). Currently empty — the favicon lives at `app/icon.svg`
instead, using Next.js's App Router metadata-file convention, and the
Navbar brand mark is an inline Lucide icon rather than an image file.

Add things here when they're genuinely static and need a stable public
URL — e.g. `robots.txt`, `site.webmanifest`, or Open Graph images added
in a later module.
