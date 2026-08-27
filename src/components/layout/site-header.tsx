"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { buttonVariants } from "@/components/ui/button";
import { primaryNavigation, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Restrained luxury header. Transparent over the dark cinematic hero, then
 * settles onto an ivory bar with a hairline once the page is scrolled — the
 * logo and nav crossfade from light to dark to stay legible on both.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)]",
        scrolled
          ? "border-b border-border bg-background/85 shadow-low backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="relative block size-10">
            <Image
              src="/brand/logo-white.png"
              alt=""
              fill
              sizes="40px"
              priority
              className={cn(
                "object-contain transition-opacity duration-[var(--atlas-duration-standard)]",
                scrolled ? "opacity-0" : "opacity-100",
              )}
            />
            <Image
              src="/brand/logo-black.png"
              alt=""
              fill
              sizes="40px"
              className={cn(
                "object-contain transition-opacity duration-[var(--atlas-duration-standard)]",
                scrolled ? "opacity-100" : "opacity-0",
              )}
            />
          </span>
          <span
            className={cn(
              "hidden font-display text-lg font-medium tracking-[-0.01em] transition-colors duration-[var(--atlas-duration-standard)] sm:block",
              scrolled ? "text-foreground" : "text-inverse-foreground",
            )}
          >
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {primaryNavigation.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "type-small group relative font-medium transition-colors duration-[var(--atlas-duration-quick)]",
                scrolled
                  ? "text-muted hover:text-foreground"
                  : "text-inverse-foreground/75 hover:text-inverse-foreground",
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-[width] duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)] group-hover:w-full"
              />
            </Link>
          ))}
          <Link
            href="#quote"
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "ml-1 bg-accent px-5 text-accent-foreground hover:bg-accent/90",
            )}
          >
            Start Your Quote
          </Link>
        </nav>

        <MobileNavigation scrolled={scrolled} />
      </div>
    </header>
  );
}
