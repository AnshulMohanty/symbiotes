/* eslint-disable @next/next/no-img-element */
import logo from "@/assets/symbiotes-logo.svg";

/**
 * Logo — the real Symbiotes wordmark (downloaded from symbiotes.in, white).
 * Plain <img> (static import gives intrinsic dimensions → no layout shift);
 * size it with `className` height + w-auto. Used in the nav, footer, and reveal.
 */
export default function Logo({ className }: { className?: string }) {
  return <img src={logo.src} alt="Symbiotes" width={logo.width} height={logo.height} className={className} />;
}
