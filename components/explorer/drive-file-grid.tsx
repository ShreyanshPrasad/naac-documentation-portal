"use client";

import { useState } from "react";
import { FileCard } from "@/components/cards/file-card";
import { ItemGrid } from "@/components/cards/item-grid";
import type { DriveFile } from "@/types/google-drive";
import { FilePreviewDialog } from "./file-preview-dialog";

/**
 * "use client" for the preview dialog's open/close state — unlike
 * DriveFolderGrid, which navigates via a real `next/link` and stays a
 * Server Component. Clicking a file now opens FilePreviewDialog
 * in-app; "Download" still opens the real Drive downloadLink directly.
 */
export function DriveFileGrid({ files }: { files: DriveFile[] }) {
  const [previewFile, setPreviewFile] = useState<DriveFile | null>(null);

  return (
    <>
      <ItemGrid>
        {files.map((file) => (
          <FileCard
            key={file.id}
            data={file}
            onClick={() => setPreviewFile(file)}
            onDownload={
              file.downloadLink
                ? () => window.open(file.downloadLink!, "_blank", "noopener,noreferrer")
                : undefined
            }
          />
        ))}
      </ItemGrid>
      <FilePreviewDialog
        file={previewFile}
        onOpenChange={(open) => !open && setPreviewFile(null)}
      />
    </>
  );
}
