import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * Next.js convention: rendered for any unmatched route, and can also be
 * triggered manually by calling `notFound()` from a server component
 * (useful in Module 2+ when a Drive folder/file ID doesn't resolve).
 */
export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        <FileQuestion className="size-7" />
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">404</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          This page — or Drive folder — doesn&apos;t exist or isn&apos;t
          shared publicly.
        </p>
      </div>
      <Button asChild variant="outline" size="sm">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
