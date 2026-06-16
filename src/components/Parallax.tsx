"use client";

/**
 * Parallax — scroll-linked vertical drift for depth.
 *
 * Translates its children on the Y axis as the element passes through the
 * viewport (positive `speed` = moves slower/opposite to scroll → depth).
 * Used on section background motifs and accent layers. No-op for reduced motion.
 *
 * How to tweak:
 *  - `speed` magnitude of drift in px (≈ ±speed across the scroll range).
 */

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function Parallax({
  children,
  speed = 60,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <motion.div ref={ref} style={{ y: reduce ? 0 : y }} className={className}>
      {children}
    </motion.div>
  );
}
