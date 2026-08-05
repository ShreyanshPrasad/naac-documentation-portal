import { FolderOpen } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface ExplorerEmptyStateProps {
  message?: string;
}

export function ExplorerEmptyState({ message = "This folder is empty." }: ExplorerEmptyStateProps) {
  return <EmptyState icon={FolderOpen} description={message} />;
}
