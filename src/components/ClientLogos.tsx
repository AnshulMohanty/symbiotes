import Image, { type StaticImageData } from "next/image";
import Reveal from "@/components/Reveal";
import growthSchool from "@/assets/logos/growth-school.svg";
import krupalini from "@/assets/logos/krupalini.webp";
import ericafit from "@/assets/logos/ericafit.png";
import chefpreneur from "@/assets/logos/chefpreneur.png";

/**
 * ClientLogos — "Clients we worked with".
 *
 * Infinite horizontal marquee of the real client logos. The track renders the
 * list TWICE and animates translateX(0 → -50%), so the loop is seamless. The
 * whole strip pauses on hover; each logo is grayscale and regains color on hover.
 *
 * Logos are statically imported, so next/image knows their intrinsic dimensions
 * (optimized, no layout shift, no distortion). `h-9 w-auto` keeps each logo's
 * true aspect ratio.
 *
 * Tweak: add/remove clients in CLIENTS; speed = the `32s` in animate-marquee.
 */

const CLIENTS: { name: string; src: StaticImageData }[] = [
  { name: "Growth School", src: growthSchool },
  { name: "Krupalini", src: krupalini },
  { name: "Erica Fit", src: ericafit },
  { name: "Chefpreneur", src: chefpreneur },
];

export default function ClientLogos() {
  const loop = [...CLIENTS, ...CLIENTS]; // duplicate for the seamless -50% wrap

  return (
    <section aria-labelledby="clients-heading" className="border-y border-border/60 py-16 sm:py-20">
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">Clients we worked with</p>
        <h2 id="clients-heading" className="sr-only">
          Clients we worked with
        </h2>
      </Reveal>

      <div className="group relative mt-10 overflow-hidden">
        {/* Edge fades blend the strip into the page background. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent" />

        <ul className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
          {loop.map((client, i) => (
            <li key={`${client.name}-${i}`} className="shrink-0">
              <Image
                src={client.src}
                alt={`${client.name} logo`}
                aria-hidden={i >= CLIENTS.length} // hide the duplicate set from AT
                className="h-9 w-auto object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
