import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion variants. Any component that animates (Sidebar
 * drawer, page transitions, future file-grid items) imports from here
 * instead of redefining transition curves/durations inline — keeps
 * motion feeling consistent across the whole app.
 *
 * `app/globals.css` holds *static* CSS (design tokens, Tailwind layers).
 * This file holds *motion* presets, which need to be JS objects to plug
 * into Framer Motion's `variants` prop — that's the division of labor
 * between `styles/` and `app/globals.css`.
 */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15, ease: "easeOut" } },
};

export const slideInFromLeft: Variants = {
  hidden: { x: "-100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  },
  exit: {
    x: "-100%",
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
};
