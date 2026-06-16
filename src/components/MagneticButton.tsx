"use client";

/**
 * MagneticButton — a link CTA that drifts toward the cursor on hover, then
 * springs back. Restrained (small strength) and purposeful — used only on
 * primary CTAs, never everywhere. Disabled for reduced-motion users.
 *
 * How to tweak:
 *  - `strength` how far it follows the cursor (0.2–0.5 is tasteful).
 *  - Spring feel: edit the useSpring config.
 */

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
};

export default function MagneticButton({ href, children, className, strength = 0.35, ariaLabel }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
