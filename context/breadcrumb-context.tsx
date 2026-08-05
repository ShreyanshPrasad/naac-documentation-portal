"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

/**
 * Distinct from components/providers/: this is genuinely our own state
 * (see context/sidebar-context.tsx for the same reasoning), not an
 * adapter for a third-party library.
 *
 * Holds a map of `{ href: title }` for the CURRENT page only. A Server
 * Component page that resolves real names for dynamic URL segments
 * (e.g. Google Drive folder IDs) hands them down via
 * components/layout/set-breadcrumb-titles.tsx, and RouteBreadcrumb
 * reads them from here instead of falling back to a title-cased ID.
 */
interface BreadcrumbContextValue {
  overrides: Record<string, string>;
  setOverrides: (overrides: Record<string, string>) => void;
}

const BreadcrumbContext = createContext<BreadcrumbContextValue | undefined>(undefined);

export function BreadcrumbProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverridesState] = useState<Record<string, string>>({});
  const setOverrides = useCallback((next: Record<string, string>) => setOverridesState(next), []);

  return (
    <BreadcrumbContext.Provider value={{ overrides, setOverrides }}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

export function useBreadcrumbContext() {
  const ctx = useContext(BreadcrumbContext);
  if (!ctx) {
    throw new Error("useBreadcrumbContext must be used within a <BreadcrumbProvider>");
  }
  return ctx;
}
