import { cn } from "@/lib/utils";

/**
 * Note: unlike most components in this folder, Skeleton has no
 * dedicated Radix primitive behind it — shadcn/ui implements it as a
 * plain pulsing div. (An earlier version of this project mistakenly
 * depended on a nonexistent `@radix-ui/react-skeleton` package; there
 * is no such package.)
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
