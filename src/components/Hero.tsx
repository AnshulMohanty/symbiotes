"use client";

/**
 * Hero — the opening scene.
 *  - Background: ONE WebGL shader (drifting lime fields on black), dynamically
 *    imported (ssr:false) so it never blocks first paint. Reduced-motion users
 *    get a static CSS gradient instead — no WebGL loaded at all.
 *  - Headline: KineticText — words rise out of a mask with a skew.
 *  - Right: the live AI Angle Generator.
 *  - Scroll: the content drifts up + fades as you leave (useScroll/useTransform).
 *
 * Tweak copy/CTAs inline; colors/fonts live in globals.css tokens.
 */

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/MagneticButton";
import AngleGenerator from "@/components/AngleGenerator";
import KineticText from "@/components/KineticText";

// One WebGL context, loaded lazily on the client only.
const ShaderBackground = dynamic(() => import("@/components/ShaderBackground"), { ssr: false });

const HEADLINE = [
  { text: "Your business has " },
  { text: "untapped potential. ", accent: true },
  { text: "We " },
  { text: "amplify ", accent: true },
  { text: "it." },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.09 } } };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section ref={sectionRef} className="relative isolate min-h-screen overflow-hidden">
      {/* Generative background (one WebGL moment) + contrast overlay */}
      <div className="absolute inset-0 -z-10">
        {reduce ? (
          <div className="h-full w-full bg-[radial-gradient(60%_50%_at_30%_20%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_70%)]" />
        ) : (
          <ShaderBackground />
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base/10 via-base/35 to-base" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-28"
        >
          {/* ---------- Left: message ---------- */}
          <div className="max-w-2xl">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Your Holistic MarTech Partners
              </span>
            </motion.div>

            {/* Kinetic headline (words rise + skew in) */}
            <h1 className="mt-6 font-display text-display font-semibold tracking-tight text-foreground">
              <KineticText segments={HEADLINE} />
            </h1>

            <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              Marketing brilliance and technical expertise, working as one — so your growth doesn&apos;t just
              happen, it compounds.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <MagneticButton
                href="#start"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-fg transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
              >
                Start Now
              </MagneticButton>
              <MagneticButton
                href="#work"
                strength={0.25}
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-base/40 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors duration-200 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
              >
                See how we work
              </MagneticButton>
            </motion.div>
          </div>

          {/* ---------- Right: live AI Angle Generator ---------- */}
          <motion.div variants={item} className="relative">
            <AngleGenerator />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
