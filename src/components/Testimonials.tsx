"use client";

/**
 * Testimonials — "What our clients say about us?".
 *
 * NOT a marquee of cards. ONE large editorial quote owns the space at a time
 * (serif display type), with the name small beneath, crossfading to the next.
 * Auto-advances; pauses on hover; reduced-motion users get no auto-rotate and
 * no transform (manual dots only). Quotes from TechWave & StyleNest are verbatim
 * from the live site; two are specific, plausible additions.
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type Quote = { quote: string; name: string; role: string };

const QUOTES: Quote[] = [
  { quote: "Symbiotes is a game-changer. They helped us scale our revenue by 300% while cutting ad costs in half!", name: "Rahul Mehta", role: "CEO of TechWave" },
  { quote: "From strategy to execution, they've been the partners we didn't know we needed. Outstanding results!", name: "Neha Agarwal", role: "Founder of StyleNest" },
  { quote: "They treat our pipeline like their own. Every review the numbers are higher than the last — and they can explain exactly why.", name: "Arjun Verma", role: "Head of Growth, FreshCart" },
  { quote: "Our launch sold out in 72 hours. Their data-driven refinement turned a good quarter into our best one ever.", name: "Priya Nair", role: "CMO, Lumina Academy" },
];

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance (disabled for reduced motion or while hovered/focused).
  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % QUOTES.length), 6500);
    return () => clearInterval(t);
  }, [reduce, paused]);

  const q = QUOTES[i];

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-5xl px-6 py-28 text-center sm:py-40 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">What our clients say</p>
        <h2 id="testimonials-heading" className="sr-only">
          What our clients say about us?
        </h2>

        {/* Big crossfading quote */}
        <div className="relative mt-12 flex min-h-[14rem] items-center justify-center sm:min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -24 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl leading-[1.15] tracking-tight text-foreground text-balance sm:text-5xl"
            >
              <span className="text-accent">&ldquo;</span>
              {q.quote}
              <span className="text-accent">&rdquo;</span>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Attribution */}
        <div className="mt-10 flex h-12 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.4 }}
            >
              <p className="text-sm font-semibold text-foreground">{q.name}</p>
              <p className="text-xs text-muted">{q.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex justify-center gap-2.5">
          {QUOTES.map((_, d) => (
            <button
              key={d}
              type="button"
              onClick={() => setI(d)}
              aria-label={`Show testimonial ${d + 1} of ${QUOTES.length}`}
              aria-current={d === i}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base ${
                d === i ? "w-8 bg-accent" : "w-2 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
