"use client";

/**
 * LenisProvider — app-wide buttery smooth scrolling.
 *
 * Wraps the app (mounted in layout.tsx). Lenis drives the real window scroll
 * position, so Framer Motion's useScroll keeps working as normal. Disabled
 * entirely for users who prefer reduced motion (native scroll instead).
 *
 * How to tweak:
 *  - `duration` / `lerp` change the glide feel (higher duration = slower ease).
 */

import { useEffect } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Respect reduced-motion: skip smoothing, leave native scroll untouched.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
