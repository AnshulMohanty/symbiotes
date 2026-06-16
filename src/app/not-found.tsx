import Link from "next/link";

/**
 * 404 — on-brand not-found page. Renders inside the root layout, so it inherits
 * the brand canvas, fonts, and living backdrop automatically.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Error 404</p>
      <h1 className="mt-4 font-display text-mega font-bold leading-none tracking-tight text-accent">404</h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted text-pretty">
        This page wandered off the growth curve. Let&apos;s get you back on track.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-fg transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
      >
        Back to home
      </Link>
    </main>
  );
}
