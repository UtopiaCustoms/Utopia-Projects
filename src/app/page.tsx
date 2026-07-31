import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { MotionItem, Reveal, StaggerGroup } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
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
      "Brand identity, artwork clean-ups, marketing design and print-ready mockups built for confident production.",
    icon: "design",
  },
  {
    title: "Custom Apparel",
    description:
      "Single pieces and bulk branded garments produced with clean applications, durable finishes and close attention to detail.",
    icon: "apparel",
  },
  {
    title: "Print Solutions",
    description:
      "Vibrant DTF transfers, merchandise, labels and business print produced with trusted partners and reliable finishing.",
    icon: "print",
  },
  {
    title: "Brand Mockups",
    description:
      "Realistic apparel, product, signage and vehicle previews that help you approve ideas before committing to production.",
    icon: "branding",
  },
] as const;

const trustSignals = [
  ["Fast Turnaround", "Responsive production without compromising the details."],
  ["Premium Quality", "Considered materials and professional finishing."],
  ["Reliable Service", "Clear communication from brief to delivery."],
  ["End-to-End Branding", "One partner across design, print and apparel."],
] as const;

const projects = [
  {
    title: "Complete Brand Environment",
    category: "Identity · Print · Signage",
    image: "/home/brand-environment.webp",
    alt: "Branded retail environment produced by Utopia Customs",
    className: "lg:col-span-7 lg:row-span-2",
  },
  {
    title: "Mobile Brand Presence",
    category: "Vehicle Branding",
    image: "/home/vehicle-branding.webp",
    alt: "Professionally branded business vehicle",
    className: "lg:col-span-5",
  },
  {
    title: "Custom Team Apparel",
    category: "Apparel Production",
    image: "/home/custom-apparel.webp",
    alt: "Custom branded apparel produced for a business",
    className: "lg:col-span-5",
  },
] as const;

const benefits = [
  {
    number: "01",
    title: "One consistent standard",
    description:
      "Your apparel, print and visual identity feel like one brand—not separate jobs from separate suppliers.",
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
      "A partner who understands your brand can protect consistency as your business grows and your needs change.",
  },
] as const;

const process = [
  [
    "Discover",
    "We learn what your business needs, who it serves and what success should look like.",
  ],
  [
    "Design",
    "We shape a clear creative direction and prepare every detail for confident production.",
  ],
  ["Produce", "We manage materials, printing and finishing with close attention to quality."],
  [
    "Deliver",
    "You receive polished brand assets that are ready to make a professional impression.",
  ],
] as const;

export default function Home() {
  return (
    <div className="overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="type-button fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-primary px-4 py-3 text-primary-foreground shadow-medium transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        <section className="relative isolate overflow-hidden bg-surface-subtle/35">
          <div className="pointer-events-none absolute -right-24 top-12 -z-10 size-96 rounded-pill bg-accent/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-96 rounded-pill bg-secondary/10 blur-3xl" />
          <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-6 pb-24 pt-16 md:px-10 md:pb-24 md:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-24">
            <Reveal className="relative z-10">
              <p className="type-caption mb-6 inline-flex items-center gap-3 rounded-pill border border-border bg-surface/80 px-4 py-2 text-primary shadow-low backdrop-blur-sm">
                <span className="size-2 rounded-pill bg-primary" aria-hidden="true" />
                Your Branding Partner
              </p>
              <h1 className="type-display-large max-w-4xl">
                Everything Your Business Needs to
                <span className="text-primary"> Look Professional.</span>
              </h1>
              <p className="type-body-large mt-8 max-w-xl text-muted">
                From custom apparel and print-ready artwork to mockups and business branding, our
                Johannesburg studio helps brands turn clear ideas into polished, production-ready
                results.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#quote"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "shadow-medium hover:shadow-high",
                  )}
                >
                  Get a Free Quote
                  <ArrowIcon />
                </Link>
                <Link
                  href="#work"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "bg-surface/70 backdrop-blur-sm",
                  )}
                >
                  View Our Work
                </Link>
              </div>
              <p className="type-small mt-5 flex items-center gap-2 text-muted">
                <CheckIcon /> One reliable partner from first idea to finished product.
              </p>
            </Reveal>

            <Reveal
              className="relative mx-auto w-full max-w-xl pb-8 sm:px-5 lg:max-w-none"
              transition={{ delay: 0.08 }}
            >
              <div className="absolute inset-x-10 -bottom-2 top-10 rounded-xl bg-secondary/15 sm:inset-x-16" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-inverse/10 bg-inverse shadow-high">
                <Image
                  src="/home/brand-environment.webp"
                  alt="Premium branded environment created by Utopia Customs"
                  fill
                  priority
                  sizes="(max-width: 1023px) 90vw, 44vw"
                  className="object-cover transition duration-[var(--atlas-duration-deliberate)] ease-[var(--atlas-ease-premium)] motion-safe:hover:scale-[1.015] motion-reduce:transform-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse/80 via-inverse/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-inverse-foreground md:p-8">
                  <p className="type-caption text-accent">Design · Print · Production</p>
                  <p className="type-h4 mt-3 max-w-sm">
                    A professional image at every customer touchpoint.
                  </p>
                </div>
              </div>

              <div className="absolute -right-2 top-10 hidden max-w-48 rounded-lg border border-border bg-surface/95 p-5 shadow-high backdrop-blur-md sm:block">
                <div className="mb-3 flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                  <SparkIcon />
                </div>
                <p className="type-small font-semibold">
                  Built around your business—not a template.
                </p>
              </div>

              <div className="absolute -bottom-4 -left-3 hidden w-40 overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-high sm:block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-subtle">
                  <Image
                    src="/home/custom-apparel.webp"
                    alt="Custom branded apparel detail"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <p className="type-caption px-2 pb-1 pt-3 text-muted">Custom apparel</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="trust-heading" className="relative z-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-6 md:-mt-10 md:px-10">
            <div className="rounded-xl border border-border bg-surface px-6 py-10 shadow-high md:px-8 md:py-12">
              <h2 id="trust-heading" className="sr-only">
                What businesses can expect
              </h2>
              <StaggerGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                {trustSignals.map(([title, description], index) => (
                  <MotionItem
                    key={title}
                    variants={revealVariants}
                    className="lg:border-r lg:border-border lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex size-7 items-center justify-center rounded-pill bg-secondary text-secondary-foreground shadow-low">
                        <CheckIcon />
                      </span>
                      <p className="type-h4">{title}</p>
                    </div>
                    <p className="type-small text-muted">{description}</p>
                    <span className="sr-only">Trust indicator {index + 1}</span>
                  </MotionItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-background py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <SectionHeading
              eyebrow="What we do"
              title="One partner for the way your business shows up."
              description="Connected creative and production services keep your brand professional, consistent and ready for growth."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {services.map((service) => (
                <MotionItem key={service.title} variants={revealVariants} className="h-full">
                  <Card
                    variant="interactive"
                    className="group flex h-full flex-col shadow-low hover:shadow-high"
                    padding="lg"
                  >
                    <CardHeader>
                      <div className="mb-8 flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-low">
                        <ServiceIcon name={service.icon} />
                      </div>
                      <h3 className="type-h4">{service.title}</h3>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="type-body text-muted">{service.description}</p>
                    </CardContent>
                    <CardFooter>
                      <Link
                        href="#quote"
                        className={cn(buttonVariants({ variant: "text", size: "sm" }), "gap-2")}
                      >
                        Learn More
                        <ArrowIcon />
                      </Link>
                    </CardFooter>
                  </Card>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section
          id="work"
          className="scroll-mt-24 bg-inverse py-20 text-inverse-foreground md:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.65fr]">
              <div>
                <p className="type-caption mb-5 text-accent">Featured work</p>
                <h2 className="type-h1 max-w-3xl">Professional brands are built in the details.</h2>
              </div>
              <p className="type-body-large max-w-xl text-inverse-foreground/70 lg:justify-self-end">
                A flexible showcase for selected projects across branding, apparel and print
                production.
              </p>
            </div>

            <StaggerGroup className="mt-12 grid gap-5 lg:auto-rows-[18rem] lg:grid-cols-12">
              {projects.map((project) => (
                <MotionItem
                  key={project.title}
                  variants={revealVariants}
                  className={project.className}
                >
                  <article className="group relative min-h-80 overflow-hidden rounded-xl bg-surface-subtle shadow-high lg:h-full lg:min-h-0">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 60vw"
                      className="object-cover transition duration-[var(--atlas-duration-deliberate)] ease-[var(--atlas-ease-premium)] motion-safe:group-hover:scale-[1.025] motion-reduce:transform-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse via-inverse/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                      <p className="type-caption text-accent">{project.category}</p>
                      <h3 className="type-h3 mt-3">{project.title}</h3>
                    </div>
                  </article>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section className="bg-surface py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <p className="type-caption mb-5 text-primary">Why choose Utopia</p>
              <h2 className="type-h1">Your brand works better when everything works together.</h2>
              <p className="type-body-large mt-7 max-w-xl text-muted">
                Managing multiple suppliers creates inconsistent quality, repeated explanations and
                more opportunities for delays. One trusted branding partner gives your business a
                clearer standard.
              </p>
            </Reveal>

            <StaggerGroup className="divide-y divide-border border-y border-border">
              {benefits.map((benefit) => (
                <MotionItem
                  key={benefit.title}
                  variants={revealVariants}
                  className="grid gap-4 py-8 sm:grid-cols-[4rem_1fr] md:py-10"
                >
                  <span className="type-caption text-primary">{benefit.number}</span>
                  <div>
                    <h3 className="type-h3">{benefit.title}</h3>
                    <p className="type-body mt-4 max-w-xl text-muted">{benefit.description}</p>
                  </div>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section
          id="process"
          className="scroll-mt-24 border-y border-border bg-surface-subtle py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <SectionHeading
              eyebrow="Our process"
              title="A clear path from idea to impact."
              description="A simple four-stage process keeps decisions clear, production accountable and your project moving."
            />
            <StaggerGroup className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {process.map(([title, description], index) => (
                <MotionItem key={title} variants={revealVariants}>
                  <div className="mb-7 flex items-center gap-4">
                    <span className="type-caption flex size-11 items-center justify-center rounded-pill border border-primary text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="type-h3">{title}</h3>
                  <p className="type-body mt-4 text-muted">{description}</p>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="quote" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-24">
          <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-secondary px-6 py-16 text-secondary-foreground shadow-high md:px-12 md:py-20 lg:px-20 lg:py-24">
            <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-pill border border-secondary-foreground/15" />
            <div className="pointer-events-none absolute -right-6 -top-6 size-40 rounded-pill border border-secondary-foreground/15" />
            <div className="relative max-w-3xl">
              <p className="type-caption mb-5 text-accent">Start a conversation</p>
              <h2 className="type-h1">Ready to Build Your Brand?</h2>
              <p className="type-body-large mt-6 max-w-2xl text-secondary-foreground/75">
                Tell us what your business needs. We’ll help you find the right path from first idea
                to professional finish.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`${siteConfig.whatsappHref}?text=Hi%20Utopia%20Customs%2C%20I%27d%20like%20a%20quote.`}
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  Request on WhatsApp
                  <ArrowIcon />
                </Link>
                <Link
                  href={`mailto:${siteConfig.email}?subject=Free%20Quote%20Request`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-secondary-foreground/30 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10",
                  )}
                >
                  Send an Email
                </Link>
              </div>
              <p className="type-small mt-5 text-secondary-foreground/70">
                Prefer to call?{" "}
                <Link className="underline underline-offset-4" href={siteConfig.phoneHref}>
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

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 shadow-low backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="relative size-12 overflow-hidden rounded-md bg-surface shadow-low">
            <Image
              src="/brand/utopia-customs-logo.png"
              alt=""
              fill
              sizes="48px"
              className="object-contain p-1"
            />
          </span>
          <span className="hidden font-display text-lg font-semibold tracking-[-0.03em] sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-pill border border-border bg-surface/70 p-1 shadow-low backdrop-blur-md md:flex"
        >
          {primaryNavigation.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="type-small rounded-pill px-4 py-2 font-semibold text-muted transition duration-[var(--atlas-duration-quick)] hover:bg-surface-subtle hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#quote"
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "ml-1 shadow-medium")}
          >
            Get a Free Quote
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-inverse text-inverse-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:grid-cols-[1fr_auto] md:px-10 md:py-16">
        <div>
          <p className="font-display text-2xl font-semibold tracking-[-0.04em]">
            {siteConfig.name}
          </p>
          <p className="type-body mt-4 max-w-md text-inverse-foreground/65">
            A Johannesburg custom apparel and design studio helping ideas become polished,
            production-ready results.
          </p>
          <p className="type-small mt-5 text-inverse-foreground/50">{siteConfig.location}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:text-right">
          <div>
            <p className="type-caption mb-4 text-accent">Navigate</p>
            <div className="flex flex-col gap-3">
              {primaryNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="type-small text-inverse-foreground/70 hover:text-inverse-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="type-caption mb-4 text-accent">Contact</p>
            <div className="flex flex-col gap-3">
              <Link
                href={siteConfig.phoneHref}
                className="type-small text-inverse-foreground/70 hover:text-inverse-foreground"
              >
                {siteConfig.phoneDisplay}
              </Link>
              <Link
                href={`mailto:${siteConfig.email}`}
                className="type-small break-all text-inverse-foreground/70 hover:text-inverse-foreground"
              >
                {siteConfig.email}
              </Link>
              <Link
                href={siteConfig.whatsappHref}
                className="type-small text-inverse-foreground/70 hover:text-inverse-foreground"
              >
                WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-inverse-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="type-small text-inverse-foreground/50">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="type-caption text-inverse-foreground/40">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  description,
  eyebrow,
  title,
}: {
  description: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="grid items-end gap-7 lg:grid-cols-[1fr_0.7fr]">
      <div>
        <p className="type-caption mb-5 text-primary">{eyebrow}</p>
        <h2 className="type-h1 max-w-4xl">{title}</h2>
      </div>
      <p className="type-body-large max-w-xl text-muted lg:justify-self-end">{description}</p>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20" fill="none">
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

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20" fill="none">
      <path
        d="m5 10 3 3 7-7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3c.7 4.7 3.3 7.3 8 8-4.7.7-7.3 3.3-8 8-.7-4.7-3.3-7.3-8-8 4.7-.7 7.3-3.3 8-8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function ServiceIcon({ name }: { name: (typeof services)[number]["icon"] }) {
  if (name === "design") {
    return (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
        <path
          d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
        <path d="m14 7 3 3" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }
  if (name === "apparel") {
    return (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
        <path
          d="m8 5-4 3 2.5 4L9 10v9h6v-9l2.5 2L20 8l-4-3c-.8 1.4-2.1 2-4 2S8.8 6.4 8 5Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }
  if (name === "print") {
    return (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-5h18v5a2 2 0 0 1-2 2h-2M7 14h10v6H7v-6Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 19V9l7-5 7 5v10H5Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="M9 19v-5h6v5M8 10h.01M12 10h.01M16 10h.01"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}
