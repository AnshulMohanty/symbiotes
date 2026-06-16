"use client";

/**
 * KineticText — headline that animates word-by-word: each word rises out of a
 * mask with a slight skew, staggered, when it scrolls into view. Accent words
 * are colored. The full string is exposed via aria-label (spans are aria-hidden)
 * so it stays one readable heading. No-op transforms for reduced motion.
 *
 * Usage: <KineticText segments={[{text:"Your business has "},{text:"untapped",accent:true}, ...]} />
 */

import { motion, useReducedMotion, type Variants } from "framer-motion";

type Segment = { text: string; accent?: boolean };

export default function KineticText({
  segments,
  className,
}: {
  segments: Segment[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const fullText = segments.map((s) => s.text).join("");
  // Flatten to words, preserving each word's accent flag.
  const words = segments.flatMap((s) =>
    s.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, accent: s.accent })),
  );

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.045, delayChildren: 0.1 } },
  };
  const word: Variants = {
    hidden: { y: reduce ? 0 : "115%", skewY: reduce ? 0 : 7, opacity: 0 },
    show: { y: 0, skewY: 0, opacity: 1, transition: { duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <span className={className} aria-label={fullText}>
      <motion.span aria-hidden variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
        {words.map((it, i) => (
          // overflow-hidden wrapper masks the word until it rises in.
          <span key={i} className="inline-flex overflow-hidden align-bottom">
            <motion.span variants={word} className={`inline-block ${it.accent ? "text-accent" : ""}`}>
              {it.w}
              {" "}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}
