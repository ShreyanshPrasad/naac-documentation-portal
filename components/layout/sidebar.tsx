"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { mainNav } from "@/config/nav";
import { useSidebar } from "@/context/sidebar-context";
import { cn } from "@/lib/utils";
import { NavItemLink } from "./nav-item";

/**
 * One nav list, two surfaces:
 * - Desktop: a persistent <aside>, width-animated between expanded and
 *   icon-only collapsed states.
 * - Mobile (<md): the same list rendered inside a Sheet, opened by the
 *   Navbar's menu button via SidebarContext — no separate mobile nav
 *   component or duplicated link markup.
 */
export function Sidebar() {
  const { isOpen, setOpen, isCollapsed, toggleCollapsed } = useSidebar();

  const primaryItems = mainNav.filter((item) => (item.group ?? "primary") === "primary");
  const secondaryItems = mainNav.filter((item) => item.group === "secondary");

  const navList = (collapsed: boolean, onNavigate?: () => void) => (
    <nav aria-label="Main navigation" className="flex flex-col gap-1 p-2">
      {primaryItems.map((item) => (
        <NavItemLink
          key={item.href}
          item={item}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      ))}
      {secondaryItems.length > 0 && (
        <>
          <Separator className="my-2" />
          {secondaryItems.map((item) => (
            <NavItemLink
              key={item.href}
              item={item}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          ))}
        </>
      )}
    </nav>
  );

  return (
    <>
      {/* Desktop */}
      <aside
        className={cn(
          "sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 border-r border-border bg-background transition-[width] duration-200 md:flex md:flex-col",
          isCollapsed ? "w-16" : "w-64",
        )}
      >
        <ScrollArea className="flex-1">{navList(isCollapsed)}</ScrollArea>
        <Separator />
        <div className="flex justify-end p-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggleCollapsed}
          >
            {isCollapsed ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile */}
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="border-b border-border p-4 text-left">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          {navList(false, () => setOpen(false))}
        </SheetContent>
      </Sheet>
    </>
  );
}
