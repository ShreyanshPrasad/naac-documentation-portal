import { Files, FolderTree, HardDrive, History, RefreshCw, Shapes } from "lucide-react";
import { FileTypeBreakdown } from "@/components/dashboard/file-type-breakdown";
import { SectionBreakdown } from "@/components/dashboard/section-breakdown";
import { StatCard } from "@/components/dashboard/stat-card";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { getDriveStats } from "@/services/google-drive";
import { formatBytes, formatRelativeTime } from "@/utils/format";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DashboardPage() {
  const stats = await getDriveStats();
  const hasAnyContent = stats.totalFolders > 0 || stats.totalFiles > 0;

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Dashboard</H1>
        <Lead>An at-a-glance overview of the NAAC documentation store.</Lead>
      </div>

      {hasAnyContent ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total folders" value={stats.totalFolders.toLocaleString()} icon={FolderTree} />
            <StatCard label="Total files" value={stats.totalFiles.toLocaleString()} icon={Files} />
            <StatCard label="Storage used" value={formatBytes(stats.totalSizeBytes)} icon={HardDrive} />
            <StatCard label="File types" value={stats.distinctFileTypes.toLocaleString()} icon={Shapes} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              label="Updated this week"
              value={stats.updatedThisWeek.toLocaleString()}
              icon={History}
            />
            <StatCard
              label="Last updated"
              value={stats.lastUpdated ? formatRelativeTime(stats.lastUpdated) : "—"}
              icon={RefreshCw}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <SectionBreakdown sections={stats.bySection} />
            <FileTypeBreakdown types={stats.fileTypeBreakdown} totalFiles={stats.totalFiles} />
          </div>

          <Muted>Live counts from NAAC &amp; IQAC Cloud Repository.</Muted>
        </>
      ) : (
        <Muted>
          No content found under the configured sections — see /naac and /iqac for
          details on how those are resolved.
        </Muted>
      )}
    </div>
  );
}
