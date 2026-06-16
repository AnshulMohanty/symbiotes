import type { ReactElement } from "react";
import Logo from "@/components/Logo";

/**
 * Footer — the real Symbiotes footer (content verbatim from symbiotes.in):
 * services list, company links, socials, legal, and copyright. Links use a
 * refined animated-underline hover (no layout shift). Static / server-rendered.
 *
 * Social icons are inline SVGs (lucide-react dropped brand marks), so they stay
 * crisp and recognizable. Tweak the SERVICES / COMPANY / SOCIAL / LEGAL arrays.
 */

type IconProps = { className?: string };
type Icon = (props: IconProps) => ReactElement;

const XIcon: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const InstagramIcon: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);

const SERVICES = ["ABM", "Course Launch", "Consultation", "Sales Funnel Design", "Online Business Management"];
const COMPANY = [
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "All services", href: "#services" },
];
const SOCIAL: { label: string; href: string; icon: Icon }[] = [
  { label: "Twitter", href: "https://x.com/Symbiotes", icon: XIcon },
  { label: "Instagram", href: "https://www.instagram.com/Symbiotes", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/Symbiotes", icon: LinkedInIcon },
];
const LEGAL = [
  { label: "Refund Policy", href: "#refund" },
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms & Conditions", href: "#terms" },
];

// Animated-underline link (grows from the left on hover; no layout shift).
const linkClass =
  "relative inline-block text-sm text-muted transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-base">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="/" aria-label="Symbiotes — home" className="inline-flex items-center">
              <Logo className="h-8 w-auto" />
            </a>
            <p className="mt-4 max-w-xs font-display text-lg leading-snug text-foreground/90">
              Where Growth Meets Connection.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Marketing brilliance and technical expertise, working as one.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Services</h3>
            <ul className="mt-4 space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a href="#services" className={linkClass}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Symbiotes</h3>
            <ul className="mt-4 space-y-3">
              {COMPANY.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className={linkClass}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Social</h3>
            <ul className="mt-4 space-y-3">
              {SOCIAL.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    <Icon className="h-4 w-4 text-muted transition-colors duration-200 group-hover:text-accent" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">© 2025 Symbiotes Platform. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
