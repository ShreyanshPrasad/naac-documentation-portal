import {
  BookOpen,
  Clock,
  FolderTree,
  Home,
  Info,
  LayoutDashboard,
  Mail,
  Search,
  Settings,
} from "lucide-react";
import type { RouteMeta } from "@/types/nav";

/**
 * Every real route in the app is registered here exactly once. Two
 * consumers read from this same array instead of maintaining their own
 * lists:
 *   - config/nav.ts filters it down to what the Sidebar shows
 *   - lib/breadcrumbs.ts looks up a path's title by `href`
 *
 * Add a route here when you add a page — nowhere else needs to know
 * about it for nav/breadcrumbs to pick it up.
 */
export const routes: RouteMeta[] = [
  { title: "Home", href: "/", icon: Home, showInNav: true, group: "primary" },
  //{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard, showInNav: true, group: "primary" },
  { title: "IQAC", href: "/iqac", icon: BookOpen, showInNav: true, group: "primary", noPrefetch: true },
  { title: "NAAC", href: "/naac", icon: FolderTree, showInNav: true, group: "primary", noPrefetch: true },/*
  { title: "Recent", href: "/recent", icon: Clock, showInNav: true, group: "primary", noPrefetch: true },
  { title: "Search", href: "/search", icon: Search, showInNav: true, group: "primary" },
  { title: "About", href: "/about", icon: Info, showInNav: true, group: "secondary" },
  { title: "Contact", href: "/contact", icon: Mail, showInNav: true, group: "secondary" },*/
  { title: "Settings", href: "/settings", icon: Settings, showInNav: true, group: "secondary" },
];
