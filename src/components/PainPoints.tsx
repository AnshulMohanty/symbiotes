"use client";

/**
 * PainPoints — "Why does success feel just out of reach?".
 *
 * Editorial scene with real motion: each problem rides a giant ghost numeral
 * that parallaxes on scroll, a kinetic title that rises out of a mask, an
 * accent connector line that draws in, and a node on the central growth-line.
 * Items alternate sides with varied type scale + width. No two look the same.
 *
 * Reduced-motion: parallax/skew disabled, content intact.
 */

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import KineticText from "@/components/KineticText";

type Point = { index: string; title: string; body: string };

const POINTS: Point[] = [
  { index: "01", title: "You're Invisible", body: "Your audience can't find you, let alone remember you." },
  { index: "02", title: "You're Spending Without Returns", body: "Every dollar feels wasted without seeing actual growth." },
  { index: "03", title: "Your Efforts Don't Scale", body: "Manual processes and outdated strategies keep you stuck." },
  { index: "04", title: "Your Audience Isn't Listening", body: "Content isn't connecting, and your message falls flat." },
  { index: "05", title: "Competitors Are Winning the Battle", body: "They've outpaced you in visibility, innovation, and results." },
];

const SIZES = ["text-3xl sm:text-5xl", "text-2xl sm:text-4xl", "text-4xl sm:text-6xl", "text-2xl sm:text-4xl", "text-3xl sm:text-5xl"];
const WIDTHS = ["max-w-xl", "max-w-sm", "max-w-2xl", "max-w-md", "max-w-lg"];

function PainItem({ p, i }: { p: Point; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const right = i % 2 === 1;

  // Ghost numeral drifts opposite to scroll (parallax depth).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ghostY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["35%", "-35%"]);

  return (
    <li ref={ref} className="relative">
      {/* Node on the central growth-line (lg) */}
      <span className="absolute left-1/2 top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-accent ring-4 ring-base lg:block" />

      {/* Giant ghost numeral (parallax) */}
      <motion.span
        aria-hidden
        style={{ y: ghostY }}
        className={`pointer-events-none absolute -top-8 select-none font-display text-[6rem] font-bold leading-none text-foreground/[0.05] sm:text-[11rem] ${
          right ? "right-0 lg:right-[6%]" : "left-0 lg:left-[6%]"
        }`}
      >
        {p.index}
      </motion.span>

      {/* Content */}
      <div className={`relative ${WIDTHS[i]} ${right ? "lg:ml-auto lg:text-right" : ""}`}>
        <span className="font-mono text-sm text-accent">{p.index}</span>
        <h3 className={`mt-3 font-display font-semibold leading-[1.05] tracking-tight text-foreground ${SIZES[i]}`}>
          <KineticText segments={[{ text: p.title }]} />
        </h3>
        {/* Accent connector draws in on enter */}
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={`mt-5 block h-px w-24 bg-accent ${right ? "ml-auto origin-right" : "origin-left"}`}
        />
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{p.body}</p>
      </div>
    </li>
  );
}

export default function PainPoints() {
  return (
    <section aria-labelledby="pain-heading" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:py-40 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">The problem</p>
          <h2
            id="pain-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl text-balance"
          >
            <KineticText segments={[{ text: "Why does success feel " }, { text: "just out of reach?", accent: true }]} />
          </h2>
        </div>

        <ol className="mt-28 space-y-28 sm:space-y-40">
          {POINTS.map((p, i) => (
            <PainItem key={p.title} p={p} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
