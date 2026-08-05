/**
 * Domain types for Google Drive data.
 *
 * These describe the shape our Apps Script backend (apps-script/Code.gs)
 * returns — Code.gs does the mapping from Drive's raw API resource to
 * this shape, so nothing on the Next.js side needs to know Drive's
 * native field names (`webViewLink`, `webContentLink`, etc.).
 */

export interface DriveFolder {
  type: "folder";
  id: string;
  name: string;
  /** The Drive ID of the containing folder, or `null` for the root. */
  parentId: string | null;
  /** Always "application/vnd.google-apps.folder". */
  mimeType: string;
  /** ISO 8601 timestamp. */
  modifiedTime: string;
}

export interface DriveFile {
  type: "file";
  id: string;
  name: string;
  parentId: string | null;
  mimeType: string;
  /** ISO 8601 timestamp. */
  modifiedTime: string;
  /** Bytes. `null` for Google Workspace native files (Docs/Sheets/Slides), which don't report a size. */
  size: number | null;
  thumbnailLink: string | null;
  /** Opens the file in Drive's own viewer (Drive's `webViewLink`). */
  previewLink: string | null;
  /** Direct file download (Drive's `webContentLink`). */
  downloadLink: string | null;
}

export type DriveItem = DriveFolder | DriveFile;

/** Result of listing a folder's direct children. */
export interface DriveFolderListing {
  /** Metadata for the folder itself. */
  folder: DriveFolder;
  folders: DriveFolder[];
  files: DriveFile[];
}

/**
 * A folder/file search result, tagged with which app section it was
 * found under (e.g. "/naac" or "/iqac") — search can span multiple
 * sections, and each result needs its own link prefix rather than
 * assuming one shared basePath the way a single folder listing does.
 */
export interface DriveSearchResultFolder extends DriveFolder {
  sectionBasePath: string;
}

export interface DriveSearchResultFile extends DriveFile {
  sectionBasePath: string;
}

export interface DriveSearchResults {
  folders: DriveSearchResultFolder[];
  files: DriveSearchResultFile[];
}

/** One configured section's own counts — e.g. NAAC vs IQAC. */
export interface DriveSectionStats {
  basePath: string;
  name: string;
  folders: number;
  files: number;
}

/** How many files fall into one file-type category (see lib/file-icons.ts's label). */
export interface DriveFileTypeStat {
  label: string;
  count: number;
}

/** Aggregate counts across every configured section — powers /dashboard. */
export interface DriveStats {
  totalFolders: number;
  totalFiles: number;
  /** Sum of every file's `size` (bytes) — files without a reported size, e.g. native Google Docs, don't contribute. */
  totalSizeBytes: number;
  /** Files modified within the last 7 days. */
  updatedThisWeek: number;
  /** ISO timestamp of the most recently modified file, or null if there are none. */
  lastUpdated: string | null;
  /** Count of distinct file-type categories present (PDF, Spreadsheet, Image, ...). */
  distinctFileTypes: number;
  bySection: DriveSectionStats[];
  /** Sorted most-common first. */
  fileTypeBreakdown: DriveFileTypeStat[];
}
