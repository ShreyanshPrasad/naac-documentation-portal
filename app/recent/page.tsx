import { Clock } from "lucide-react";
import { DriveFileGrid } from "@/components/explorer/drive-file-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { getRecentFiles } from "@/services/google-drive";
import type { DriveFile } from "@/types/google-drive";

export const metadata = { title: "Recent" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function RecentPage() {
  let files: DriveFile[] = [];
  try {
    files = await getRecentFiles({ limit: 12, maxDepth: 2 });
  } catch {
    files = [];
  }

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
        Scanned up to 2 folders deep from the repository root — a file changed
        somewhere deeper in the tree may not appear here yet.
      </Muted>
    </div>
  );
}
