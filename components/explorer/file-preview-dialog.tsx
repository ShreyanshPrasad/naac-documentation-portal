"use client";

import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DriveFile } from "@/types/google-drive";

interface FilePreviewDialogProps {
  file: DriveFile | null;
  onOpenChange: (open: boolean) => void;
}

/**
 * Renders Google Drive's own embeddable preview
 * (`drive.google.com/file/d/<id>/preview`) inside the app, instead of
 * opening Drive's viewer in a new tab. This is Drive's dedicated embed
 * endpoint — unlike `webViewLink` (our `previewLink` field), it doesn't
 * send an `X-Frame-Options` header blocking iframe embedding, and it
 * works generically across file types (PDFs, images, Office docs,
 * native Google Docs/Sheets/Slides) without any mimeType branching
 * here — Drive itself picks the right viewer internally.
 *
 * Not guaranteed for every file type (Drive decides what it can render
 * inline, and shows its own "can't preview this" message inside the
 * iframe when it can't) — "Open in Drive" and "Download" are always
 * offered alongside it as a guaranteed fallback.
 */
export function FilePreviewDialog({ file, onOpenChange }: FilePreviewDialogProps) {
  return (
    <Dialog open={file !== null} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[85vh] max-w-4xl flex-col gap-3">
        <DialogHeader>
          <DialogTitle className="truncate pr-6">{file?.name}</DialogTitle>
        </DialogHeader>

        {file && (
          <div className="min-h-0 flex-1 overflow-hidden rounded-md border border-border bg-muted">
            <iframe
              key={file.id}
              src={`https://drive.google.com/file/d/${file.id}/preview`}
              title={file.name}
              className="size-full"
              allow="autoplay"
            />
          </div>
        )}

        <DialogFooter>
          {file?.previewLink && (
            <Button variant="outline" size="sm" asChild>
              <a href={file.previewLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
                Open External Viewer
              </a>
            </Button>
          )}
          {file?.downloadLink && (
            <Button size="sm" asChild>
              <a href={file.downloadLink} target="_blank" rel="noopener noreferrer">
                <Download className="size-4" />
                Download
              </a>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
