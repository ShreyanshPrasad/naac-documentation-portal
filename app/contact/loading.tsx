import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function ContactLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading…" />
    </div>
  );
}
