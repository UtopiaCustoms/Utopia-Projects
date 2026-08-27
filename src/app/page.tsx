import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { MobileNavigation } from "@/components/layout/mobile-navigation";
import {
  MaskReveal,
  MotionItem,
  ParallaxMedia,
  Reveal,
  StaggerGroup,
} from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { primaryNavigation, siteConfig } from "@/config/site";
import { revealVariants } from "@/design-system/motion";

export const metadata: Metadata = {
  title: "Branding, Apparel & Print Studio",
  description:
    "Premium business branding, custom apparel, design and print production from Utopia Customs in Johannesburg.",
};

const capabilities = [
  {
    number: "01",
    title: "Brand identity & design",
    description:
      "Distinctive visual systems, campaign artwork and production-ready design shaped around how your business needs to be seen.",
  },
  {
    number: "02",
    title: "Custom apparel",
    description:
      "Considered branded garments, from individual pieces to team and campaign runs, finished with precision and consistency.",
  },
  {
    number: "03",
    title: "Print & environments",
    description:
      "Business print, signage, labels and branded spaces that carry one professional standard through every customer touchpoint.",
  },
  {
    number: "04",
    title: "Mockups & production",
    description:
      "Realistic previews and closely managed production that let you approve the idea before it becomes a finished object.",
  },
] as const;

const projects = [
  {
    title: "A complete brand environment",
    category: "Identity · Signage · Print",
    image: "/home/brand-environment.webp",
    alt: "A complete branded retail environment by Utopia Customs",
    layout: "lg:col-span-7 lg:row-span-2",
  },
  {
    title: "Brand presence in motion",
    category: "Vehicle branding",
    image: "/home/vehicle-branding.webp",
    alt: "Professionally branded business vehicle by Utopia Customs",
    layout: "lg:col-span-5",
  },
  {
    title: "A team, made recognisable",
    category: "Custom apparel",
    image: "/home/custom-apparel.webp",
    alt: "Custom team apparel produced by Utopia Customs",
    layout: "lg:col-span-5",
  },
] as const;

const process = [
  ["Discover", "We clarify the audience, objective and impression your business needs to create."],
  ["Direct", "We shape a focused visual direction and make the important decisions visible early."],
  ["Produce", "We manage artwork, materials and finishing with a consistent quality standard."],
  ["Deliver", "You receive polished brand assets made to work in the real world."],
] as const;

export default function Home() {
  return (
    <div className="overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="type-button fixed left-4 top-4 z-[60] -translate-y-24 rounded-sm bg-primary px-5 py-4 text-primary-foreground transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        <Hero />

        <section aria-label="Studio strengths" className="border-y border-border bg-surface">
          <StaggerGroup className="mx-auto grid max-w-[90rem] divide-y divide-border px-6 md:grid-cols-2 md:divide-x md:divide-y-0 md:px-10 lg:grid-cols-4">
            {[
              "Art directed",
              "Made with precision",
              "One creative partner",
              "Johannesburg based",
            ].map((signal, index) => (
              <MotionItem
                key={signal}
                variants={revealVariants}
                className="flex items-center gap-5 py-6 md:px-7 md:first:pl-0 lg:py-8"
              >
                <span className="type-caption text-primary">0{index + 1}</span>
                <p className="type-small text-foreground/80">{signal}</p>
              </MotionItem>
            ))}
          </StaggerGroup>
        </section>

        <section className="bg-inverse py-24 text-inverse-foreground md:py-32 lg:py-40">
          <div className="mx-auto grid max-w-[90rem] gap-16 px-6 md:px-10 lg:grid-cols-[0.42fr_1fr] lg:gap-24">
            <Reveal>
              <p className="type-caption flex items-center gap-4 text-inverse-foreground/55">
                <span className="h-px w-10 bg-primary" /> Our perspective
              </p>
            </Reveal>
            <div>
              <Reveal>
                <h2 className="type-h1 max-w-5xl">
                  Professional is not a finish applied at the end.
                  <span className="block italic text-primary">It is a standard built in.</span>
                </h2>
              </Reveal>
              <div className="mt-14 grid gap-10 border-t border-inverse-foreground/20 pt-8 md:grid-cols-2 md:gap-16">
                <Reveal>
                  <p className="type-body-large max-w-xl text-inverse-foreground/68">
                    Utopia Customs brings design, apparel and print production together so your
                    business looks considered wherever people encounter it.
                  </p>
                </Reveal>
                <Reveal transition={{ delay: 0.12 }}>
                  <p className="type-body max-w-lg text-inverse-foreground/58">
                    Fewer disconnected suppliers. Fewer inconsistent outcomes. One partner who can
                    protect the idea from first conversation to final delivery.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-background py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-[90rem] px-6 md:px-10">
            <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Reveal>
                  <p className="type-caption text-primary">Capabilities</p>
                  <h2 className="type-h1 mt-6 max-w-lg">Made to work as one brand.</h2>
                  <p className="type-body-large mt-8 max-w-md text-muted">
                    Connected creative and production services, directed with one clear visual
                    standard.
                  </p>
                </Reveal>
                <Reveal className="mt-12 hidden lg:block" transition={{ delay: 0.1 }}>
                  <div className="relative aspect-[4/5] max-w-sm overflow-hidden border border-border">
                    <Image
                      src="/home/print-installation.webp"
                      alt="Utopia Customs print and installation work"
                      fill
                      sizes="360px"
                      className="object-cover grayscale transition duration-[1200ms] hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-primary/5" />
                  </div>
                </Reveal>
              </div>

              <StaggerGroup className="border-t border-border">
                {capabilities.map((capability) => (
                  <MotionItem
                    key={capability.title}
                    variants={revealVariants}
                    className="group grid gap-6 border-b border-border py-9 md:grid-cols-[4rem_1fr_auto] md:items-start md:py-12"
                  >
                    <span className="type-caption pt-2 text-primary">{capability.number}</span>
                    <div>
                      <h3 className="type-h3 transition-colors duration-500 group-hover:text-primary">
                        {capability.title}
                      </h3>
                      <p className="type-body mt-5 max-w-2xl text-muted">
                        {capability.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden size-12 items-center justify-center border border-border text-primary transition duration-500 group-hover:rotate-45 group-hover:border-primary md:flex"
                    >
                      ↗
                    </span>
                  </MotionItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 bg-surface py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-[90rem] px-6 md:px-10">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.7fr]">
              <Reveal>
                <p className="type-caption text-primary">Selected work</p>
                <h2 className="type-h1 mt-6 max-w-4xl">
                  The details people see.
                  <span className="block italic text-outline">The standard they remember.</span>
                </h2>
              </Reveal>
              <Reveal className="lg:justify-self-end" transition={{ delay: 0.1 }}>
                <p className="type-body-large max-w-xl text-muted">
                  A glimpse of how identity becomes something customers can see, touch and
                  recognise.
                </p>
              </Reveal>
            </div>

            <StaggerGroup className="mt-16 grid gap-6 lg:auto-rows-[23rem] lg:grid-cols-12">
              {projects.map((project) => (
                <MotionItem
                  key={project.title}
                  variants={revealVariants}
                  className={project.layout}
                >
                  <article className="group relative min-h-[28rem] overflow-hidden border border-border lg:h-full lg:min-h-0">
                    <ParallaxMedia className="absolute inset-0">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 65vw"
                        className="object-cover transition duration-[1400ms] ease-[var(--atlas-ease-premium)] group-hover:scale-[1.025]"
                      />
                    </ParallaxMedia>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/10" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7 md:p-9">
                      <div>
                        <p className="type-caption text-primary">{project.category}</p>
                        <h3 className="type-h3 mt-3 max-w-xl">{project.title}</h3>
                      </div>
                      <span className="hidden text-2xl text-primary sm:block" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </article>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section className="relative overflow-hidden bg-background py-24 md:py-32 lg:py-44">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] lg:block">
            <Image
              src="/home/custom-apparel.webp"
              alt=""
              fill
              sizes="38vw"
              className="object-cover opacity-20 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/5" />
          </div>
          <div className="relative mx-auto max-w-[90rem] px-6 md:px-10">
            <Reveal>
              <p className="type-caption text-primary">Why Utopia</p>
              <p className="type-display-large mt-8 max-w-6xl">
                One idea.
                <span className="block italic text-primary">One standard.</span>
                <span className="block text-outline">Every touchpoint.</span>
              </p>
            </Reveal>
            <Reveal className="mt-12 max-w-xl md:ml-[34%]" transition={{ delay: 0.12 }}>
              <p className="type-body-large text-muted">
                When the same creative eye follows your brand from concept into production, every
                decision reinforces the next. The result feels intentional—not assembled.
              </p>
            </Reveal>
          </div>
        </section>

        <section
          id="process"
          className="scroll-mt-24 bg-inverse py-24 text-inverse-foreground md:py-32 lg:py-40"
        >
          <div className="mx-auto max-w-[90rem] px-6 md:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:items-end">
              <Reveal>
                <p className="type-caption text-primary">Our process</p>
                <h2 className="type-h1 mt-6 max-w-2xl">Clarity from first idea to final piece.</h2>
              </Reveal>
              <Reveal className="lg:justify-self-end" transition={{ delay: 0.1 }}>
                <p className="type-body-large max-w-xl text-inverse-foreground/62">
                  A focused four-stage process keeps decisions visible, production accountable and
                  the original idea intact.
                </p>
              </Reveal>
            </div>

            <StaggerGroup className="mt-16 grid border-t border-inverse-foreground/20 md:grid-cols-2 lg:grid-cols-4">
              {process.map(([title, description], index) => (
                <MotionItem
                  key={title}
                  variants={revealVariants}
                  className="border-b border-inverse-foreground/20 py-9 md:px-7 md:odd:border-l lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                >
                  <p className="type-caption text-primary">0{index + 1}</p>
                  <h3 className="type-h3 mt-10">{title}</h3>
                  <p className="type-body mt-5 text-inverse-foreground/58">{description}</p>
                </MotionItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="quote" className="scroll-mt-24 bg-background px-6 py-24 md:px-10 md:py-32">
          <Reveal className="relative mx-auto max-w-[90rem] overflow-hidden border border-border px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-36">
            <div className="pointer-events-none absolute right-[-10%] top-1/2 size-[34rem] -translate-y-1/2 rounded-full border border-primary/15" />
            <div className="pointer-events-none absolute right-[-2%] top-1/2 size-[22rem] -translate-y-1/2 rounded-full border border-primary/20" />
            <div className="relative max-w-4xl">
              <p className="type-caption text-primary">Start a conversation</p>
              <h2 className="type-h1 mt-7">Ready to make your business impossible to overlook?</h2>
              <p className="type-body-large mt-8 max-w-2xl text-muted">
                Tell us what you are building. We will help you shape the right path from idea to a
                polished, professional result.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`${siteConfig.whatsappHref}?text=Hi%20Utopia%20Customs%2C%20I%27d%20like%20to%20discuss%20a%20project.`}
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  Start on WhatsApp <ArrowIcon />
                </Link>
                <Link
                  href={`mailto:${siteConfig.email}?subject=Project%20Enquiry`}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Send an enquiry
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-svh overflow-hidden bg-background pt-20">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/home/brand-environment.webp"
          alt="Premium branded environment created by Utopia Customs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] opacity-62 motion-safe:animate-[hero-drift_18s_ease-in-out_infinite_alternate]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b0b0b_0%,rgba(11,11,11,0.94)_32%,rgba(11,11,11,0.36)_72%,rgba(11,11,11,0.58)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_38%,rgba(11,11,11,0.2)_100%)]" />

      <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-between px-6 pb-8 pt-14 md:px-10 md:pb-10 md:pt-20 lg:pt-24">
        <div className="max-w-6xl">
          <Reveal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="type-caption flex items-center gap-4 text-foreground/70">
              <span className="h-px w-12 bg-primary" /> Johannesburg · South Africa
            </p>
          </Reveal>

          <h1 className="type-display-xl mt-10 md:mt-14">
            <MaskReveal delay={0.1}>Your brand,</MaskReveal>
            <MaskReveal delay={0.24} className="italic text-primary">
              made unforgettable.
            </MaskReveal>
          </h1>

          <Reveal className="mt-9 max-w-xl" transition={{ delay: 0.7 }}>
            <p className="type-body-large text-foreground/72">
              Brand identity, custom apparel and print production directed with one clear creative
              standard.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#quote" className={buttonVariants({ variant: "primary", size: "lg" })}>
                Start a project <ArrowIcon />
              </Link>
              <Link href="#work" className={buttonVariants({ variant: "outline", size: "lg" })}>
                View selected work
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal
          className="mt-16 flex items-end justify-between border-t border-foreground/20 pt-6"
          transition={{ delay: 0.9 }}
        >
          <p className="type-caption max-w-xs text-foreground/45">
            Design · Apparel · Print · Production
          </p>
          <Link
            href="#services"
            className="type-caption group flex items-center gap-4 text-foreground/65 hover:text-primary"
          >
            Explore
            <span className="flex size-10 items-center justify-center border border-foreground/25 transition group-hover:border-primary">
              ↓
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/78 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-6 px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-center gap-4"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="relative size-12">
            <Image
              src="/brand/utopia-customs-mark-white.png"
              alt=""
              fill
              priority
              sizes="48px"
              className="object-contain"
            />
          </span>
          <span className="hidden font-display text-xl font-medium tracking-[-0.025em] text-foreground sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {primaryNavigation.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="type-caption relative py-3 text-foreground/62 transition hover:text-foreground after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          <Link href="#quote" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Start a project
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[90rem] px-6 py-14 md:px-10 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-5">
              <span className="relative size-16">
                <Image
                  src="/brand/utopia-customs-mark-white.png"
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </span>
              <p className="font-display text-3xl font-medium">{siteConfig.name}</p>
            </div>
            <p className="type-body mt-7 max-w-md text-muted">
              A Johannesburg creative and production studio making brands more considered,
              consistent and recognisable.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 sm:gap-20">
            <div>
              <p className="type-caption text-primary">Navigate</p>
              <div className="mt-6 flex flex-col gap-4">
                {primaryNavigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="type-small text-foreground/58 transition hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="type-caption text-primary">Contact</p>
              <div className="mt-6 flex flex-col gap-4">
                <Link
                  href={siteConfig.phoneHref}
                  className="type-small text-foreground/58 hover:text-primary"
                >
                  {siteConfig.phoneDisplay}
                </Link>
                <Link
                  href={`mailto:${siteConfig.email}`}
                  className="type-small break-all text-foreground/58 hover:text-primary"
                >
                  {siteConfig.email}
                </Link>
                <Link
                  href={siteConfig.whatsappHref}
                  className="type-small text-foreground/58 hover:text-primary"
                >
                  WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-7 md:flex-row md:items-center md:justify-between">
          <p className="type-small text-foreground/38">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="type-caption text-foreground/32">{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 transition-transform group-hover:translate-x-1"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}
