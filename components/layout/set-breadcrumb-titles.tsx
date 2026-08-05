"use client";

import { useEffect } from "react";
import { useBreadcrumbContext } from "@/context/breadcrumb-context";

interface SetBreadcrumbTitlesProps {
  /** `{ href: title }` for any URL segment the static route registry can't title — e.g. a live Drive folder name. */
  titles: Record<string, string>;
}

/**
 * Renders nothing. A Server Component page (e.g.
 * app/naac/[[...folderPath]]/page.tsx) fetches folder names server-side
 * and passes them here as plain data — no Drive logic runs in this
 * component itself. Clears its titles on unmount, so navigating away
 * doesn't leak stale names into the next page's breadcrumb.
 */
export function SetBreadcrumbTitles({ titles }: SetBreadcrumbTitlesProps) {
  const { setOverrides } = useBreadcrumbContext();

  useEffect(() => {
    setOverrides(titles);
    return () => setOverrides({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(titles)]);

  return null;
}
