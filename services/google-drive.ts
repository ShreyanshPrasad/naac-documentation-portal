import "server-only";
import { cache } from "react";
import { driveSections } from "@/config/drive-sections";
import { env } from "@/lib/env";
import { getFileTypeStyle } from "@/lib/file-icons";
import type {
  DriveFile,
  DriveFileTypeStat,
  DriveFolder,
  DriveFolderListing,
  DriveSearchResultFile,
  DriveSearchResultFolder,
  DriveSearchResults,
  DriveSectionStats,
  DriveStats,
} from "@/types/google-drive";
import {
  driveFolderListingSchema,
  driveItemSchema,
  errorEnvelopeSchema,
  successEnvelope,
} from "./drive-schemas";
import { DriveServiceError, isDriveErrorCode } from "./errors";

/**
 * Google Drive service layer.
 *
 * Data flows as: Google Drive → apps-script/Code.gs (deployed
 * separately, at script.google.com) → this module (plain HTTP fetch)
 * → the rest of the app. No `googleapis` SDK, no service-account JSON
 * key — the Apps Script runs under the deploying Google account's own
 * Drive access, and this module just calls its HTTP endpoint.
 *
 * This file is the ONLY thing in the app that knows the Apps Script
 * exists. Every exported function here returns plain, typed data
 * (types/google-drive.ts) — nothing above this layer should ever
 * construct a script URL or parse a raw HTTP response itself.
 */

const REQUEST_TIMEOUT_MS = 20_000;
const MAX_ATTEMPTS = 3;
const RETRY_BASE_DELAY_MS = 400;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Reads the configured root folder ID. This is the ONLY place a Drive
 * folder ID is read from config — every other function takes an
 * explicit `folderId`/`fileId` argument. Nothing in this codebase
 * hardcodes a folder ID.
 */
export function getRootFolderId(): string {
  if (!env.GOOGLE_DRIVE_ROOT_FOLDER_ID) {
    throw new DriveServiceError(
      "CONFIG_ERROR",
      "GOOGLE_DRIVE_ROOT_FOLDER_ID is not set. Add it to .env.local — see .env.example.",
    );
  }
  return env.GOOGLE_DRIVE_ROOT_FOLDER_ID;
}

function getScriptUrl(): string {
  if (!env.GOOGLE_APPS_SCRIPT_URL) {
    throw new DriveServiceError(
      "CONFIG_ERROR",
      "GOOGLE_APPS_SCRIPT_URL is not set. Deploy apps-script/Code.gs as a Web App " +
        "(see apps-script/README.md) and add its /exec URL to .env.local.",
    );
  }
  return env.GOOGLE_APPS_SCRIPT_URL;
}

function buildScriptUrl(action: string, params: Record<string, string>): string {
  const url = new URL(getScriptUrl());
  url.searchParams.set("action", action);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  if (env.GOOGLE_APPS_SCRIPT_TOKEN) {
    url.searchParams.set("token", env.GOOGLE_APPS_SCRIPT_TOKEN);
  }
  return url.toString();
}

/**
 * Low-level fetch against the Apps Script Web App. Every exported
 * function funnels through here — it's the only place that knows about
 * HTTP, timeouts, retries, the response envelope, and caching.
 *
 * Wrapped in React's `cache()` so repeated calls for the *same URL*
 * within a single server render are deduped to one network request
 * (request-level memoization). This is layered on top of, not instead
 * of, Next.js's persistent fetch cache below (`next: { revalidate }`),
 * which survives across requests. Retries happen INSIDE this cached
 * function (not around it) so a transient failure doesn't get
 * permanently memoized as this render's result.
 *
 * Takes a single string argument deliberately — React's `cache()`
 * keys on argument identity, and strings compare by value, whereas a
 * fresh `{ folderId }` object literal at each call site would never
 * hit the memoized entry.
 *
 * Retries only NETWORK_ERROR/TIMEOUT (up to 3 attempts, exponential
 * backoff) — those are the failure modes an Apps Script cold start or a
 * transient connection blip actually produces. A non-2xx status or
 * malformed JSON is treated as non-transient (a config/deployment
 * problem) and surfaces immediately, since retrying wouldn't help.
 */
const fetchDriveJson = cache(async function fetchDriveJson(url: string): Promise<unknown> {
  const parsedUrl = new URL(url);
  const action = parsedUrl.searchParams.get("action") ?? "unknown";
  const idParam =
    parsedUrl.searchParams.get("folderId") ?? parsedUrl.searchParams.get("fileId") ?? "root";

  let lastError: DriveServiceError = new DriveServiceError(
    "UNKNOWN",
    "Google Drive request failed for an unknown reason.",
  );

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        // Next.js's persistent data cache: revalidated in the background
        // after this many seconds. Tagged per action+id so a future
        // Route Handler could call `revalidateTag()` for instant
        // invalidation instead of waiting out the revalidate window.
        next: {
          revalidate: env.DRIVE_CACHE_REVALIDATE_SECONDS,
          tags: ["drive", `drive:${action}:${idParam}`],
        },
      });
      clearTimeout(timeout);

      if (!response.ok) {
        // Not the transient kind — surface immediately, no retry.
        throw new DriveServiceError(
          "NETWORK_ERROR",
          `Google Drive service responded with HTTP ${response.status}.`,
        );
      }

      try {
        return await response.json();
      } catch (cause) {
        // Malformed response is a deployment problem, not a blip — no retry.
        throw new DriveServiceError(
          "INVALID_RESPONSE",
          "Google Drive service did not return valid JSON. If you just deployed the " +
            'Apps Script, confirm the deployment\'s access is set to "Anyone".',
          cause,
        );
      }
    } catch (cause) {
      clearTimeout(timeout);

      const driveError =
        cause instanceof DriveServiceError
          ? cause
          : new DriveServiceError(
              controller.signal.aborted ? "TIMEOUT" : "NETWORK_ERROR",
              controller.signal.aborted
                ? `Google Drive request timed out after ${REQUEST_TIMEOUT_MS}ms.`
                : "Failed to reach the Google Drive service. Check GOOGLE_APPS_SCRIPT_URL and your network connection.",
              cause,
            );

      lastError = driveError;
      const isRetryable = driveError.code === "NETWORK_ERROR" || driveError.code === "TIMEOUT";

      if (!isRetryable || attempt === MAX_ATTEMPTS) {
        throw driveError;
      }

      await wait(RETRY_BASE_DELAY_MS * 2 ** (attempt - 1));
    }
  }

  // Unreachable — the loop above always returns or throws — but keeps
  // TypeScript satisfied that this function always resolves or rejects.
  throw lastError;
});

async function callDriveScript(action: string, params: Record<string, string>): Promise<unknown> {
  const json = await fetchDriveJson(buildScriptUrl(action, params));

  const errorParse = errorEnvelopeSchema.safeParse(json);
  if (errorParse.success) {
    const { code, message } = errorParse.data.error;
    throw new DriveServiceError(isDriveErrorCode(code) ? code : "UNKNOWN", message);
  }

  return json;
}

/**
 * Lists the direct children (folders and files) of a Drive folder,
 * along with the folder's own metadata. Omit `folderId` to list the
 * configured root folder.
 */
export async function listFolderChildren(folderId?: string): Promise<DriveFolderListing> {
  const id = folderId ?? getRootFolderId();
  const json = await callDriveScript("listChildren", { folderId: id });

  const parsed = successEnvelope(driveFolderListingSchema).safeParse(json);
  if (!parsed.success) {
    throw new DriveServiceError(
      "INVALID_RESPONSE",
      `Unexpected response shape from listFolderChildren: ${parsed.error.message}`,
    );
  }
  return parsed.data.data;
}

/**
 * Finds a direct child folder by name (case-insensitive, whitespace-
 * trimmed) rather than by a hardcoded ID — this is how sections like
 * /naac and /iqac locate "their" subfolder under a shared root without
 * either one needing its own env var. Returns null if no match is
 * found (not an error — the caller decides what a missing section
 * means, e.g. a sample-data fallback).
 */
export async function findChildFolderByName(
  parentId: string,
  name: string,
): Promise<DriveFolder | null> {
  const listing = await listFolderChildren(parentId);
  const target = name.trim().toLowerCase();
  return listing.folders.find((folder) => folder.name.trim().toLowerCase() === target) ?? null;
}

/** Fetches metadata for a single folder by ID. */
export async function getFolderById(folderId: string): Promise<DriveFolder> {
  const json = await callDriveScript("getFolder", { folderId });

  const parsed = successEnvelope(driveItemSchema).safeParse(json);
  if (!parsed.success || parsed.data.data.type !== "folder") {
    throw new DriveServiceError(
      "INVALID_RESPONSE",
      "Unexpected response shape from getFolderById.",
    );
  }
  return parsed.data.data;
}

/** Fetches metadata for a single file by ID. */
export async function getFileById(fileId: string): Promise<DriveFile> {
  const json = await callDriveScript("getFile", { fileId });

  const parsed = successEnvelope(driveItemSchema).safeParse(json);
  if (!parsed.success || parsed.data.data.type !== "file") {
    throw new DriveServiceError("INVALID_RESPONSE", "Unexpected response shape from getFileById.");
  }
  return parsed.data.data;
}

interface CrawlResult {
  folders: DriveFolder[];
  files: DriveFile[];
}

/**
 * Sequentially crawls a folder and its descendants down to `maxDepth`
 * levels, collecting every folder and file along the way. Shared by
 * getRecentFiles (filters/sorts by modifiedTime) and searchDrive
 * (filters by name) — neither re-implements this walk itself.
 *
 * Sequential, not Promise.all — Apps Script Web Apps have real
 * concurrent-execution limits, and firing every sibling folder's
 * request at once was a real, reproduced cause of intermittent
 * failures under an actual folder tree. Slower, but reliable; neither
 * caller here is on a latency-sensitive path.
 */
async function crawlFolderTree(rootId: string, maxDepth: number): Promise<CrawlResult> {
  const folders: DriveFolder[] = [];
  const files: DriveFile[] = [];

  async function walk(folderId: string, depth: number): Promise<void> {
    const listing = await listFolderChildren(folderId);
    folders.push(...listing.folders);
    files.push(...listing.files);
    if (depth >= maxDepth) return;
    for (const folder of listing.folders) {
      await walk(folder.id, depth + 1);
    }
  }

  await walk(rootId, 0);
  return { folders, files };
}

export interface RecentFilesOptions {
  /** Max files to return, most recently modified first. Default 12. */
  limit?: number;
  /**
   * How many folder levels deep to scan from the root. Default 2.
   * Apps Script doesn't expose a single "recent files across the whole
   * tree" query, so this composes the existing `listFolderChildren`
   * into a bounded crawl instead — genuinely live data, traded off
   * against not being a complete whole-tree scan. A file changed
   * deeper than `maxDepth` won't show up here. If the Drive tree grows
   * large enough for this to matter, the right fix is a dedicated Apps
   * Script action that does this walk server-side — this function's
   * signature would stay the same either way.
   */
  maxDepth?: number;
}

/** Recently modified files, scanned from the configured root down to `maxDepth` levels. */
export async function getRecentFiles(options: RecentFilesOptions = {}): Promise<DriveFile[]> {
  const { limit = 12, maxDepth = 2 } = options;
  const { files } = await crawlFolderTree(getRootFolderId(), maxDepth);

  return files
    .sort((a, b) => new Date(b.modifiedTime).getTime() - new Date(a.modifiedTime).getTime())
    .slice(0, limit);
}

export interface SearchOptions {
  /** Max results per type (folders, files). Default 40. */
  limit?: number;
  /** How many folder levels deep to scan within each section. Default 5. */
  maxDepth?: number;
}

/**
 * Searches folder and file NAMES across every configured section
 * (config/drive-sections.ts) — NOT Drive's `fullText contains` (file
 * *content*) search. That's a deliberate scope limit, not an oversight:
 * `apps-script/Code.gs` doesn't expose a fullText-search action, and
 * this avoids touching the working backend to add one. If content
 * search is needed later, the right fix is a dedicated Apps Script
 * action — this function's return shape wouldn't need to change.
 *
 * Each result is tagged with `sectionBasePath` (e.g. "/naac") since a
 * search spans multiple sections and each needs its own link prefix —
 * see components/explorer/search-results.tsx.
 */
export async function searchDrive(
  query: string,
  options: SearchOptions = {},
): Promise<DriveSearchResults> {
  const { limit = 40, maxDepth = 5 } = options;
  const term = query.trim().toLowerCase();

  const folders: DriveSearchResultFolder[] = [];
  const files: DriveSearchResultFile[] = [];
  if (!term) return { folders, files };

  for (const section of driveSections) {
    const sectionRoot = await findChildFolderByName(getRootFolderId(), section.name);
    if (!sectionRoot) continue;

    const { folders: sectionFolders, files: sectionFiles } = await crawlFolderTree(
      sectionRoot.id,
      maxDepth,
    );

    for (const folder of sectionFolders) {
      if (folder.name.toLowerCase().includes(term)) {
        folders.push({ ...folder, sectionBasePath: section.basePath });
      }
    }
    for (const file of sectionFiles) {
      if (file.name.toLowerCase().includes(term)) {
        files.push({ ...file, sectionBasePath: section.basePath });
      }
    }
  }

  return { folders: folders.slice(0, limit), files: files.slice(0, limit) };
}

export interface DriveStatsOptions {
  /**
   * How many folder levels deep to scan within each section. Default 8
   * — deeper than getRecentFiles/searchDrive's defaults, since an
   * undercounted total is a more visibly wrong result than a missed
   * "recent" or search hit. Still bounded, for the same reason every
   * other crawl here is: Apps Script Web Apps have real
   * concurrent-execution limits, and an unbounded crawl over an
   * unexpectedly large tree is not something to risk on a page likely
   * to be visited often.
   */
  maxDepth?: number;
}

export async function getDriveStats(options: DriveStatsOptions = {}): Promise<DriveStats> {
  const { maxDepth = 8 } = options;

  try {
    const rootId = getRootFolderId();
    const rootListing = await listFolderChildren(rootId);

    const allFoldersMap = new Map<string, DriveFolder>();
    const allFilesMap = new Map<string, DriveFile>();
    const sectionStatsMap = new Map<string, { folders: number; files: number }>();

    for (const section of driveSections) {
      sectionStatsMap.set(section.name, { folders: 0, files: 0 });
    }

    async function crawlSubtree(
      folderId: string,
      assignedSection: string,
      depth: number,
    ): Promise<void> {
      let listing: DriveFolderListing;
      try {
        listing = await listFolderChildren(folderId);
      } catch {
        return;
      }

      for (const folder of listing.folders) {
        if (!allFoldersMap.has(folder.id)) {
          allFoldersMap.set(folder.id, folder);
          if (sectionStatsMap.has(assignedSection)) {
            sectionStatsMap.get(assignedSection)!.folders++;
          }
        }
        if (depth < maxDepth) {
          await crawlSubtree(folder.id, assignedSection, depth + 1);
        }
      }

      for (const file of listing.files) {
        if (!allFilesMap.has(file.id)) {
          allFilesMap.set(file.id, file);
          if (sectionStatsMap.has(assignedSection)) {
            sectionStatsMap.get(assignedSection)!.files++;
          }
        }
      }
    }

    for (const childFolder of rootListing.folders) {
      allFoldersMap.set(childFolder.id, childFolder);

      const matchedSection = driveSections.find((s) => {
        const sName = s.name.toLowerCase();
        const fName = childFolder.name.trim().toLowerCase();
        return (
          fName === sName ||
          fName.includes(sName) ||
          (s.basePath === "/naac" && fName.includes("naac")) ||
          (s.basePath === "/iqac" && fName.includes("iqac"))
        );
      });

      const assignedSection = matchedSection ? matchedSection.name : "NAAC Application";
      if (sectionStatsMap.has(assignedSection)) {
        sectionStatsMap.get(assignedSection)!.folders++;
      }

      await crawlSubtree(childFolder.id, assignedSection, 1);
    }

    for (const rootFile of rootListing.files) {
      if (!allFilesMap.has(rootFile.id)) {
        allFilesMap.set(rootFile.id, rootFile);
        const defaultSec = "NAAC Application";
        if (sectionStatsMap.has(defaultSec)) {
          sectionStatsMap.get(defaultSec)!.files++;
        }
      }
    }

    let totalSizeBytes = 0;
    let updatedThisWeek = 0;
    let mostRecentTime: number | null = null;
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const fileTypeCounts = new Map<string, number>();

    for (const file of allFilesMap.values()) {
      if (typeof file.size === "number" && !Number.isNaN(file.size)) {
        totalSizeBytes += file.size;
      }

      const modifiedAt = new Date(file.modifiedTime).getTime();
      if (!Number.isNaN(modifiedAt)) {
        if (modifiedAt >= oneWeekAgo) updatedThisWeek++;
        if (mostRecentTime === null || modifiedAt > mostRecentTime) {
          mostRecentTime = modifiedAt;
        }
      }

      const { label } = getFileTypeStyle(file);
      fileTypeCounts.set(label, (fileTypeCounts.get(label) ?? 0) + 1);
    }

    const bySection: DriveSectionStats[] = driveSections.map((section) => {
      const stats = sectionStatsMap.get(section.name) ?? { folders: 0, files: 0 };
      return {
        basePath: section.basePath,
        name: section.name,
        folders: stats.folders,
        files: stats.files,
      };
    });

    const fileTypeBreakdown: DriveFileTypeStat[] = Array.from(fileTypeCounts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);

    return {
      totalFolders: allFoldersMap.size,
      totalFiles: allFilesMap.size,
      totalSizeBytes,
      updatedThisWeek,
      lastUpdated: mostRecentTime !== null ? new Date(mostRecentTime).toISOString() : null,
      distinctFileTypes: fileTypeBreakdown.length,
      bySection,
      fileTypeBreakdown,
    };
  } catch (err) {
    return {
      totalFolders: 0,
      totalFiles: 0,
      totalSizeBytes: 0,
      updatedThisWeek: 0,
      lastUpdated: null,
      distinctFileTypes: 0,
      bySection: driveSections.map((s) => ({
        basePath: s.basePath,
        name: s.name,
        folders: 0,
        files: 0,
      })),
      fileTypeBreakdown: [],
    };
  }
}
