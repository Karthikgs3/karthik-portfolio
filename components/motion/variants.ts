import type { Variants } from "framer-motion";

/**
 * Centralized motion vocabulary. Rule: every section gets fade+translate
 * on scroll-in (8-12px, 400-500ms, easeOut) by default. Parallax / blur /
 * scale are reserved for the hero and the signature status-line only —
 * not applied per-section as a template tic.
 */

const easeOut = [0.16, 1, 0.3, 1] as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: easeOut } },
};

export const staggerContainer = (
  staggerChildren = 0.08,
  delayChildren = 0
): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

// Hero-only: slightly larger translate + subtle blur-in, used once.
export const heroReveal: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const microTap = { scale: 0.97 };
export const microHoverY = { y: -2 };
