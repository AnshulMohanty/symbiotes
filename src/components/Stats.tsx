"use client";

/**
 * Stats — "Numbers That Speak for Themselves".
 *
 * NOT a box grid. A scroll-choreographed sequence: the section is tall and its
 * inner stage is pinned (sticky), so ONE giant number owns the viewport at a
 * time. Scroll progress picks the active stat; it counts up on enter and
 * crossfades to the next. One focal point per screen — type does the work.
 *
 * Mobile degrades to a clean vertical list (no pin), each number counting up
 * as it scrolls in.
 *
 * Tweak: edit STATS; pacing = the `* 62` (vh of scroll per stat) below.
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import CountUp from "@/components/CountUp";

type Stat = { value: number; prefix?: string; suffix: string; decimals?: number; label: string };

const STATS: Stat[] = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 700, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Industries Impacted" },
  { value: 5, suffix: "x", label: "Average ROI for Clients" },
  { value: 10, prefix: "$", suffix: "M+", label: "in Ad Spend Managed" },
  { value: 5, suffix: "M+", label: "Views Generated" },
  { value: 100, suffix: "+", label: "Experts in Our Network" },
  { value: 300, suffix: "+", label: "Campaigns Launched" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  // Scroll progress → active stat index (re-renders only on change).
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STATS.length - 1, Math.max(0, Math.floor(v * STATS.length))));
  });

  const stat = STATS[active];

  return (
    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Numbers That Speak for Themselves
      </h2>

      {/* ---- Desktop: pinned scroll sequence ---- */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${STATS.length * 62}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Numbers that speak for themselves</p>

          <div className="mt-8 flex min-h-[16rem] items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: reduce ? 0 : 48 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -48 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="font-display text-giant font-bold tracking-tight text-accent">
                  <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <p className="mt-2 text-lg tracking-tight text-muted sm:text-xl">{stat.label}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress: which node the growth line is passing */}
          <div className="mt-12 flex items-center gap-2">
            {STATS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-accent" : "w-1.5 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ---- Mobile: clean vertical flow ---- */}
      <div className="px-6 py-24 lg:hidden">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">By the numbers</p>
        <ul className="mt-10 space-y-12">
          {STATS.map((s) => (
            <li key={s.label} className="border-t border-border pt-5">
              <div className="font-display text-6xl font-bold tracking-tight text-accent">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
