"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { primaryNavigation, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function MobileNavigation({ scrolled = true }: { scrolled?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        requestAnimationFrame(() => buttonRef.current?.focus());
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    // Lock body scroll while the menu is open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          "flex min-h-11 items-center gap-2 rounded-md border px-4 py-2 font-medium transition-colors duration-[var(--atlas-duration-standard)]",
          isOpen || scrolled
            ? "border-border bg-surface text-foreground shadow-low"
            : "border-inverse-foreground/25 bg-transparent text-inverse-foreground",
        )}
      >
        <span className="type-small">Menu</span>
        <span aria-hidden="true" className="text-lg leading-none">
          {isOpen ? "×" : "+"}
        </span>
      </button>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute right-0 top-[calc(100%+0.75rem)] w-64 rounded-lg border border-border bg-surface p-3 shadow-high"
        >
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="type-body block rounded-md px-4 py-3 font-medium text-foreground transition-colors hover:bg-surface-subtle"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#quote"
            onClick={() => setIsOpen(false)}
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "mt-2 w-full bg-accent text-accent-foreground hover:bg-accent/90",
            )}
          >
            Start Your Quote
          </Link>
          <Link
            href={`${siteConfig.whatsappHref}?text=Hi%20Utopia%20Customs%2C%20I%27d%20like%20to%20discuss%20a%20project.`}
            onClick={() => setIsOpen(false)}
            className="type-small mt-3 block px-4 text-center text-muted hover:text-foreground"
          >
            Or message us on WhatsApp
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
