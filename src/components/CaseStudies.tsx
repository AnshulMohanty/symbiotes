import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";

/**
 * CaseStudies — "Real Stories, Real Results".
 *
 * NOT a card deck. Full-bleed alternating rows: a branded "result" panel on one
 * side, the problem → approach story on the other, sides swapping each row. The
 * panel carries oversized count-up metrics + a faint ascending growth curve
 * (the page concept), standing in for stock photography (which we removed).
 *
 * Figures are illustrative outcomes; TechWave's (+300% / −50%) mirror its
 * on-site testimonial. Tweak: edit CASES.
 */

type Metric = { value: number; prefix?: string; suffix: string; decimals?: number; label: string };
type Case = { tag: string; brand: string; problem: string; action: string; metrics: Metric[] };

const CASES: Case[] = [
  {
    tag: "B2B SaaS",
    brand: "TechWave",
    problem: "Growth had plateaued while customer-acquisition costs climbed every quarter.",
    action: "We rebuilt the funnel around intent data — pairing full-funnel performance marketing with account-based campaigns aimed at high-fit accounts.",
    metrics: [
      { value: 300, prefix: "+", suffix: "%", label: "revenue growth" },
      { value: 50, prefix: "−", suffix: "%", label: "ad cost" },
    ],
  },
  {
    tag: "D2C Fashion",
    brand: "StyleNest",
    problem: "Strong first-time sales, but weak repeat purchase and thin brand recall.",
    action: "Creative concepting plus lifecycle automation turned one-time buyers into a returning community that markets itself.",
    metrics: [
      { value: 68, prefix: "+", suffix: "%", label: "repeat revenue" },
      { value: 2.4, suffix: "×", decimals: 1, label: "blended ROAS" },
    ],
  },
  {
    tag: "EdTech · Course Launch",
    brand: "Lumina Academy",
    problem: "A large, engaged audience that simply wasn't converting into enrolments.",
    action: "A data-driven launch funnel with ABM for high-ticket cohorts, refined release over release until it compounded.",
    metrics: [
      { value: 5, suffix: "×", label: "launch revenue" },
      { value: 12, suffix: "K+", label: "qualified leads" },
    ],
  },
];

// Generative "thumbnail": two slowly-drifting blurred blobs (lime + gold).
// Combined with the global film grain, this stands in for stock photography.
function GenerativeMesh() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-mesh-a absolute left-[8%] top-[6%] h-2/3 w-2/3 rounded-full bg-accent/20 blur-3xl" />
      <div className="animate-mesh-b absolute bottom-[4%] right-[4%] h-2/3 w-2/3 rounded-full bg-gold/15 blur-3xl" />
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section aria-labelledby="cases-heading">
      <div className="mx-auto max-w-6xl px-6 pt-28 sm:pt-40 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Real results</p>
          <h2
            id="cases-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl text-balance"
          >
            Real Stories, Real Results
          </h2>
        </Reveal>
      </div>

      {/* Full-bleed alternating rows */}
      <div className="mt-20 border-t border-border">
        {CASES.map((c, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal key={c.brand}>
              <article className="grid items-stretch border-b border-border lg:grid-cols-2">
                {/* Result panel */}
                <div className={`relative flex min-h-[18rem] flex-col justify-center gap-8 overflow-hidden bg-surface px-6 py-16 sm:px-12 lg:px-16 lg:py-28 ${flip ? "lg:order-2" : ""}`}>
                  <GenerativeMesh />
                  <Parallax speed={36} className="relative">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{c.tag}</p>
                    <div className="mt-6 flex flex-wrap gap-x-12 gap-y-8">
                      {c.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-5xl font-bold tracking-tight text-accent sm:text-7xl">
                            <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} />
                          </div>
                          <p className="mt-2 text-sm text-muted">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </Parallax>
                </div>

                {/* Story */}
                <div className={`flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-28 ${flip ? "lg:order-1" : ""}`}>
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{c.brand}</h3>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">{c.problem}</p>
                  <p className="mt-6 max-w-md border-l-2 border-accent pl-5 text-base leading-relaxed text-foreground/80">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent">Approach — </span>
                    {c.action}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
