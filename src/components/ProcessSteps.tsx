"use client";

/**
 * ProcessSteps — "How We Make It Happen for your brand".
 *
 * Sticky scroll-driven sequence: the left panel pins while you scroll the 6
 * steps on the right. A growth-line spine draws its progress, and the big
 * active step number swaps as each step reaches center. Editorial + numbered,
 * not a card row. Steps + copy are verbatim from symbiotes.in.
 *
 * How it works:
 *  - useScroll over the tall section → scrollYProgress (0→1).
 *  - activeIndex = floor(progress * stepCount); drives the spine + dim/active.
 *  - Sticky is lg-only; on mobile it degrades to a clean numbered list.
 */

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { GrowthSpine } from "@/components/GrowthLine";

const STEPS = [
  { n: "01", title: "Audience Research", body: "Discover how your audience perceives your brand, their preferences, and what truly matters to them." },
  { n: "02", title: "Strategy Development", body: "Translate insights into actionable plans that align with your goals." },
  { n: "03", title: "Creative Concepting", body: "Craft engaging, original ideas tailored to your audience." },
  { n: "04", title: "Execution", body: "Bring ideas to life with precision, passion, and purpose." },
  { n: "05", title: "Data-Driven Refinement", body: "Measure results, analyze feedback, and refine strategies to drive continuous growth." },
  { n: "06", title: "Scaling for Growth", body: "Turn success into sustained growth with strategies that evolve with your business." },
];

export default function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  // Map scroll progress → active step index (re-renders only when it changes).
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  return (
    <section aria-labelledby="process-heading" className="relative bg-surface">
      <div ref={ref} className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        {/* ---- Sticky left panel ---- */}
        <div className="py-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:self-start lg:py-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">The process</p>
          <h2
            id="process-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl text-balance"
          >
            How We Make It Happen for your brand
          </h2>

          <div className="mt-10 flex items-stretch gap-6">
            {/* Spine draws with scroll progress */}
            <div className="h-40 shrink-0">
              <GrowthSpine progress={scrollYProgress} />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-mono text-xs text-muted">
                {STEPS[active].n} <span className="text-muted/50">/ {STEPS[STEPS.length - 1].n}</span>
              </span>
              {/* Big active number swaps with a vertical crossfade */}
              <div className="relative mt-1 h-24 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ y: reduce ? 0 : 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: reduce ? 0 : -28, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-7xl font-bold leading-none text-accent sm:text-8xl"
                  >
                    {STEPS[active].n}
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-foreground">{STEPS[active].title}</p>
            </div>
          </div>
        </div>

        {/* ---- Scrolling steps ---- */}
        <div className="pb-16 lg:py-[14vh]">
          {STEPS.map((step, i) => (
            <div key={step.n} className="flex min-h-[56vh] flex-col justify-center lg:min-h-[70vh]">
              <div
                className={`border-l-2 pl-6 transition-all duration-500 sm:pl-8 ${
                  i === active ? "border-accent opacity-100" : "border-border opacity-35"
                }`}
              >
                <span className="font-mono text-sm text-accent">Step {step.n}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
