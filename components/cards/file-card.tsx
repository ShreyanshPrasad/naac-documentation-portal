"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Muted } from "@/components/ui/typography";
import { getFileTypeStyle } from "@/lib/file-icons";
import { fadeInUp } from "@/styles/motion";
import { formatBytes, formatDate } from "@/utils/format";
import type { FileCardData } from "@/types/file-system";

interface FileCardProps {
  data: FileCardData;
  onClick?: (data: FileCardData) => void;
  onDownload?: (data: FileCardData) => void;
}

/**
 * Presentational only, same as FolderCard. `onDownload` is optional and
 * separate from `onClick` (open/preview) — Module 4 wires both to real
 * Drive `webViewLink`/`webContentLink` values.
 */
export function FileCard({ data, onClick, onDownload }: FileCardProps) {
  const { icon: Icon, colorClass, label } = getFileTypeStyle(data);

  return (
    <motion.div variants={fadeInUp}>
      <Card
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={() => onClick?.(data)}
        onKeyDown={(e) => {
          if (onClick && (e.key === "Enter" || e.key === " ")) onClick(data);
        }}
        className="group flex cursor-pointer flex-col gap-3 p-4 transition-colors hover:border-primary/40 hover:bg-explorer-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-start justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted transition-transform group-hover:scale-105">
            <Icon className={`size-5 ${colorClass}`} aria-hidden="true" />
          </div>
          {onDownload && (
            <Button
              variant="ghost"
              size="icon"
              className="size-7 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`Download ${data.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onDownload(data);
              }}
            >
              <Download className="size-4" />
            </Button>
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{data.name}</p>
          <Muted className="mt-0.5 text-xs">
            {label}
            {data.size != null && ` · ${formatBytes(data.size)}`}
            {data.modifiedTime && ` · ${formatDate(data.modifiedTime)}`}
          </Muted>
        </div>
      </Card>
    </motion.div>
  );
}
