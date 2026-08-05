import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeMap = {
  sm: "size-4",
  md: "size-6",
  lg: "size-10",
} as const;

interface LoadingSpinnerProps {
  size?: keyof typeof sizeMap;
  label?: string;
  className?: string;
}

/**
 * Single spinner implementation reused everywhere a loading state is
 * needed — app/loading.tsx, future data-fetching states in Module 2+,
 * button loading states, etc. Never re-implement a spinner inline.
 */
export function LoadingSpinner({
  size = "md",
  label = "Loading…",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      className={cn("flex flex-col items-center gap-3 text-muted-foreground", className)}
    >
      <Loader2 className={cn("animate-spin", sizeMap[size])} />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}
