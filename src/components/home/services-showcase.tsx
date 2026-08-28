import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

const services = [
  {
    title: "Design & Artwork",
    tag: "Identity · Artwork · Print-ready",
    image: "/work/cosmic-comics.webp",
    alt: "Custom illustrated counter wrap designed for Cosmic Comics",
    span: "sm:col-span-2 lg:col-span-2",
    ratio: "aspect-[16/9]",
  },
  {
    title: "Custom Apparel",
    tag: "Tees · Hoodies · Any quantity",
    image: "/work/custom-drop.webp",
    alt: "Branded apparel drop packaged by Utopia Customs",
    span: "",
    ratio: "aspect-[4/5]",
  },
  {
    title: "Print & Merch",
    tag: "DTF · Mugs · Stickers · Merch",
    image: "/work/mug-superman.webp",
    alt: "Custom printed character mug",
    span: "",
    ratio: "aspect-[4/5]",
  },
  {
    title: "Signage & Vinyl",
    tag: "Vehicles · Windows · Storefronts",
    image: "/work/vehicle-vinyl.webp",
    alt: "Vehicle branding vinyl applied for a client",
    span: "sm:col-span-2 lg:col-span-2",
    ratio: "aspect-[16/9]",
  },
] as const;

/**
 * Services as an image-led editorial grid — each service is a real project
 * photo with a short label, not a paragraph. Large imagery does the selling.
 */
export function ServicesShowcase() {
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16">
      {services.map((service) => (
        <Link
          key={service.title}
          href="#quote"
          className={cn(
            "group relative block overflow-hidden rounded-xl bg-secondary",
            service.span,
          )}
        >
          <div className={cn("relative w-full", service.ratio)}>
            <Image
              src={service.image}
              alt={service.alt}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw"
              className="object-cover transition duration-[var(--atlas-duration-cinematic)] ease-[var(--atlas-ease-premium)] motion-safe:group-hover:scale-[1.04] motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/25 to-transparent"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
            <div>
              <p className="type-caption text-accent">{service.tag}</p>
              <h3 className="type-h3 mt-2 text-inverse-foreground">{service.title}</h3>
            </div>
            <span
              aria-hidden="true"
              className="mb-1 flex size-10 shrink-0 translate-y-1 items-center justify-center rounded-pill border border-inverse-foreground/30 text-inverse-foreground opacity-0 transition duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)] group-hover:translate-y-0 group-hover:opacity-100"
            >
              <svg className="size-4" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10h12m-5-5 5 5-5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.75"
                />
              </svg>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
