"use client";

/**
 * WhyUs — "Why do 98% of our clients stay with us?".
 *
 * Scene: a kinetic-type MARQUEE of the value props that reacts to scroll
 * velocity — scrolling faster speeds the rows and skews the type; idle, they
 * drift. Two rows run opposite directions. Below, a compact readout keeps every
 * real description present + readable (and accessible).
 *
 * Reduced-motion → no marquee; a clean static wrap of the props instead.
 * Tweak: edit REASONS; `BASE_V` sets the idle drift speed.
 */

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

type Reason = { title: string; body: string };

const REASONS: Reason[] = [
  { title: "Tailored Strategies, Not Templates", body: "Every solution is custom-built for your goals." },
  { title: "Proven ROI", body: "Over $50M+ revenue generated for our clients." },
  { title: "Speed That Matches Your Ambition", body: "Rapid execution to keep you ahead of competition." },
  { title: "Transparent Collaboration", body: "We're with you every step—clear, honest, focused on results." },
  { title: "98% Retention Rate", body: "Our clients stay because we make their success our priority." },
  { title: "Future-Ready Solutions", body: "AI, automation, and innovation built into every strategy." },
  { title: "Always Adapting", body: "Your business evolves, and so do our strategies." },
  { title: "Beyond the Contract", body: "Our support doesn't end when the campaign does." },
];

const BASE_V = 1.4; // % of the (4×) row per second at idle

// Wrap a value into [min, max) — for the seamless loop.
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function MarqueeRow({ items, direction }: { items: string[]; direction: 1 | -1 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { damping: 50, stiffness: 400 });
  const vFactor = useTransform(smoothVel, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(smoothVel, [-2000, 2000], [-5, 5], { clamp: true });
  // 4 copies → one copy is 25% of the row; wrap within a 25% window for a seam-free loop.
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = direction * BASE_V * (delta / 1000);
    moveBy += direction * moveBy * Math.abs(vFactor.get()); // scroll velocity amplifies speed
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <motion.div style={{ skewX }} className="flex">
      <motion.div style={{ x }} className="flex shrink-0 whitespace-nowrap">
        {[0, 1, 2, 3].map((copy) =>
          items.map((t, i) => (
            <span
              key={`${copy}-${i}`}
              className="mx-6 inline-flex items-center gap-6 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-6xl"
            >
              {t}
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
            </span>
          )),
        )}
      </motion.div>
    </motion.div>
  );
}

export default function WhyUs() {
  const reduce = useReducedMotion();
  const titles = REASONS.map((r) => r.title);

  return (
    <section aria-labelledby="whyus-heading" className="relative overflow-hidden py-28 sm:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Why Symbiotes</p>
        <h2
          id="whyus-heading"
          className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl text-balance"
        >
          Why do 98% of our clients stay with us?
        </h2>
      </div>

      {/* Kinetic marquee (or static wrap for reduced motion) */}
      <div className="mt-16 flex flex-col gap-4" aria-hidden>
        {reduce ? (
          <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-3 px-6 lg:px-8">
            {titles.map((t) => (
              <span key={t} className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                {t}
                <span className="ml-3 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
              </span>
            ))}
          </div>
        ) : (
          <>
            <MarqueeRow items={titles.slice(0, 4)} direction={-1} />
            <MarqueeRow items={titles.slice(4)} direction={1} />
          </>
        )}
      </div>

      {/* Readable readout — keeps every real description present + accessible */}
      <dl className="mx-auto mt-20 grid max-w-6xl gap-x-12 gap-y-8 px-6 sm:grid-cols-2 lg:px-8">
        {REASONS.map((r) => (
          <div key={r.title} className="border-t border-border pt-4">
            <dt className="font-display text-base font-semibold text-foreground">{r.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{r.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
