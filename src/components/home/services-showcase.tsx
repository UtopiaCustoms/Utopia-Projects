"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";

const services = [
  {
    title: "Design & Artwork",
    tag: "Identity · Artwork · Print-ready files",
    image: "/home/brand-environment.webp",
    alt: "Brand identity and artwork produced by Utopia Customs",
  },
  {
    title: "Custom Apparel",
    tag: "Branded garments · Any quantity",
    image: "/home/custom-apparel.webp",
    alt: "Custom branded apparel produced by Utopia Customs",
  },
  {
    title: "Print Solutions",
    tag: "DTF · Merch · Signage · Print",
    image: "/home/print-installation.webp",
    alt: "Printed signage and installation by Utopia Customs",
  },
  {
    title: "Brand Mockups",
    tag: "See it before you print it",
    image: "/home/vehicle-branding.webp",
    alt: "Branded vehicle mockup by Utopia Customs",
  },
] as const;

/**
 * Interactive services index: hovering (or focusing) a service name swaps a
 * large, crossfading preview image on desktop; on mobile each service is an
 * image-led card. Reads as a portfolio, not a wall of copy.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <ul className="border-t border-border">
        {services.map((service, index) => (
          <li key={service.title}>
            <button
              type="button"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              aria-current={active === index}
              className="group flex w-full items-center gap-5 border-b border-border py-6 text-left md:py-7"
            >
              <span className="font-display text-base text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "type-h2 transition-all duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)] group-hover:translate-x-1",
                  active === index
                    ? "text-foreground"
                    : "text-foreground/50 group-hover:text-foreground",
                )}
              >
                {service.title}
              </span>
              <span className="type-caption ml-auto hidden text-muted sm:block">{service.tag}</span>
            </button>

            {/* Mobile image card */}
            <div className="relative mb-2 mt-1 aspect-[16/10] overflow-hidden rounded-lg bg-secondary lg:hidden">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse/60 to-transparent" />
              <p className="type-caption absolute bottom-4 left-4 text-inverse-foreground/90">
                {service.tag}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop sticky preview */}
      <div className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
          {services.map((service, index) => (
            <Image
              key={service.title}
              src={service.image}
              alt=""
              fill
              sizes="45vw"
              className={cn(
                "object-cover transition-all duration-[var(--atlas-duration-deliberate)] ease-[var(--atlas-ease-premium)]",
                active === index ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-inverse/70 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-8">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            <p className="type-caption text-inverse-foreground/90">{services[active].tag}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
