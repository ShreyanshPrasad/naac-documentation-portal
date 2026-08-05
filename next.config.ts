import type { NextConfig } from "next";

/**
 * Next.js configuration.
 *
 * Notes for this project:
 * - `images.remotePatterns` allows Next/Image to optimize thumbnails that
 *   Google Drive serves (drive.google.com / lh3.googleusercontent.com).
 * - We do NOT use `output: "export"` because the app relies on server-side
 *   route handlers (API routes) that call the Google Drive API on-demand.
 *   Nothing is statically baked in at build time — every request reflects
 *   the live state of Google Drive.
 * - `experimental.typedRoutes` was tried in an earlier module and removed
 *   here: this app's folder routes (app/naac/[[...folderPath]]/, etc.)
 *   are built from live Google Drive IDs at request time, not known
 *   ahead of time — typedRoutes' static `href` typing fights that, and
 *   `next build` (unlike `next dev`) type-checks strictly enough to
 *   fail on it.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "*.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
