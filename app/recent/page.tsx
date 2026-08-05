import { Clock } from "lucide-react";
import { DriveFileGrid } from "@/components/explorer/drive-file-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { getRecentFiles } from "@/services/google-drive";

export const metadata = { title: "Recent" };

/**
 * Live data via getRecentFiles() (services/google-drive.ts) — a
 * bounded crawl from the Drive root, since the Apps Script backend
 * doesn't expose a single whole-tree "recent files" query. See that
 * function's doc comment for the depth/completeness tradeoff.
 */
export default async function RecentPage() {
  const files = await getRecentFiles({ limit: 12, maxDepth: 2 });

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Recent</H1>
        <Lead>Recently modified documents, most recent first.</Lead>
      </div>

      {files.length > 0 ? (
        <DriveFileGrid files={files} />
      ) : (
        <EmptyState icon={Clock} description="No recently modified files found." />
      )}

      <Muted>
        Scanned up to 2 folders deep from the Drive root — a file changed
        somewhere deeper in the tree may not appear here yet.
      </Muted>
    </div>
  );
}
