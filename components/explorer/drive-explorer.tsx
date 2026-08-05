import { DriveFileGrid } from "@/components/explorer/drive-file-grid";
import { DriveFolderGrid } from "@/components/explorer/drive-folder-grid";
import { ExplorerEmptyState } from "@/components/explorer/explorer-empty-state";
import type { DriveFolderListing } from "@/types/google-drive";

interface DriveExplorerProps {
  listing: DriveFolderListing;
  /** Route this listing's folders link into, e.g. "/naac" or "/naac/<id>". */
  basePath: string;
}

/**
 * The reusable core of every live Drive section (app/naac, app/iqac,
 * and any future one) — renders a listing already fetched by a Server
 * Component page. Contains no data fetching itself, so it never needs
 * "use client" and never talks to the Drive service layer directly.
 */
export function DriveExplorer({ listing, basePath }: DriveExplorerProps) {
  const { folders, files } = listing;

  if (folders.length === 0 && files.length === 0) {
    return <ExplorerEmptyState />;
  }

  return (
    <div className="space-y-8">
      {folders.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Folders</h2>
          <DriveFolderGrid folders={folders} basePath={basePath} />
        </section>
      )}
      {files.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Files</h2>
          <DriveFileGrid files={files} />
        </section>
      )}
    </div>
  );
}
