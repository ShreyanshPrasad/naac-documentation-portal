"use client";

import { Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbContext } from "@/context/breadcrumb-context";
import { buildBreadcrumbTrail } from "@/lib/breadcrumbs";

/**
 * Mounted exactly once, in components/layout/main-layout.tsx — no page
 * renders its own breadcrumb. The trail is derived from the current
 * pathname (lib/breadcrumbs.ts + config/routes.ts), with any
 * page-supplied title overrides (context/breadcrumb-context.tsx) —
 * e.g. live Google Drive folder names — taking priority over the
 * generic title-cased-URL-segment fallback.
 *
 * Hidden on "/" — a single "Home" crumb on the home page itself adds no
 * information.
 */
export function RouteBreadcrumb() {
  const pathname = usePathname();
  const { overrides } = useBreadcrumbContext();
  const trail = buildBreadcrumbTrail(pathname, overrides);

  if (trail.length <= 1) return null;

  return (
    <div className="border-b border-border px-4 py-2.5 sm:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1;
            return (
              <Fragment key={crumb.href}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{crumb.title}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={crumb.href} className="flex items-center gap-1">
                        {index === 0 && <Home className="size-3.5" />}
                        {crumb.title}
                      </Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
