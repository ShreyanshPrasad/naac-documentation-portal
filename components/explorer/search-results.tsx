import Link from "next/link";
import { FolderCard } from "@/components/cards/folder-card";
import { DriveFileGrid } from "@/components/explorer/drive-file-grid";
import { ExplorerEmptyState } from "@/components/explorer/explorer-empty-state";
import { ItemGrid } from "@/components/cards/item-grid";
import type { DriveSearchResults } from "@/types/google-drive";

interface SearchResultsProps {
  query: string;
  results: DriveSearchResults;
}

/**
 * Distinct from DriveExplorer: that component renders ONE folder's
 * direct children, all sharing a single basePath. Search results can
 * span multiple sections (NAAC/IQAC), and each folder result carries
 * its own `sectionBasePath` — so folders are linked individually here
 * rather than through DriveFolderGrid's single-basePath assumption.
 * Files don't have this problem (they open the in-app preview dialog,
 * not a route), so DriveFileGrid is reused as-is.
 */
export function SearchResults({ query, results }: SearchResultsProps) {
  const { folders, files } = results;

  if (folders.length === 0 && files.length === 0) {
    return <ExplorerEmptyState message={`No results for "${query}".`} />;
  }

  return (
    <div className="space-y-8">
      {folders.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            Folders ({folders.length})
          </h2>
          <ItemGrid>
            {folders.map((folder) => (
              <Link
                key={folder.id}
                href={`${folder.sectionBasePath}/${folder.id}`}
                className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FolderCard data={folder} />
              </Link>
            ))}
          </ItemGrid>
        </section>
      )}
      {files.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Files ({files.length})</h2>
          <DriveFileGrid files={files} />
        </section>
      )}
    </div>
  );
}
