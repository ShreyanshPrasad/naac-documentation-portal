import { notFound } from "next/navigation";
import { DriveExplorer } from "@/components/explorer/drive-explorer";
import { SetBreadcrumbTitles } from "@/components/layout/set-breadcrumb-titles";
import { H1, Lead } from "@/components/ui/typography";
import { DriveServiceError } from "@/services/errors";
import { getFolderById, listFolderChildren } from "@/services/google-drive";

interface DriveFolderPageProps {
  /**
   * This section's root Drive folder ID — /naac's resolved "NAAC
   * Application" subfolder, or /iqac's resolved "IQAC" subfolder.
   * Only actually used when `folderPath` is empty (i.e. at the
   * section's own top-level route); a nested URL already names its
   * folder directly via the last `folderPath` segment, so callers
   * should skip resolving this at all for nested paths — see
   * app/naac/[[...folderPath]]/page.tsx for the pattern. Making this
   * optional (rather than requiring a placeholder value) keeps that
   * skip honest instead of passing a meaningless ID.
   */
  sectionRootId?: string;
  /** URL segments after the section's static prefix — e.g. ["abc", "def"] for /naac/abc/def. */
  folderPath: string[];
  /** The static route this section is mounted at, e.g. "/naac". */
  basePath: string;
  subtitle?: string;
}

/**
 * Shared behind every live-Drive section route
 * (app/naac/[[...folderPath]], app/iqac/[[...folderPath]]) — one place
 * that resolves the current folder, builds breadcrumb titles for every
 * ancestor segment in the URL, and renders the Explorer. A future
 * section reuses this instead of re-deriving the same logic.
 */
export async function DriveFolderPage({
  sectionRootId,
  folderPath,
  basePath,
  subtitle = "Live documentation repository.",
}: DriveFolderPageProps) {
  const currentFolderId = folderPath.at(-1) ?? sectionRootId;
  if (!currentFolderId) {
    throw new Error(
      "DriveFolderPage: sectionRootId is required when folderPath is empty.",
    );
  }

  let listing;
  try {
    listing = await listFolderChildren(currentFolderId);
  } catch (error) {
    if (error instanceof DriveServiceError && error.code === "NOT_FOUND") {
      notFound();
    }
    throw error;
  }

  // Resolve real names for every ancestor segment in the URL — the
  // final segment's name comes for free from `listing.folder`, so only
  // the ancestors (if any) need their own lookup. Sequential, not
  // Promise.all: Apps Script Web Apps have real concurrent-execution
  // limits, and firing every ancestor lookup at once was a plausible
  // cause of intermittent failures on deeply nested paths.
  const ancestorIds = folderPath.slice(0, -1);
  const ancestorTitles: { href: string; title: string }[] = [];
  for (const [index, id] of ancestorIds.entries()) {
    const folder = await getFolderById(id);
    ancestorTitles.push({
      href: `${basePath}/${folderPath.slice(0, index + 1).join("/")}`,
      title: folder.name,
    });
  }

  const currentHref = folderPath.length ? `${basePath}/${folderPath.join("/")}` : basePath;
  const breadcrumbTitles: Record<string, string> = {
    ...Object.fromEntries(ancestorTitles.map((a) => [a.href, a.title])),
    [currentHref]: listing.folder.name,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8">
      <SetBreadcrumbTitles titles={breadcrumbTitles} />
      <div className="space-y-2">
        <H1>{listing.folder.name}</H1>
        <Lead>{subtitle}</Lead>
      </div>
      <DriveExplorer listing={listing} basePath={currentHref} />
    </div>
  );
}
