"use client";

/**
 * AngleGenerator — the live AI feature in the hero.
 *
 * Flow: textarea (+ example chips) → POST /api/angles → 3 marketing angles.
 * The server route uses Gemini with Google Search GROUNDING, so each angle can
 * be backed by real, recent data + a source URL. The API key stays server-side.
 *
 * Each angle shows: name, hook, a mini bar chart of its data points, a badge
 * ("Backed by live research" vs "AI estimate" — never pass guesses as fact), and
 * a "Know more" panel (full rationale + source link). recharts loads lazily
 * (dynamic ssr:false) so it never touches first paint.
 *
 * States preserved: idle · loading (shimmer) · success (stagger) · error (retry).
 */

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useState } from "react";

// recharts only loads once results render — keeps it off the landing bundle.
const MiniChart = dynamic(() => import("@/components/MiniChart"), {
  ssr: false,
  loading: () => <div className="h-24 w-full animate-pulse rounded-md bg-base/50" />,
});

type DataPoint = { label: string; value: number };
type Angle = { angle: string; hook: string; why: string; dataPoints?: DataPoint[]; estimated?: boolean };
type Source = { title: string; uri: string };
type Status = "idle" | "loading" | "success" | "error";

const EXAMPLES = ["Vegan skincare brand", "B2B SaaS for HR teams", "Local coffee roastery", "Online yoga studio"];

function AngleCard({ a, source, grounded, variants }: { a: Angle; source?: Source; grounded: boolean; variants: Variants }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const researched = grounded && !a.estimated;

  return (
    <motion.li
      variants={variants}
      className="group relative rounded-xl border border-border bg-base/50 p-4 pl-5 transition-colors duration-300 hover:border-accent/40"
    >
      {/* growth-node accent (the site's motif) */}
      <span className="absolute left-0 top-4 h-2 w-2 -translate-x-1/2 rounded-full bg-accent ring-4 ring-surface-2" />

      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-sm font-semibold text-accent">{a.angle}</p>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
            researched ? "border-accent/30 bg-accent/10 text-accent" : "border-gold/40 bg-gold/10 text-gold"
          }`}
        >
          {researched ? "Backed by live research" : "AI estimate"}
        </span>
      </div>

      <p className="mt-1 font-display text-base font-medium leading-snug text-foreground">{a.hook}</p>

      {a.dataPoints && a.dataPoints.length > 0 ? (
        <div className="mt-3">
          <MiniChart data={a.dataPoints} />
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded text-xs font-medium text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {open ? "Show less" : "Know more"}
        <span aria-hidden>{open ? "↑" : "→"}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-2 text-xs leading-relaxed text-muted">{a.why}</p>
            {researched && source?.uri ? (
              <a
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block max-w-full truncate text-xs text-accent underline-offset-2 hover:underline"
              >
                Source: {source.title}
              </a>
            ) : (
              <p className="mt-2 text-[11px] leading-relaxed text-muted/70">
                These figures are AI estimates — validate before using them publicly.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function AngleGenerator() {
  const reduce = useReducedMotion();
  const [business, setBusiness] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [angles, setAngles] = useState<Angle[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [grounded, setGrounded] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = business.trim().length >= 3 && status !== "loading";

  async function generate() {
    if (!canSubmit) return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/angles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Couldn't generate angles. Try again.");
        setStatus("error");
        return;
      }
      setAngles(Array.isArray(data.angles) ? data.angles : []);
      setSources(Array.isArray(data.sources) ? data.sources : []);
      setGrounded(Boolean(data.grounded));
      setStatus("success");
    } catch {
      setError("Network hiccup — check your connection and try again.");
      setStatus("error");
    }
  }

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.1 } } };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="rounded-2xl border border-border bg-surface-2/40 p-6 backdrop-blur-md sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">AI Angle Generator</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Gemini + live search
        </span>
      </div>

      <label htmlFor="business" className="mt-4 block text-sm leading-relaxed text-muted">
        Describe your business and get 3 on-strategy angles — backed by real-time research.
      </label>
      <textarea
        id="business"
        value={business}
        onChange={(e) => setBusiness(e.target.value)}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") generate();
        }}
        rows={2}
        maxLength={500}
        placeholder="Describe your business in a line…"
        className="mt-3 w-full resize-none rounded-lg border border-border bg-base/60 px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus-visible:border-accent/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setBusiness(ex)}
            className="cursor-pointer rounded-full border border-border bg-base/40 px-3 py-1 text-xs text-muted transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            {ex}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={generate}
        disabled={!canSubmit}
        aria-busy={status === "loading"}
        className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent-fg/30 border-t-accent-fg" />
            Researching…
          </>
        ) : (
          "Generate Angles"
        )}
      </button>

      <div className="mt-5" aria-live="polite">
        <AnimatePresence mode="wait">
          {status === "loading" && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="relative h-28 overflow-hidden rounded-xl border border-border bg-base/40">
                  <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
                </div>
              ))}
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="flex items-center justify-between gap-4 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3"
            >
              <p className="text-sm text-foreground/90">{error}</p>
              <button
                type="button"
                onClick={generate}
                className="shrink-0 cursor-pointer rounded-md border border-border px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Retry
              </button>
            </motion.div>
          )}

          {status === "success" && angles.length > 0 && (
            <motion.div key="success" variants={container} initial="hidden" animate="show">
              {grounded ? (
                <motion.p variants={item} className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                  ✦ Backed by live Google Search
                </motion.p>
              ) : null}
              <ul className="space-y-3">
                {angles.map((a, i) => (
                  <AngleCard key={`${a.angle}-${i}`} a={a} source={sources[i % Math.max(sources.length, 1)]} grounded={grounded} variants={item} />
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
