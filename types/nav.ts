import type { LucideIcon } from "lucide-react";

/**
 * A single navigation entry, shared by the Sidebar (desktop) and the
 * mobile nav sheet — one data shape, rendered by one component
 * (components/layout/nav-item.tsx), so link markup/behavior never
 * needs to be duplicated between the two surfaces.
 */
export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  /** Shown but not clickable — used for sections not built yet. */
  disabled?: boolean;
  external?: boolean;
  /**
   * Disables next/link's default viewport prefetching. Set for any
   * route whose Server Component calls the live Google Drive service
   * layer — the Sidebar renders every nav item's Link on every page,
   * so without this, merely having the Sidebar on screen fires a Drive
   * request for every such section in the background, competing with
   * whatever the user actually navigated to. Apps Script Web Apps have
   * real concurrent-execution limits; this was a real, reproducible
   * cause of intermittent failures.
   */
  noPrefetch?: boolean;
}

/**
 * A NavItem plus the extra metadata config/routes.ts needs to double as
 * the single source of truth for the Sidebar nav AND the breadcrumb
 * trail (lib/breadcrumbs.ts looks routes up by href to get a title).
 */
export interface RouteMeta extends NavItem {
  /** Whether this route appears in the Sidebar/mobile nav. */
  showInNav?: boolean;
  /** Visual grouping in the Sidebar (separated by a divider). */
  group?: "primary" | "secondary";
}
