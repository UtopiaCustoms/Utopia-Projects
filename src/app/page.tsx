import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ServicesShowcase } from "@/components/home/services-showcase";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroArtwork } from "@/components/motion/hero-artwork";
import {
  HeroItem,
  HeroMaskLine,
  HeroSequence,
  MotionItem,
  Reveal,
  StaggerGroup,
} from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { primaryNavigation, siteConfig } from "@/config/site";
import { revealVariants } from "@/design-system/motion";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Custom Apparel & Design Studio",
  description:
    "Johannesburg custom apparel, print-ready design and business branding for brands, businesses and individuals.",
};

const proofPoints = [
  ["End-to-end", "Design, print and apparel under one roof"],
  ["Print-ready", "Files prepared correctly the first time"],
  ["Considered", "Materials and finishing chosen with care"],
  ["Johannesburg", "Working with brands across South Africa"],
] as const;

const projects = [
  {
    title: "Warwick AutoParts logo",
    category: "Logo & Identity",
    image: "/work/kings-queens.webp",
  },
  {
    title: "RobEmms vehicle vinyl",
    category: "Vehicle Branding",
    image: "/work/vehicle-vinyl.webp",
  },
  {
    title: "Branded apparel drop",
    category: "Custom Apparel",
    image: "/work/custom-drop.webp",
  },
  {
    title: "Cartoon Network door vinyls",
    category: "Signage & Vinyl",
    image: "/work/door-vinyl.webp",
  },
  {
    title: "Superman character mug",
    category: "Merch & Print",
    image: "/work/mug-superman.webp",
  },
  {
    title: "Custom printed socks",
    category: "Apparel",
    image: "/work/custom-socks.webp",
  },
  {
    title: "In-store branded fit-out",
    category: "Retail Branding",
    image: "/work/cn-store.webp",
  },
  {
    title: "Cuddlyza brand logo",
    category: "Logo & Identity",
    image: "/work/vintage.webp",
  },
  {
    title: "Glow-print statement tee",
    category: "Custom Apparel",
    image: "/work/glow.webp",
  },
  {
    title: "Merch & collectibles",
    category: "Merch",
    image: "/work/collectibles.webp",
  },
] as const;

const benefits = [
  {
    number: "01",
    title: "One consistent standard",
    description:
      "Your apparel, print and visual identity feel like one brand — not separate jobs from separate suppliers.",
  },
  {
    number: "02",
    title: "Less supplier management",
    description:
      "One reliable point of contact keeps communication simple and your projects moving forward.",
  },
  {
    number: "03",
    title: "Better long-term decisions",
    description:
      "A partner who understands your brand protects consistency as your business grows and your needs change.",
  },
] as const;

const process = [
  ["Discover", "Understand the brief"],
  ["Design", "Shape the direction"],
  ["Produce", "Make it, properly"],
  ["Deliver", "Ready to impress"],
] as const;

export default function Home() {
  return (
    <div className="overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="type-button fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-accent px-4 py-3 text-accent-foreground shadow-medium transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        {/* ------------------------------------------------------------- */}
        {/* Cinematic hero                                                */}
        {/* ------------------------------------------------------------- */}
        <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-inverse text-inverse-foreground">
          <HeroArtwork />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse via-inverse/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-inverse/90 via-inverse/30 to-transparent"
          />

          <HeroSequence className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-28 lg:pb-32">
            <HeroItem>
              <p className="type-caption inline-flex items-center gap-3 text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Johannesburg Design &amp; Branding Studio
              </p>
            </HeroItem>

            <h1 className="type-display-large mt-8">
              <HeroMaskLine>Custom looks.</HeroMaskLine>
              <HeroMaskLine className="italic text-accent">Lasting impressions.</HeroMaskLine>
            </h1>

            <HeroItem>
              <p className="type-body-large mt-8 max-w-xl text-inverse-foreground/75">
                We turn clear ideas into polished, production-ready branding — apparel, print and
                artwork made to a single, considered standard.
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#quote"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "bg-accent text-accent-foreground shadow-medium hover:bg-accent/90 hover:shadow-high",
                  )}
                >
                  Start Your Quote
                  <ArrowIcon />
                </Link>
                <Link
                  href="#work"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-inverse-foreground/25 bg-transparent text-inverse-foreground hover:border-inverse-foreground/60 hover:bg-inverse-foreground/10",
                  )}
                >
                  View Selected Work
                </Link>
              </div>
            </HeroItem>
          </HeroSequence>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl justify-center px-6 md:justify-start md:px-10"
          >
            <span className="type-caption flex items-center gap-3 text-inverse-foreground/45">
              <span className="h-10 w-px bg-inverse-foreground/25" />
              Scroll
            </span>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Quiet proof strip                                             */}
        {/* ------------------------------------------------------------- */}
        <section aria-labelledby="proof-heading" className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
            <h2 id="proof-heading" className="sr-only">
              What working with us means
            </h2>
            <StaggerGroup className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {proofPoints.map(([label, description]) => (
                <MotionItem key={label} variants={revealVariants}>
                  <p className="font-display text-2xl font-medium tracking-[-0.01em]">{label}</p>
                  <p className="type-small mt-2 text-muted">{description}</p>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Services — editorial modules                                  */}
        {/* ------------------------------------------------------------- */}
        <section id="services" className="scroll-mt-24 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <p className="type-caption mb-5 text-accent">What we do</p>
              <h2 className="type-h1 max-w-2xl">Four ways we make your brand look sharp.</h2>
            </Reveal>
            <ServicesShowcase />
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Featured work — image-led                                     */}
        {/* ------------------------------------------------------------- */}
        <section
          id="work"
          className="scroll-mt-24 overflow-hidden bg-inverse py-24 text-inverse-foreground md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="type-caption mb-5 text-accent">Selected work</p>
                <h2 className="type-h1 max-w-3xl">A look at the details.</h2>
              </div>
              <p className="type-small text-inverse-foreground/40">Hover to pause</p>
            </Reveal>
          </div>

          {/* Full-bleed portfolio marquee (scrollable when motion is reduced) */}
          <div className="group relative mt-14 overflow-hidden motion-reduce:overflow-x-auto md:mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-inverse to-transparent md:w-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-inverse to-transparent md:w-32"
            />
            <ul className="flex w-max gap-6 pl-6 md:pl-10 motion-safe:[animation:atlas-marquee_50s_linear_infinite] motion-safe:group-hover:[animation-play-state:paused]">
              {[...projects, ...projects].map((project, index) => (
                <li
                  key={`${project.title}-${index}`}
                  className="group/card relative aspect-[3/4] w-[68vw] shrink-0 overflow-hidden rounded-lg bg-secondary sm:w-[40vw] lg:w-[26vw]"
                >
                  <Image
                    src={project.image}
                    alt={index < projects.length ? project.title : ""}
                    fill
                    sizes="(max-width: 639px) 68vw, (max-width: 1023px) 40vw, 26vw"
                    className="object-cover transition duration-[var(--atlas-duration-cinematic)] ease-[var(--atlas-ease-premium)] motion-safe:group-hover/card:scale-[1.05] motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-inverse/85 via-inverse/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-6 bg-accent" aria-hidden="true" />
                      <p className="type-caption text-accent">{project.category}</p>
                    </div>
                    <p className="type-h4 mt-2 text-inverse-foreground">{project.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Why — narrative                                               */}
        {/* ------------------------------------------------------------- */}
        <section className="bg-background py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <Reveal>
              <p className="type-caption mb-6 text-accent">Why Utopia</p>
              <h2 className="type-h1 max-w-xl">
                Your brand works better when everything works together.
              </h2>
              <p className="type-body-large mt-7 max-w-lg text-muted">
                Juggling multiple suppliers invites inconsistent quality, repeated explanations and
                avoidable delays. One trusted partner gives your brand a clearer, calmer standard.
              </p>
            </Reveal>

            <StaggerGroup className="border-t border-border">
              {benefits.map((benefit) => (
                <MotionItem
                  key={benefit.title}
                  variants={revealVariants}
                  className="grid gap-2 border-b border-border py-8 sm:grid-cols-[5rem_1fr] sm:gap-6 md:py-10"
                >
                  <span className="font-display text-lg text-accent">{benefit.number}</span>
                  <div>
                    <h3 className="type-h3">{benefit.title}</h3>
                    <p className="type-body mt-3 max-w-xl text-muted">{benefit.description}</p>
                  </div>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Process                                                       */}
        {/* ------------------------------------------------------------- */}
        <section
          id="process"
          className="scroll-mt-24 border-y border-border bg-surface py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <p className="type-caption mb-6 text-accent">How it works</p>
              <h2 className="type-h1 max-w-2xl">A clear path from idea to impact.</h2>
            </Reveal>
            <div className="relative mt-14 lg:mt-16">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-7 hidden h-px bg-border lg:block"
              />
              <StaggerGroup className="relative grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {process.map(([title, phrase], index) => (
                  <MotionItem key={title} variants={revealVariants} className="group">
                    <div className="flex size-14 items-center justify-center rounded-pill border border-accent/40 bg-surface text-accent transition-colors duration-[var(--atlas-duration-standard)] group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                      <ProcessIcon step={index} />
                    </div>
                    <div className="mt-6 flex items-baseline gap-3">
                      <span className="font-display text-sm text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="type-h4">{title}</h3>
                    </div>
                    <p className="type-small mt-2 text-muted">{phrase}</p>
                  </MotionItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Closing CTA — obsidian                                        */}
        {/* ------------------------------------------------------------- */}
        <section id="quote" className="scroll-mt-24 bg-background px-6 py-24 md:px-10 md:py-32">
          <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-inverse px-6 py-20 text-inverse-foreground md:px-16 md:py-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-pill bg-accent/10 blur-3xl"
            />
            <div className="relative max-w-2xl">
              <p className="type-caption mb-6 text-accent">Start a conversation</p>
              <h2 className="type-h1">Ready to build your brand?</h2>
              <p className="type-body-large mt-6 max-w-xl text-inverse-foreground/70">
                Tell us what you need. We&rsquo;ll help you find the right path from first idea to a
                professional finish.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`${siteConfig.whatsappHref}?text=Hi%20Utopia%20Customs%2C%20I%27d%20like%20a%20quote.`}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "bg-accent text-accent-foreground hover:bg-accent/90",
                  )}
                >
                  Request on WhatsApp
                  <ArrowIcon />
                </Link>
                <Link
                  href={`mailto:${siteConfig.email}?subject=Quote%20Request`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-inverse-foreground/25 bg-transparent text-inverse-foreground hover:border-inverse-foreground/60 hover:bg-inverse-foreground/10",
                  )}
                >
                  Send an Email
                </Link>
              </div>
              <p className="type-small mt-6 text-inverse-foreground/60">
                Prefer to call?{" "}
                <Link
                  className="underline underline-offset-4 hover:text-accent"
                  href={siteConfig.phoneHref}
                >
                  {siteConfig.phoneDisplay}
                </Link>
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-inverse text-inverse-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1fr_auto] md:px-10 md:py-20">
        <div className="max-w-md">
          <span className="relative block size-11">
            <Image
              src="/brand/logo-white.png"
              alt={siteConfig.name}
              fill
              sizes="44px"
              className="object-contain"
            />
          </span>
          <p className="type-body mt-6 text-inverse-foreground/65">
            A Johannesburg custom apparel and design studio, helping ideas become polished,
            production-ready results.
          </p>
          <p className="type-small mt-5 text-inverse-foreground/45">{siteConfig.location}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:text-right">
          <div>
            <p className="type-caption mb-5 text-accent">Navigate</p>
            <div className="flex flex-col gap-3">
              {primaryNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="type-small text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="type-caption mb-5 text-accent">Contact</p>
            <div className="flex flex-col gap-3">
              <Link
                href={siteConfig.phoneHref}
                className="type-small text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
              >
                {siteConfig.phoneDisplay}
              </Link>
              <Link
                href={`mailto:${siteConfig.email}`}
                className="type-small break-all text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
              >
                {siteConfig.email}
              </Link>
              <Link
                href={siteConfig.whatsappHref}
                className="type-small text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
              >
                WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-inverse-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="type-small text-inverse-foreground/45">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="type-caption text-inverse-foreground/40">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn("size-4", className)} viewBox="0 0 20 20" fill="none">
      <path
        d="M4 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function ProcessIcon({ step }: { step: number }) {
  const common = {
    "aria-hidden": true,
    className: "size-6",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  // 0 Discover · 1 Design · 2 Produce · 3 Deliver
  if (step === 0) {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg {...common}>
        <path d="M12 19 5 12 15 2l3 3-10 10-3 4Z" />
        <path d="m14 5 3 3" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg {...common}>
        <path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-4h18v4a2 2 0 0 1-2 2h-2M7 14h10v6H7v-6Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 8l9-5 9 5-9 5-9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </svg>
  );
}
