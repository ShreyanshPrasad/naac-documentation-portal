import Link from "next/link";
import { FolderCard } from "@/components/cards/folder-card";
import { ItemGrid } from "@/components/cards/item-grid";
import type { DriveFolder } from "@/types/google-drive";

interface DriveFolderGridProps {
  folders: DriveFolder[];
  /** Parent route folders link into, e.g. "/naac/<parentId>" — each folder appends its own id. */
  basePath: string;
}

/**
 * A Server Component, deliberately — folders navigate via a real
 * `next/link` (proper anchor semantics, prefetching, no JS click
 * handler required), so nothing here needs "use client". Compare to
 * DriveFileGrid, which does need it (files open via `window.open`,
 * not real page navigation).
 */
export function DriveFolderGrid({ folders, basePath }: DriveFolderGridProps) {
  return (
    <ItemGrid>
      {folders.map((folder) => (
        <Link
          key={folder.id}
          href={`${basePath}/${folder.id}`}
          className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <FolderCard data={folder} />
        </Link>
      ))}
    </ItemGrid>
  );
}
