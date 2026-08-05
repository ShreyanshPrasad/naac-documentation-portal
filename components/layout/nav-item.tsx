"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/nav";

interface NavItemLinkProps {
  item: NavItem;
  /** Icon-only, no label — used when the desktop sidebar is collapsed. */
  collapsed?: boolean;
  onNavigate?: () => void;
}

/**
 * Renders one NavItem as a link with active-state highlighting.
 * Used by both components/layout/sidebar.tsx (desktop) and the mobile
 * nav sheet, so link markup/active-state logic is written exactly once.
 * When collapsed, the label moves into a Tooltip instead of disappearing
 * entirely, so icon-only mode never loses meaning.
 */
export function NavItemLink({ item, collapsed, onNavigate }: NavItemLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  const Icon = item.icon;

  const content = item.disabled ? (
    <span
      aria-disabled
      className={cn(
        "flex cursor-not-allowed items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground/50",
        collapsed && "justify-center px-2",
      )}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      {!collapsed && <span>{item.title}</span>}
    </span>
  ) : (
    <Link
      href={item.href}
      onClick={onNavigate}
      prefetch={item.noPrefetch ? false : undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-explorer-selected text-explorer-selected-foreground"
          : "text-foreground/80 hover:bg-explorer-hover hover:text-foreground",
        collapsed && "justify-center px-2",
      )}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      {!collapsed && <span>{item.title}</span>}
    </Link>
  );

  if (!collapsed) return content;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{content}</TooltipTrigger>
      <TooltipContent side="right">
        {item.title}
        {item.disabled && " (coming soon)"}
      </TooltipContent>
    </Tooltip>
  );
}
