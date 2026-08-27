import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteHeader } from "@/components/layout/site-header";
import {
  HeroItem,
  HeroMaskLine,
  HeroSequence,
  MotionItem,
  ParallaxMedia,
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

const services = [
  {
    title: "Design & Artwork",
    description:
      "Brand identity, artwork clean-ups, marketing design and print-ready mockups — prepared for confident production.",
  },
  {
    title: "Custom Apparel",
    description:
      "Single pieces and bulk branded garments with clean applications, durable finishes and close attention to detail.",
  },
  {
    title: "Print Solutions",
    description:
      "Vibrant DTF transfers, merchandise, labels and business print produced with trusted partners and reliable finishing.",
  },
  {
    title: "Brand Mockups",
    description:
      "Realistic apparel, product, signage and vehicle previews so you can approve ideas before committing to production.",
  },
] as const;

const proofPoints = [
  ["End-to-end", "Design, print and apparel under one roof"],
  ["Print-ready", "Files prepared correctly the first time"],
  ["Considered", "Materials and finishing chosen with care"],
  ["Johannesburg", "Working with brands across South Africa"],
] as const;

const projects = [
  {
    title: "Complete Brand Environment",
    category: "Identity · Print · Signage",
    image: "/home/brand-environment.webp",
    alt: "Branded retail environment produced by Utopia Customs",
  },
  {
    title: "Mobile Brand Presence",
    category: "Vehicle Branding",
    image: "/home/vehicle-branding.webp",
    alt: "Professionally branded business vehicle",
  },
  {
    title: "Custom Team Apparel",
    category: "Apparel Production",
    image: "/home/custom-apparel.webp",
    alt: "Custom branded apparel produced for a business",
  },
  {
    title: "On-site Print & Install",
    category: "Signage · Installation",
    image: "/home/print-installation.webp",
    alt: "Printed signage installation by Utopia Customs",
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
  ["Discover", "We learn what your brand needs, who it serves and what success should look like."],
  [
    "Design",
    "We shape a clear creative direction and prepare every detail for confident production.",
  ],
  ["Produce", "We manage materials, printing and finishing with close attention to quality."],
  ["Deliver", "You receive polished, production-ready assets built to make a lasting impression."],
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
          <ParallaxMedia className="absolute inset-0 -z-20" distance={80}>
            <Image
              src="/home/brand-environment.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="scale-110 object-cover opacity-55"
            />
          </ParallaxMedia>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-inverse via-inverse/75 to-inverse/35"
          />

          <HeroSequence className="mx-auto w-full max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-28 lg:pb-32">
            <HeroItem>
              <p className="type-caption inline-flex items-center gap-3 text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Johannesburg Design &amp; Branding Studio
              </p>
            </HeroItem>

            <h1 className="type-display-large mt-8 max-w-[16ch]">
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
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <p className="type-caption mb-6 text-accent">What we do</p>
                <h2 className="type-h1">One studio for the way your brand shows up.</h2>
                <p className="type-body-large mt-6 max-w-md text-muted">
                  Connected creative and production services, so every piece of your brand feels
                  deliberate and consistent.
                </p>
              </Reveal>
            </div>

            <StaggerGroup className="border-t border-border">
              {services.map((service, index) => (
                <MotionItem
                  key={service.title}
                  variants={revealVariants}
                  className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-border py-8 md:gap-x-10 md:py-10"
                >
                  <span className="font-display text-lg text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="type-h3">{service.title}</h3>
                      <ArrowIcon className="size-5 shrink-0 -translate-x-2 text-muted opacity-0 transition duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)] group-hover:translate-x-0 group-hover:opacity-100" />
                    </div>
                    <p className="type-body mt-3 max-w-xl text-muted">{service.description}</p>
                  </div>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Featured work — image-led                                     */}
        {/* ------------------------------------------------------------- */}
        <section
          id="work"
          className="scroll-mt-24 bg-inverse py-24 text-inverse-foreground md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.6fr]">
              <Reveal>
                <p className="type-caption mb-6 text-accent">Selected work</p>
                <h2 className="type-h1 max-w-3xl">Brands are built in the details.</h2>
              </Reveal>
              <Reveal>
                <p className="type-body-large max-w-md text-inverse-foreground/65 lg:justify-self-end">
                  A closer look at projects across branding, apparel, signage and print.
                </p>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-12">
              {projects.map((project, index) => (
                <Reveal
                  key={project.title}
                  className={cn(
                    "group",
                    index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5",
                  )}
                >
                  <figure className="relative overflow-hidden rounded-lg bg-secondary">
                    <div
                      className={cn(
                        "relative w-full",
                        index % 4 === 0 || index % 4 === 3 ? "aspect-[16/10]" : "aspect-[4/5]",
                      )}
                    >
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 55vw"
                        className="object-cover transition duration-[var(--atlas-duration-cinematic)] ease-[var(--atlas-ease-premium)] motion-safe:group-hover:scale-[1.04] motion-reduce:transform-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-inverse/70 via-transparent to-transparent"
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                      <div>
                        <p className="type-caption text-accent">{project.category}</p>
                        <p className="type-h4 mt-2 text-inverse-foreground">{project.title}</p>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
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
            <StaggerGroup className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {process.map(([title, description], index) => (
                <MotionItem key={title} variants={revealVariants}>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="font-display text-lg text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="type-h4">{title}</h3>
                  <p className="type-body mt-3 text-muted">{description}</p>
                </MotionItem>
              ))}
            </StaggerGroup>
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
