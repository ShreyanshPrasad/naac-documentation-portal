import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * Single composition point for all app-wide providers.
 *
 * As the app grows (e.g. a future SearchContext, SelectionContext for
 * multi-select in the explorer, etc.), add the provider here rather than
 * nesting more providers directly in app/layout.tsx. This keeps
 * layout.tsx focused on document structure, not app wiring.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
