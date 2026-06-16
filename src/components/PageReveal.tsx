"use client";

/**
 * PageReveal — a one-time load wipe. A full-screen panel (with the wordmark)
 * lifts up to reveal the page, instead of a plain fade. Removes itself when the
 * animation finishes. Skipped entirely for reduced-motion users.
 */

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "@/components/Logo";

export default function PageReveal() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  if (reduce || done) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[200] flex items-center justify-center bg-base"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      // Kept short so the opaque curtain doesn't delay LCP (perf budget).
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
      onAnimationComplete={() => setDone(true)}
      style={{ pointerEvents: "none" }}
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: [0, 1, 1, 0], y: 0 }}
        transition={{ duration: 0.65, times: [0, 0.35, 0.7, 1] }}
      >
        <Logo className="h-9 w-auto" />
      </motion.span>
    </motion.div>
  );
}
