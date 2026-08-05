"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

/**
 * Distinction from `components/providers/`: that folder holds provider
 * *components* that adapt third-party libraries (next-themes, TanStack
 * Query) into the tree. This folder holds Context objects that are
 * genuinely ours — app-specific UI state with no external library
 * behind them. SidebarProvider is used directly in
 * components/layout/main-layout.tsx, since sidebar state is
 * layout-scoped, not global app state.
 */
interface SidebarContextValue {
  /** Mobile off-canvas drawer open/closed. */
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  /** Desktop icon-only collapsed state. */
  isCollapsed: boolean;
  toggleCollapsed: () => void;
}

const SidebarContext = createContext<SidebarContextValue | undefined>(
  undefined,
);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleOpen = useCallback(() => setIsOpen((v) => !v), []);
  const toggleCollapsed = useCallback(() => setIsCollapsed((v) => !v), []);

  return (
    <SidebarContext.Provider
      value={{
        isOpen,
        setOpen: setIsOpen,
        toggleOpen,
        isCollapsed,
        toggleCollapsed,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within a <SidebarProvider>");
  }
  return ctx;
}
