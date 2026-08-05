import { routes } from "@/config/routes";

/**
 * Derived, not hand-maintained: every route with `showInNav: true` in
 * config/routes.ts appears here automatically, grouped for the
 * Sidebar/mobile nav (see components/layout/sidebar.tsx). Add a route
 * to routes.ts and it shows up here with no further changes.
 */
export const mainNav = routes.filter((route) => route.showInNav);
