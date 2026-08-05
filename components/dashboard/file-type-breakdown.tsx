import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DriveFileTypeStat } from "@/types/google-drive";

interface FileTypeBreakdownProps {
  types: DriveFileTypeStat[];
  totalFiles: number;
}

/**
 * Plain CSS-width bars rather than a charting library — this app has
 * no chart dependency installed, and six proportion bars don't need
 * one. Shows the top 6 types; anything past that is rare enough not
 * to be worth the space.
 */
export function FileTypeBreakdown({ types, totalFiles }: FileTypeBreakdownProps) {
  const topTypes = types.slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">File Types</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {topTypes.map((type) => {
          const percent = totalFiles > 0 ? Math.round((type.count / totalFiles) * 100) : 0;
          return (
            <div key={type.label} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>{type.label}</span>
                <span className="text-muted-foreground">{type.count}</span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-muted"
                role="img"
                aria-label={`${type.label}: ${percent}% of files`}
              >
                <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
