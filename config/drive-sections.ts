export interface DriveSection {
  /** The Drive folder name this section looks for under the configured root (matched case-insensitively). */
  name: string;
  /** The app route this section is mounted at. */
  basePath: string;
}

/**
 * Single source of truth for "which Drive subfolder maps to which app
 * route." app/naac, app/iqac, and services/google-drive.ts's
 * searchDrive() all read from this instead of each hardcoding the
 * folder name string separately — rename a section here once instead
 * of hunting down every place that referenced it.
 */
export const driveSections: DriveSection[] = [
  { name: "NAAC Application", basePath: "/naac" },
  { name: "IQAC", basePath: "/iqac" },
];
