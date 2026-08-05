"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

/**
 * Wraps the app in a single TanStack Query client.
 *
 * The client is created inside `useState` (not at module scope) so each
 * request/session on the server gets its own instance — sharing one
 * `QueryClient` across requests in a server environment can leak cached
 * data between users.
 *
 * Default options are tuned for "Google Drive as source of truth":
 * short staleTime so folder/file changes show up quickly, paired with
 * background refetching rather than aggressive polling.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000, // 30s — Drive contents are considered fresh
            gcTime: 5 * 60 * 1000, // 5m — keep unused cache around briefly
            refetchOnWindowFocus: true, // catch changes made in Drive while tab was inactive
            retry: 2,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
