"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { fadeIn } from "@/styles/motion";

/**
 * Wraps route content in a short fade keyed by pathname, so navigating
 * between pages doesn't hard-cut. Kept deliberately subtle (150ms) —
 * this is a polish detail, not a showcase animation.
 *
 * Respects `prefers-reduced-motion`: Framer Motion doesn't honor that
 * media query on its own (it animates via JS-driven transforms, not
 * CSS transitions, so the global CSS override in app/globals.css
 * doesn't reach it) — `useReducedMotion()` is the explicit opt-out.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
