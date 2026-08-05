import type { MetadataRoute } from "next";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

/**
 * Reuses config/routes.ts rather than listing pages again — the
 * static, nav-visible routes are what's worth indexing; live Drive
 * folder paths under /naac and /iqac aren't (nothing stable to point
 * a crawler at, and Drive already controls who can view them).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((route) => route.showInNav)
    .map((route) => ({
      url: `${siteConfig.url}${route.href}`,
      lastModified: new Date(),
    }));
}
