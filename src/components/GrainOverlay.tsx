/**
 * GrainOverlay — a static film-grain layer over the whole page.
 *
 * One SVG fractal-noise tile at very low opacity with a soft-light blend. Static
 * (no animation) so it costs nothing after first paint — the "premium, not AI"
 * texture tell. pointer-events-none; sits above content but below the cursor.
 */
export default function GrainOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] opacity-[0.05] mix-blend-soft-light">
      <svg className="h-full w-full">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}
