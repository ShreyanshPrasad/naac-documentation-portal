/**
 * Every function in services/google-drive.ts throws this instead of a
 * plain Error, so callers (Server Components, future Route Handlers)
 * can branch on `error.code` — e.g. show a "not found" UI for
 * NOT_FOUND vs. a generic failure state for NETWORK_ERROR — without
 * parsing message strings.
 */
export type DriveErrorCode =
  | "CONFIG_ERROR"
  | "NOT_FOUND"
  | "FORBIDDEN"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "INVALID_RESPONSE"
  | "UNKNOWN";

const DRIVE_ERROR_CODES: readonly DriveErrorCode[] = [
  "CONFIG_ERROR",
  "NOT_FOUND",
  "FORBIDDEN",
  "NETWORK_ERROR",
  "TIMEOUT",
  "INVALID_RESPONSE",
  "UNKNOWN",
];

export function isDriveErrorCode(code: string): code is DriveErrorCode {
  return (DRIVE_ERROR_CODES as string[]).includes(code);
}

export class DriveServiceError extends Error {
  readonly code: DriveErrorCode;
  override readonly cause?: unknown;

  constructor(code: DriveErrorCode, message: string, cause?: unknown) {
    super(message);
    this.name = "DriveServiceError";
    this.code = code;
    this.cause = cause;
  }
}
