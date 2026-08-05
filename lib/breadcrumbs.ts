import { routes } from "@/config/routes";

export interface BreadcrumbCrumb {
  href: string;
  title: string;
}

/**
 * Builds a Home → ... → current-page trail for a pathname.
 *
 * Segments that match a registered route (config/routes.ts) use its
 * title; unrecognized segments fall back to a title-cased version of
 * the URL segment, UNLESS `titleOverrides` supplies a real name for
 * that exact href — which is how live Google Drive folder names (raw
 * IDs in the URL) get a readable breadcrumb instead of the title-cased
 * ID itself. See components/layout/set-breadcrumb-titles.tsx for how a
 * page supplies these.
 */
export function buildBreadcrumbTrail(
  pathname: string,
  titleOverrides: Record<string, string> = {},
): BreadcrumbCrumb[] {
  if (pathname === "/") {
    return [{ href: "/", title: "Home" }];
  }

  const segments = pathname.split("/").filter(Boolean);
  const trail: BreadcrumbCrumb[] = [{ href: "/", title: "Home" }];

  let cumulativeHref = "";
  for (const segment of segments) {
    cumulativeHref += `/${segment}`;
    const registered = routes.find((route) => route.href === cumulativeHref);
    trail.push({
      href: cumulativeHref,
      title: titleOverrides[cumulativeHref] ?? registered?.title ?? titleCase(segment),
    });
  }

  return trail;
}

function titleCase(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
