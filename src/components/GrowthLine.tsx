"use client";

/**
 * GrowthLine — the signature motif: an ascending, connected-node "growth line"
 * that embodies the Symbiotes idea (symbiosis → amplify → growth). Three uses:
 *
 *  - <GrowthDivider/>  : horizontal section divider; the line draws itself as it
 *                        scrolls into view (stroke via Framer `pathLength`).
 *  - <GrowthSpine/>    : vertical spine; draw fraction is driven externally by a
 *                        `progress` MotionValue (used by ProcessSteps/CaseStudies).
 *  - <GrowthBackdrop/> : faint, slowly-drifting ascending lines as a living bg.
 *
 * All decorative (aria-hidden) and reduced-motion aware.
 */

import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { useRef } from "react";

const ACCENT = "var(--accent)";

/* ---------------------------------------------------------------------------
 * THE GROWTH LINE — the page's core concept.
 *
 * One continuous line that runs the whole page as a fixed spine and DRAWS IN
 * with total scroll progress (pathLength). It branches near key depths, and a
 * "growth head" node rides the drawn tip. The metaphor: symbiosis + amplifying
 * growth, made literal. Subtle by design — type does the heavy lifting.
 *
 * Geometry: a gentle vertical meander sampled into a path in a 100×1000 viewBox.
 * The node is positioned with translate (vw/vh) using the SAME math, so it sits
 * exactly on the line while staying GPU-composited (60fps). On mobile it
 * degrades to a clean straight spine pinned to the left edge.
 * ------------------------------------------------------------------------- */
const SPINE_SAMPLES = 48;
const spineX = (t: number) => 50 + 16 * Math.sin(t * Math.PI * 4); // 34–66 (viewBox units)
const SPINE_PATH = Array.from({ length: SPINE_SAMPLES + 1 }, (_, i) => {
  const t = i / SPINE_SAMPLES;
  return `${i === 0 ? "M" : "L"}${spineX(t).toFixed(2)},${(t * 1000).toFixed(1)}`;
}).join(" ");

// Short branches that draw in as the line reaches their depth.
const BRANCHES = [
  { d: "M50,250 C 62,250 72,238 84,232", range: [0.18, 0.32] },
  { d: "M59.4,550 C 48,552 38,562 26,568", range: [0.46, 0.6] },
  { d: "M40.6,800 C 52,800 62,790 74,784", range: [0.72, 0.86] },
] as const;

/* ---- Horizontal divider that draws on scroll ---- */
export function GrowthDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.55"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Nodes light up as the line reaches them.
  const o1 = useTransform(scrollYProgress, [0.08, 0.22], [0, 1]);
  const o2 = useTransform(scrollYProgress, [0.34, 0.48], [0, 1]);
  const o3 = useTransform(scrollYProgress, [0.6, 0.74], [0, 1]);
  const o4 = useTransform(scrollYProgress, [0.84, 0.98], [0, 1]);
  const nodes = [
    { cx: 300, cy: 34, o: o1 },
    { cx: 620, cy: 27, o: o2 },
    { cx: 900, cy: 17, o: o3 },
    { cx: 1180, cy: 9, o: o4 },
  ];

  return (
    <div ref={ref} aria-hidden className={`mx-auto w-full max-w-7xl px-6 lg:px-8 ${className}`}>
      <svg viewBox="0 0 1200 56" fill="none" className="h-10 w-full sm:h-14" preserveAspectRatio="none">
        <motion.path
          d="M0 48 C 200 48 260 32 460 32 C 660 32 700 18 900 18 C 1040 18 1120 10 1200 8"
          stroke={ACCENT}
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: reduce ? 1 : pathLength }}
          opacity={0.85}
        />
        {nodes.map((n, i) => (
          <motion.circle key={i} cx={n.cx} cy={n.cy} r="4" fill={ACCENT} style={{ opacity: reduce ? 1 : n.o }} />
        ))}
      </svg>
    </div>
  );
}

/* ---- Vertical spine; draw fraction controlled by parent scroll ---- */
export function GrowthSpine({
  progress,
  className = "",
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 100"
      fill="none"
      preserveAspectRatio="none"
      className={`h-full w-6 ${className}`}
    >
      {/* faint full-height rail */}
      <path d="M12 0 L12 100" stroke="var(--border)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {/* drawn-on-scroll accent line */}
      <motion.path
        d="M12 0 L12 100"
        stroke={ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: reduce ? 1 : progress }}
      />
    </svg>
  );
}

/* ---- The page-spanning growth line (core concept) ---- */
export function GrowthLineSpine() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll(); // whole-page scroll progress

  // Branch draw fractions (explicit calls keep hook order stable).
  const b0 = useTransform(scrollYProgress, [0.18, 0.32], [0, 1]);
  const b1 = useTransform(scrollYProgress, [0.46, 0.6], [0, 1]);
  const b2 = useTransform(scrollYProgress, [0.72, 0.86], [0, 1]);
  const branchDraw = [b0, b1, b2];

  // Traveling "growth head" node — translate in vw/vh (composited), same math
  // as the line so it rides exactly on the drawn tip.
  const nodeX = useTransform(scrollYProgress, (p) => `${spineX(p)}vw`);
  const nodeY = useTransform(scrollYProgress, (p) => `${p * 100}vh`);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {/* Desktop: meandering spine that draws with scroll */}
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
        <path d={SPINE_PATH} fill="none" stroke="var(--border)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity="0.5" />
        <motion.path
          d={SPINE_PATH}
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.45"
          style={{ pathLength: reduce ? 1 : scrollYProgress }}
        />
        {BRANCHES.map((b, i) => (
          <motion.path
            key={i}
            d={b.d}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.25"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity="0.4"
            style={{ pathLength: reduce ? 1 : branchDraw[i] }}
          />
        ))}
      </svg>

      {/* Desktop: traveling growth-head node */}
      {!reduce && (
        <motion.div className="absolute left-0 top-0 hidden lg:block" style={{ x: nodeX, y: nodeY }}>
          <span className="block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_2px_var(--accent)]" />
        </motion.div>
      )}

      {/* Mobile: clean straight spine pinned to the left edge */}
      <svg viewBox="0 0 10 1000" preserveAspectRatio="none" className="absolute left-5 top-0 h-full w-3 lg:hidden">
        <path d="M5 0 L5 1000" fill="none" stroke="var(--border)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity="0.5" />
        <motion.path
          d="M5 0 L5 1000"
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
          style={{ pathLength: reduce ? 1 : scrollYProgress }}
        />
      </svg>
    </div>
  );
}

/* ---- Faint, slowly drifting living background ---- */
export function GrowthBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 800"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
    >
      <g stroke={ACCENT} strokeWidth="1.2" opacity="0.05" strokeDasharray="6 14" className="growth-drift">
        <path d="M-100 720 C 200 720 300 540 600 520 C 900 500 1000 300 1300 240" />
        <path d="M-100 800 C 250 800 360 640 680 600 C 980 560 1080 380 1300 320" />
        <path d="M-100 640 C 180 640 280 460 560 440 C 880 416 980 220 1300 160" />
      </g>
    </svg>
  );
}
