"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useSidebar } from "@/context/sidebar-context";
import { siteConfig } from "@/config/site";

/**
 * Sticky top bar, full width, sits above the Sidebar+content row (see
 * main-layout.tsx). Only responsibility: brand, mobile nav trigger, and
 * global actions (theme toggle now; search/user menu land in later
 * modules — add them here, not in a second header component).
 */
export function Navbar() {
  const { toggleOpen } = useSidebar();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex h-14 items-center gap-3 px-4">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Toggle navigation menu"
          onClick={toggleOpen}
        >
          <Menu className="size-5" />
        </Button>

        <Link href="/" className="flex items-center gap-2.5 font-semibold transition-opacity hover:opacity-90">
          <Image
            src="/rvscet-logo.png"
            alt="RVS College Logo"
            width={32}
            height={32}
            className="size-8 object-contain rounded-md"
            priority
          />
          <span className="hidden sm:inline font-bold tracking-tight text-foreground">{siteConfig.shortName}</span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
