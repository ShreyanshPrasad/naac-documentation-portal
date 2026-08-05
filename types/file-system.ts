/**
 * Presentation-layer data shapes for FolderCard/FileCard. Deliberately
 * generic and NOT the actual Google Drive API type (that lands in
 * Module 2 as `types/google-drive.ts`) — but field names are chosen to
 * mirror Drive's `files.list` resource (`name`, `mimeType`, `size`,
 * `modifiedTime`) so mapping real Drive data onto these props later is
 * a direct pass-through, not a rename exercise.
 */
export interface FolderCardData {
  id: string;
  name: string;
  /** Number of items directly inside the folder, if known. */
  itemCount?: number;
  modifiedTime?: string | number | Date;
}

export interface FileCardData {
  id: string;
  name: string;
  /** MIME type, matching Drive's `files.get` `mimeType` field. */
  mimeType?: string;
  /**
   * Size in bytes, matching Drive's `size` field. Nullable because
   * that's what Drive itself returns for size-less native Google Docs/
   * Sheets/Slides — kept nullable here (not just optional) so a real
   * `DriveFile` (types/google-drive.ts) is directly assignable as this
   * prop with no mapping step.
   */
  size?: number | null;
  modifiedTime?: string | number | Date;
}
