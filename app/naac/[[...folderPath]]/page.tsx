import { FolderCard } from "@/components/cards/folder-card";
import { ItemGrid } from "@/components/cards/item-grid";
import { driveSections } from "@/config/drive-sections";
import { DriveFolderPage } from "@/components/explorer/drive-folder-page";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { findChildFolderByName, getRootFolderId } from "@/services/google-drive";

export const metadata = { title: "NAAC" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

interface NaacPageProps {
  params: Promise<{ folderPath?: string[] }>;
}

const SECTION = driveSections.find((section) => section.basePath === "/naac")!;

const sampleFolders = [
  { id: "naac-1", name: "Criterion 1 — Curricular Aspects", itemCount: 18, modifiedTime: "2026-05-28" },
  { id: "naac-2", name: "Criterion 2 — Teaching & Learning", itemCount: 22, modifiedTime: "2026-06-01" },
  { id: "naac-3", name: "Criterion 3 — Research", itemCount: 15, modifiedTime: "2026-05-30" },
  { id: "naac-4", name: "Criterion 4 — Infrastructure", itemCount: 9, modifiedTime: "2026-04-19" },
  { id: "naac-5", name: "Criterion 5 — Student Support", itemCount: 12, modifiedTime: "2026-05-12" },
  { id: "naac-6", name: "Criterion 6 — Governance", itemCount: 7, modifiedTime: "2026-03-30" },
  { id: "naac-7", name: "Criterion 7 — Best Practices", itemCount: 5, modifiedTime: "2026-06-03" },
];

export default async function NaacPage({ params }: NaacPageProps) {
  const { folderPath = [] } = await params;

  if (folderPath.length === 0) {
    let naacFolder = null;
    try {
      naacFolder = await findChildFolderByName(getRootFolderId(), SECTION.name);
    } catch {
      naacFolder = null;
    }

    if (!naacFolder) {
      return (
        <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <H1>NAAC</H1>
            <Lead>
              Self-Study Report documentation, organized by NAAC assessment
              criterion.
            </Lead>
          </div>

          <ItemGrid>
            {sampleFolders.map((folder) => (
              <FolderCard key={folder.id} data={folder} />
            ))}
          </ItemGrid>

          <Muted>
            Sample folders — no folder named &quot;{SECTION.name}&quot; was found
            directly under the configured Drive root, so live content isn&apos;t
            available for this section yet.
          </Muted>
        </div>
      );
    }

    return <DriveFolderPage sectionRootId={naacFolder.id} folderPath={[]} basePath="/naac" />;
  }

  return <DriveFolderPage folderPath={folderPath} basePath="/naac" />;
}
