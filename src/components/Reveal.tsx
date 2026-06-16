"use client";

/**
 * Reveal — reusable scroll-triggered entrance.
 *
 * Wrap any block; it fades + slides up once when it scrolls into view.
 * Used across every section so motion stays consistent and tasteful.
 *
 * How to tweak:
 *  - `delay`   stagger siblings (e.g. delay={i * 0.08} inside a map)
 *  - `y`       travel distance in px (smaller = subtler)
 *  - Honors prefers-reduced-motion automatically (no transform, instant).
 */

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export default function Reveal({ children, delay = 0, y = 22, className }: RevealProps) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.55, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }} // fire once, a bit before fully in view
    >
      {children}
    </motion.div>
  );
}
