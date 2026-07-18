"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Signature element: an ambient "live system" line — styled like an
 * uptime/monitoring waveform rather than decoration. Reappears at a few
 * anchor points (hero, section dividers) as a connective thread. Stays
 * abstract on purpose so it never reads as finance/stock-specific —
 * it has to still make sense once non-StockPilot projects are added.
 *
 * Reduced-motion: renders as a static path, no animation.
 */
export function StatusLine({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  const path =
    "M0,20 C40,20 60,8 100,8 C140,8 150,32 190,32 C230,32 245,4 290,4 C330,4 350,26 400,26 C450,26 470,14 520,14 C560,14 580,20 620,20 C660,20 690,10 730,10 C780,10 800,24 850,24 C900,24 920,16 960,16 L1000,16";

  return (
    <svg
      viewBox="0 0 1000 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="statusLineGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--signal-start)" stopOpacity="0" />
          <stop offset="15%" stopColor="var(--signal-start)" stopOpacity="0.7" />
          <stop offset="50%" stopColor="var(--signal-end)" stopOpacity="0.9" />
          <stop offset="85%" stopColor="var(--signal-end)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--signal-end)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={path}
        fill="none"
        stroke="var(--border)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {shouldReduceMotion ? (
        <path
          d={path}
          fill="none"
          stroke="url(#statusLineGradient)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      ) : (
        <motion.path
          d={path}
          fill="none"
          stroke="url(#statusLineGradient)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="140 860"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: -1000 }}
          transition={{
            duration: 7,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      )}
    </svg>
  );
}
