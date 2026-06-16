"use client";

/**
 * CustomCursor — a blend-mode dot that trails the pointer and grows over
 * interactive elements. mix-blend-difference inverts it against whatever's
 * behind, so it reads on both black and lime.
 *
 * Safety: only activates on fine-pointer (mouse) devices that don't prefer
 * reduced motion, and only hides the native cursor (via body.no-cursor) once
 * mounted — so touch users and JS-off users always keep a normal cursor.
 */

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false); // hovering something interactive
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return; // touch / reduced-motion → native cursor

    setEnabled(true);
    document.body.classList.add("no-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      setActive(Boolean(el?.closest("a, button, [role=button], input, textarea, [data-cursor]")));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      document.body.classList.remove("no-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
    >
      <span
        className={`block -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height] duration-200 ease-out ${
          active ? "h-10 w-10" : "h-3 w-3"
        }`}
      />
    </motion.div>
  );
}
