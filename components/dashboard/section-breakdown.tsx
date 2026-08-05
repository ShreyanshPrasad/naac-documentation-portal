import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DriveSectionStats } from "@/types/google-drive";

export function SectionBreakdown({ sections }: { sections: DriveSectionStats[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">By Section</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {sections.map((section) => (
          <Link
            key={section.basePath}
            href={section.basePath}
            className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-explorer-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="font-medium">{section.name}</span>
            <span className="text-muted-foreground">
              {section.folders} folder{section.folders === 1 ? "" : "s"} ·{" "}
              {section.files} file{section.files === 1 ? "" : "s"}
            </span>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
