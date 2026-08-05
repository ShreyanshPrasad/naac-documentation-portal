import { z } from "zod";

/**
 * The Apps Script is an external HTTP dependency we don't get compile-time
 * safety on — a bad deployment, a typo in Code.gs, or Google returning an
 * HTML login page instead of JSON can all produce a response that
 * "looks like" data but isn't. Every response is validated against these
 * schemas before the rest of the app ever sees it, rather than trusting
 * a raw `as DriveFile` cast.
 */

const driveFolderSchema = z.object({
  type: z.literal("folder"),
  id: z.string(),
  name: z.string(),
  parentId: z.string().nullable(),
  mimeType: z.string(),
  modifiedTime: z.string(),
});

const driveFileSchema = z.object({
  type: z.literal("file"),
  id: z.string(),
  name: z.string(),
  parentId: z.string().nullable(),
  mimeType: z.string(),
  modifiedTime: z.string(),
  size: z.number().nullable(),
  thumbnailLink: z.string().nullable(),
  previewLink: z.string().nullable(),
  downloadLink: z.string().nullable(),
});

export const driveItemSchema = z.discriminatedUnion("type", [
  driveFolderSchema,
  driveFileSchema,
]);

export const driveFolderListingSchema = z.object({
  folder: driveFolderSchema,
  folders: z.array(driveFolderSchema),
  files: z.array(driveFileSchema),
});

/** Every successful Apps Script response is wrapped in `{ ok: true, data }`. */
export function successEnvelope<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({ ok: z.literal(true), data: dataSchema });
}

/** Every failed Apps Script response is wrapped in `{ ok: false, error }`. */
export const errorEnvelopeSchema = z.object({
  ok: z.literal(false),
  error: z.object({ code: z.string(), message: z.string() }),
});
