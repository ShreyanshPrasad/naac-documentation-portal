import { Skeleton } from "@/components/ui/skeleton";

interface ExplorerLoadingProps {
  cardCount?: number;
}

/**
 * Shared by every live-Drive route's loading.tsx (naac, iqac, recent,
 * search) — mirrors the real page's layout (heading block + card grid)
 * instead of a generic centered spinner, so there's no layout shift
 * when real content arrives.
 *
 * The skeleton shapes themselves are `aria-hidden` (purely visual);
 * the single `role="status"` + sr-only text is what's actually
 * announced to screen readers, once, rather than the individual
 * placeholder blocks.
 */
export function ExplorerLoading({ cardCount = 8 }: ExplorerLoadingProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>

      <div className="space-y-2" aria-hidden="true">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-5 w-full max-w-md" />
      </div>

      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        aria-hidden="true"
      >
        {Array.from({ length: cardCount }).map((_, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-lg border border-border p-4">
            <Skeleton className="size-10 rounded-lg" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
