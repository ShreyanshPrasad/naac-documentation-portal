import type { LucideIcon } from "lucide-react";
import { Muted } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  description: string;
  className?: string;
}

/**
 * The one empty-state look used everywhere something can legitimately
 * be empty — an empty folder, no search results, no recent files.
 * ExplorerEmptyState is a thin preset on top of this rather than its
 * own implementation.
 */
export function EmptyState({ icon: Icon, title, description, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border py-16 text-center",
        className,
      )}
    >
      {Icon && <Icon className="size-8 text-muted-foreground" aria-hidden="true" />}
      {title && <p className="text-sm font-medium">{title}</p>}
      <Muted>{description}</Muted>
    </div>
  );
}
