import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Stats from "@/components/Stats";
import PainPoints from "@/components/PainPoints";
import WhyUs from "@/components/WhyUs";
import ProcessSteps from "@/components/ProcessSteps";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MagneticButton from "@/components/MagneticButton";
import Logo from "@/components/Logo";

// Home page: slim brand header + the full landing narrative. The single page-
// spanning growth-line (GrowthLineSpine, mounted in layout.tsx) is the visual
// through-line — so sections need no dividers, just generous whitespace.
// Each section is its own component reading shared tokens.
export default function Home() {
  const navLinks = ["Services", "Partners", "MarTech AI", "Contact"];

  // Refined nav link: animated underline grows from the left on hover.
  const navLinkClass =
    "relative transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

  return (
    <>
      {/* ---- Slim header ---- */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-base/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="/" aria-label="Symbiotes — home" className="flex items-center">
            <Logo className="h-7 w-auto" />
          </a>

          <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
            {navLinks.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} className={navLinkClass}>
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <MagneticButton
            href="#start"
            strength={0.3}
            className="inline-flex h-9 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          >
            Join Now
          </MagneticButton>
        </nav>
      </header>

      {/* ---- Page content ---- */}
      <main>
        <Hero />
        <ClientLogos />
        <Stats />
        <PainPoints />
        <WhyUs />
        <ProcessSteps />
        <CaseStudies />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </>
  );
}
