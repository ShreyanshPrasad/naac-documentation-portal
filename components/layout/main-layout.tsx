import type { ReactNode } from "react";
import { BreadcrumbProvider } from "@/context/breadcrumb-context";
import { SidebarProvider } from "@/context/sidebar-context";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { PageTransition } from "./page-transition";
import { RouteBreadcrumb } from "./route-breadcrumb";
import { Sidebar } from "./sidebar";

/**
 * The app's chrome. Rendered once, in app/layout.tsx, around
 * {children} — individual pages never import Navbar/Sidebar/Footer/
 * RouteBreadcrumb themselves. SidebarProvider and BreadcrumbProvider
 * are scoped here (not in components/providers/app-providers.tsx)
 * because both hold state with no meaning outside this layout.
 */
export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <BreadcrumbProvider>
      <SidebarProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to content
        </a>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <div className="flex flex-1">
            <Sidebar />
            <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
              <RouteBreadcrumb />
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
          <Footer />
        </div>
      </SidebarProvider>
    </BreadcrumbProvider>
  );
}
