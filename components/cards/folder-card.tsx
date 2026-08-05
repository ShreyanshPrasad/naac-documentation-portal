"use client";

import { motion } from "framer-motion";
import { Folder } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Muted } from "@/components/ui/typography";
import { fadeInUp } from "@/styles/motion";
import { formatDate } from "@/utils/format";
import type { FolderCardData } from "@/types/file-system";

interface FolderCardProps {
  data: FolderCardData;
  onClick?: (data: FolderCardData) => void;
}

/**
 * Presentational only — no data fetching. Module 2/3 will render a grid
 * of these fed by real Drive folder listings; for now it's exercised
 * with sample data on the /style-guide page.
 */
export function FolderCard({ data, onClick }: FolderCardProps) {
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
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
          <Folder className="size-5 fill-current/10" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{data.name}</p>
          <Muted className="mt-0.5 text-xs">
            {data.itemCount !== undefined
              ? `${data.itemCount} item${data.itemCount === 1 ? "" : "s"}`
              : "Folder"}
            {data.modifiedTime && ` · ${formatDate(data.modifiedTime)}`}
          </Muted>
        </div>
      </Card>
    </motion.div>
  );
}
