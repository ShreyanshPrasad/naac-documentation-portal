"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { staggerContainer } from "@/styles/motion";
import { cn } from "@/lib/utils";

/**
 * Wraps a set of FolderCard/FileCard children in a responsive grid with
 * a staggered entrance animation. Reused by every grid of cards in the
 * app so the breakpoints and animation timing are defined exactly
 * once.
 *
 * Respects `prefers-reduced-motion` (see page-transition.tsx for why
 * this needs an explicit JS check rather than relying on the global
 * CSS override).
 */
export function ItemGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const gridClassName = cn(
    "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
    className,
  );

  if (shouldReduceMotion) {
    return <div className={gridClassName}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={gridClassName}
    >
      {children}
    </motion.div>
  );
}
