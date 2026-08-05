/**
 * Pure, dependency-free formatting helpers.
 *
 * Distinction from `lib/`: `lib/` holds app *infrastructure* (env access,
 * the Tailwind class-merge helper, the query client). `utils/` holds
 * generic, portable functions with no knowledge of Next.js, React, or
 * this app's config — they could be copy-pasted into any project.
 * Nothing here should import from `lib/`, `components/`, or `config/`.
 */

/** Format a byte count as a human-readable size string (e.g. "4.2 MB"). */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / 1024 ** exponent;

  return `${value.toFixed(exponent === 0 ? 0 : decimals)} ${units[exponent]}`;
}

/** Format a date (ISO string, timestamp, or Date) as a short readable date. */
export function formatDate(date: string | number | Date): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

/**
 * Format a date as relative time ("3 days ago", "just now") for recent
 * dates, falling back to `formatDate`'s absolute format beyond 30 days
 * — a relative string stops being useful ("2 months ago" is less
 * informative than the actual date).
 */
export function formatRelativeTime(date: string | number | Date): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "—";

  const diffMs = Date.now() - d.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHour = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHour / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? "" : "s"} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour === 1 ? "" : "s"} ago`;
  if (diffDay < 30) return `${diffDay} day${diffDay === 1 ? "" : "s"} ago`;
  return formatDate(d);
}

/** Truncate text to a max length, appending an ellipsis if cut. */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
}
