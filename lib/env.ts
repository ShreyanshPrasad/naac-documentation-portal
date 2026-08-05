import "server-only";
import { z } from "zod";

/**
 * Single source of truth for server-side environment variables.
 *
 * Why this file exists:
 * - Fails fast at import time if a required variable is missing or
 *   malformed, instead of failing deep inside a Drive call with a
 *   cryptic error.
 * - Gives every other module a typed `env` object instead of scattering
 *   `process.env.X!` casts throughout the codebase.
 *
 * Drive access goes through a Google Apps Script Web App (see
 * apps-script/Code.gs), not the `googleapis` Node SDK — there's no
 * service-account JSON key to manage; the script runs under the
 * deploying Google account's own Drive access. See apps-script/README.md
 * for how to deploy it and get the values below.
 */
const envSchema = z.object({
  // The deployed Apps Script Web App's /exec URL (see apps-script/README.md).
  GOOGLE_APPS_SCRIPT_URL: z.string().url().optional(),
  // Optional shared secret the script checks on every request. Strongly
  // recommended: without it, anyone who obtains the exec URL can query
  // any folder/file ID the script's owner can see.
  GOOGLE_APPS_SCRIPT_TOKEN: z.string().optional(),
  // The root folder ID that represents the top of the NAAC hierarchy.
  // Read at runtime by services/google-drive.ts — never hardcoded.
  GOOGLE_DRIVE_ROOT_FOLDER_ID: z.string().optional(),
  // How long (seconds) Drive responses may be cached before revalidating
  // against live Drive data.
  DRIVE_CACHE_REVALIDATE_SECONDS: z.coerce.number().int().positive().default(60),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables. Check .env.local against .env.example.");
  }
  return parsed.data;
}

export const env = loadEnv();
