/**
 * NAAC Documentation Portal — Drive read-only data service.
 *
 * Deployed as a Web App (see README.md in this folder for step-by-step
 * instructions). Runs under the deploying Google account's own Drive
 * access — no service-account key needed. The Drive folders this reads
 * are shared as "Anyone with the link — Viewer", so the deploying
 * account only ever needs viewer access, same as any visitor would.
 *
 * Exposes exactly three read-only actions, each returning JSON:
 *   ?action=listChildren&folderId=...   → { folder, folders[], files[] }
 *   ?action=getFolder&folderId=...      → a single folder's metadata
 *   ?action=getFile&fileId=...          → a single file's metadata
 *
 * This script never modifies Drive — only Files.list / Files.get calls
 * are used anywhere below.
 *
 * REQUIREMENT: the "Drive API" Advanced Google Service must be enabled
 * for this project (Services (+) in the left sidebar → Drive API → Add).
 * This exposes the `Drive` object used below, which mirrors the Drive
 * REST API v3 field names exactly.
 */

var DRIVE_FIELDS =
  "id,name,mimeType,parents,modifiedTime,size,thumbnailLink,webViewLink,webContentLink";

function doGet(e) {
  try {
    if (!isAuthorized_(e)) {
      return jsonResponse_({
        ok: false,
        error: { code: "FORBIDDEN", message: "Invalid or missing token." },
      });
    }

    var action = e.parameter.action;

    if (action === "listChildren") {
      return jsonResponse_(listChildren_(e.parameter.folderId));
    }
    if (action === "getFolder") {
      return jsonResponse_(getFolderMeta_(e.parameter.folderId));
    }
    if (action === "getFile") {
      return jsonResponse_(getFileMeta_(e.parameter.fileId));
    }

    return jsonResponse_({
      ok: false,
      error: { code: "INVALID_RESPONSE", message: "Unknown or missing action: " + action },
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: { code: "UNKNOWN", message: String((err && err.message) || err) },
    });
  }
}

/**
 * Checks the shared-secret token, if one is configured. Set it via
 * File → Project Settings → Script Properties → add "API_TOKEN".
 * If no API_TOKEN property is set, the check is skipped (not
 * recommended for a public deployment — see README.md).
 */
function isAuthorized_(e) {
  var expected = PropertiesService.getScriptProperties().getProperty("API_TOKEN");
  if (!expected) return true;
  return e.parameter.token === expected;
}

function listChildren_(folderId) {
  if (!folderId) {
    return { ok: false, error: { code: "INVALID_RESPONSE", message: "folderId is required." } };
  }

  var folderMeta = safeGetFile_(folderId);
  if (!folderMeta) {
    return { ok: false, error: { code: "NOT_FOUND", message: "Folder not found: " + folderId } };
  }
  if (folderMeta.mimeType !== "application/vnd.google-apps.folder") {
    return {
      ok: false,
      error: { code: "INVALID_RESPONSE", message: "ID is not a folder: " + folderId },
    };
  }

  var children = listAllChildren_(folderId);
  var items = children.map(toDriveItem_);

  return {
    ok: true,
    data: {
      folder: toDriveItem_(folderMeta),
      folders: items.filter(function (item) {
        return item.type === "folder";
      }),
      files: items.filter(function (item) {
        return item.type === "file";
      }),
    },
  };
}

function getFolderMeta_(folderId) {
  if (!folderId) {
    return { ok: false, error: { code: "INVALID_RESPONSE", message: "folderId is required." } };
  }
  var meta = safeGetFile_(folderId);
  if (!meta) {
    return { ok: false, error: { code: "NOT_FOUND", message: "Folder not found: " + folderId } };
  }
  var item = toDriveItem_(meta);
  if (item.type !== "folder") {
    return {
      ok: false,
      error: { code: "INVALID_RESPONSE", message: "ID is not a folder: " + folderId },
    };
  }
  return { ok: true, data: item };
}

function getFileMeta_(fileId) {
  if (!fileId) {
    return { ok: false, error: { code: "INVALID_RESPONSE", message: "fileId is required." } };
  }
  var meta = safeGetFile_(fileId);
  if (!meta) {
    return { ok: false, error: { code: "NOT_FOUND", message: "File not found: " + fileId } };
  }
  return { ok: true, data: toDriveItem_(meta) };
}

/** Fetches one file/folder's metadata; returns null instead of throwing on a 404. */
function safeGetFile_(id) {
  try {
    return Drive.Files.get(id, { fields: DRIVE_FIELDS });
  } catch (err) {
    return null;
  }
}

/** Lists every direct child of a folder, paging through results (Drive caps a single page at 1000). */
function listAllChildren_(folderId) {
  var query = "'" + folderId + "' in parents and trashed = false";
  var fields = "nextPageToken, files(" + DRIVE_FIELDS + ")";
  var all = [];
  var pageToken = null;

  do {
    var response = Drive.Files.list({
      q: query,
      fields: fields,
      pageSize: 1000,
      orderBy: "folder,name",
      pageToken: pageToken || null,
    });
    all = all.concat(response.files || []);
    pageToken = response.nextPageToken;
  } while (pageToken);

  return all;
}

/** Maps a raw Drive API file resource to the app's DriveFolder/DriveFile shape. */
function toDriveItem_(meta) {
  var isFolder = meta.mimeType === "application/vnd.google-apps.folder";
  var parentId = meta.parents && meta.parents.length ? meta.parents[0] : null;

  if (isFolder) {
    return {
      type: "folder",
      id: meta.id,
      name: meta.name,
      parentId: parentId,
      mimeType: meta.mimeType,
      modifiedTime: meta.modifiedTime,
    };
  }

  return {
    type: "file",
    id: meta.id,
    name: meta.name,
    parentId: parentId,
    mimeType: meta.mimeType,
    modifiedTime: meta.modifiedTime,
    size: meta.size ? Number(meta.size) : null,
    thumbnailLink: meta.thumbnailLink || null,
    previewLink: meta.webViewLink || null,
    downloadLink: meta.webContentLink || null,
  };
}

/**
 * Note: Apps Script's ContentService always returns HTTP 200 for a Web
 * App response — there's no way to set a different status code. Errors
 * are therefore signaled in the JSON body (`{ ok: false, error }`), and
 * the Next.js service layer checks that field rather than the HTTP
 * status.
 */
function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
