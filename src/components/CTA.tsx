"use client";

/**
 * CTA — the closing call to action: "Your Brand's Next Chapter Starts Here".
 *
 * The growth-line motif pays off here: several ascending lines converge to a
 * single glowing node above the headline (the symbiosis/amplify metaphor,
 * resolved). The lines draw + the node ignites as the section scrolls in.
 * Primary button is magnetic. Reduced-motion → lines shown fully drawn.
 *
 * Tweak: copy/button label inline; convergence point is (600,150) in the SVG.
 */

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/MagneticButton";

const LINES = [
  "M120 560 C 300 460 480 300 600 150",
  "M360 580 C 460 440 560 280 600 150",
  "M600 600 L 600 150",
  "M840 580 C 740 440 640 280 600 150",
  "M1080 560 C 900 460 720 300 600 150",
];

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1]);
  const nodeGlow = useTransform(scrollYProgress, [0.7, 1], [0, 0.15]);

  return (
    <section ref={ref} aria-labelledby="cta-heading" className="relative isolate overflow-hidden">
      {/* Shader echo — a faint CSS reprise of the hero's generative field (keeps
          the one-WebGL-context budget; grain comes from the global overlay). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="animate-mesh-a absolute left-1/2 top-1/4 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />
        <div className="animate-mesh-b absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-[130px]" />
      </div>

      {/* Converging growth-lines */}
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60"
      >
        {LINES.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="var(--accent)"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity={0.5}
            style={{ pathLength: reduce ? 1 : draw }}
          />
        ))}
        {/* Convergence node + glow */}
        <motion.circle cx="600" cy="150" r="22" fill="var(--accent)" style={{ opacity: reduce ? 0.15 : nodeGlow }} />
        <motion.circle cx="600" cy="150" r="6" fill="var(--accent)" style={{ opacity: reduce ? 1 : nodeOpacity }} />
      </svg>

      <div className="mx-auto max-w-3xl px-6 py-28 text-center sm:py-36 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Let&apos;s begin</p>
        <h2
          id="cta-heading"
          className="mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl text-balance"
        >
          Your Brand&apos;s Next Chapter Starts Here
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
          One conversation is all it takes to see where your untapped potential really is — and how fast we can
          amplify it.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton
            href="#start"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-fg transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          >
            Let&apos;s Build Your Tomorrow
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
