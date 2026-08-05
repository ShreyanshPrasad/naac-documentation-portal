import {
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  type LucideIcon,
  File as GenericFile,
} from "lucide-react";

/**
 * Lives in `lib/`, not `utils/`, because it returns a `lucide-react`
 * component reference — `utils/` is reserved for functions with zero
 * knowledge of React/UI libraries (see utils/format.ts).
 *
 * Matches on both MIME type (what Google Drive's API actually returns)
 * and file extension (fallback / for locally-known types), so
 * FileCard works the same whether it's fed a real Drive `mimeType` in
 * Module 2 or a plain filename today.
 */
export interface FileTypeStyle {
  icon: LucideIcon;
  /** Tailwind text-color class applied to the icon. */
  colorClass: string;
  label: string;
}

const styles: Record<string, FileTypeStyle> = {
  pdf: { icon: FileText, colorClass: "text-red-500", label: "PDF" },
  doc: { icon: FileText, colorClass: "text-blue-500", label: "Word Document" },
  docx: { icon: FileText, colorClass: "text-blue-500", label: "Word Document" },
  xls: { icon: FileSpreadsheet, colorClass: "text-green-600", label: "Spreadsheet" },
  xlsx: { icon: FileSpreadsheet, colorClass: "text-green-600", label: "Spreadsheet" },
  csv: { icon: FileSpreadsheet, colorClass: "text-green-600", label: "CSV" },
  ppt: { icon: FileText, colorClass: "text-orange-500", label: "Presentation" },
  pptx: { icon: FileText, colorClass: "text-orange-500", label: "Presentation" },
  png: { icon: FileImage, colorClass: "text-purple-500", label: "Image" },
  jpg: { icon: FileImage, colorClass: "text-purple-500", label: "Image" },
  jpeg: { icon: FileImage, colorClass: "text-purple-500", label: "Image" },
  gif: { icon: FileImage, colorClass: "text-purple-500", label: "Image" },
  svg: { icon: FileImage, colorClass: "text-purple-500", label: "Image" },
  mp4: { icon: FileVideo, colorClass: "text-pink-500", label: "Video" },
  mov: { icon: FileVideo, colorClass: "text-pink-500", label: "Video" },
  mp3: { icon: FileAudio, colorClass: "text-yellow-600", label: "Audio" },
  wav: { icon: FileAudio, colorClass: "text-yellow-600", label: "Audio" },
  zip: { icon: FileArchive, colorClass: "text-neutral-500", label: "Archive" },
  rar: { icon: FileArchive, colorClass: "text-neutral-500", label: "Archive" },
  json: { icon: FileCode, colorClass: "text-amber-600", label: "Code" },
  txt: { icon: FileText, colorClass: "text-muted-foreground", label: "Text" },
};

const mimeMap: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.ms-excel": "xls",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "application/vnd.ms-powerpoint": "ppt",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "text/csv": "csv",
  "text/plain": "txt",
  "application/zip": "zip",
  // Google Workspace native types
  "application/vnd.google-apps.document": "docx",
  "application/vnd.google-apps.spreadsheet": "xlsx",
  "application/vnd.google-apps.presentation": "pptx",
};

const defaultStyle: FileTypeStyle = {
  icon: GenericFile,
  colorClass: "text-muted-foreground",
  label: "File",
};

export function getFileTypeStyle(input: { mimeType?: string; name?: string }): FileTypeStyle {
  if (input.mimeType) {
    const key = mimeMap[input.mimeType];
    if (key && styles[key]) return styles[key];
  }
  const ext = input.name?.split(".").pop()?.toLowerCase();
  if (ext && styles[ext]) return styles[ext];
  return defaultStyle;
}
