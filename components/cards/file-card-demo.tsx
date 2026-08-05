"use client";

import { toast } from "sonner";
import { FileCard } from "@/components/cards/file-card";
import { ItemGrid } from "@/components/cards/item-grid";
import type { FileCardData } from "@/types/file-system";

/**
 * Split out from app/style-guide/page.tsx specifically because that
 * page is a Server Component (it exports `metadata`, which requires
 * staying one) — and a Server Component can't hand an inline function
 * prop to a Client Component like FileCard. This wrapper owns the
 * handler instead, and doubles as a live demo of the Sonner toaster.
 */
export function FileCardDemo({ files }: { files: FileCardData[] }) {
  return (
    <ItemGrid>
      {files.map((file) => (
        <FileCard
          key={file.id}
          data={file}
          onDownload={(f) => toast(`Downloading ${f.name}…`)}
        />
      ))}
    </ItemGrid>
  );
}
