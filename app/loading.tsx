import { LoadingSpinner } from "@/components/ui/loading-spinner";

/**
 * Next.js convention: automatically shown while app/page.tsx (or any
 * nested route) is loading — e.g. during a server component's async
 * data fetch in later modules. No manual wiring required.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading…" />
    </div>
  );
}
