import { FolderCard } from "@/components/cards/folder-card";
import { ItemGrid } from "@/components/cards/item-grid";
import { driveSections } from "@/config/drive-sections";
import { DriveFolderPage } from "@/components/explorer/drive-folder-page";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { findChildFolderByName, getRootFolderId } from "@/services/google-drive";

export const metadata = { title: "IQAC" };

interface IqacPageProps {
  params: Promise<{ folderPath?: string[] }>;
}

const SECTION = driveSections.find((section) => section.basePath === "/iqac")!;

const sampleFolders = [
  { id: "iqac-1", name: "IQAC Meeting Minutes", itemCount: 14, modifiedTime: "2026-06-02" },
  { id: "iqac-2", name: "Annual Quality Reports", itemCount: 6, modifiedTime: "2026-05-18" },
  { id: "iqac-3", name: "Feedback Analysis", itemCount: 9, modifiedTime: "2026-06-05" },
  { id: "iqac-4", name: "Action Taken Reports", itemCount: 11, modifiedTime: "2026-04-22" },
];

/**
 * Mirrors app/naac exactly, one level down: at the section's own top
 * level (`folderPath` empty), looks for a child of the Drive root
 * named per config/drive-sections.ts (the same source searchDrive()
 * reads) via the shared findChildFolderByName, and browses that live
 * if found, falling back to sample content if not. Once already
 * nested, the URL's last segment already names the folder directly, so
 * that lookup — an extra network round trip — is skipped entirely
 * rather than re-run on every click into a subfolder.
 */
export default async function IqacPage({ params }: IqacPageProps) {
  const { folderPath = [] } = await params;

  if (folderPath.length === 0) {
    const iqacFolder = await findChildFolderByName(getRootFolderId(), SECTION.name);

    if (!iqacFolder) {
      return (
        <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <H1>IQAC</H1>
            <Lead>
              Internal Quality Assurance Cell documentation — meeting minutes,
              reports, and feedback records.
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

    return (
      <DriveFolderPage
        sectionRootId={iqacFolder.id}
        folderPath={[]}
        basePath="/iqac"
        subtitle="Internal Quality Assurance Cell documentation."
      />
    );
  }

  return (
    <DriveFolderPage
      folderPath={folderPath}
      basePath="/iqac"
      subtitle="Internal Quality Assurance Cell documentation."
    />
  );
}
