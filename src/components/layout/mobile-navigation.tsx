"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { primaryNavigation, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        requestAnimationFrame(() => buttonRef.current?.focus());
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusable[0];
      const last = focusable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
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
        className="type-caption flex min-h-11 items-center gap-3 border border-foreground/25 bg-transparent px-4 py-2 text-foreground transition hover:border-primary hover:text-primary"
      >
        <span>Menu</span>
        <span aria-hidden="true" className="text-base font-light leading-none">
          {isOpen ? "×" : "+"}
        </span>
      </button>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-20 h-[calc(100svh-5rem)] border-t border-border bg-background px-6 py-10 shadow-high"
        >
          <div className="flex h-full flex-col">
            {primaryNavigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between border-b border-border py-5 text-foreground"
              >
                <span className="font-display text-4xl font-medium transition group-hover:text-primary">
                  {item.label}
                </span>
                <span className="type-caption text-primary">0{index + 1}</span>
              </Link>
            ))}
            <div className="mt-auto pt-10">
              <Link
                href={`${siteConfig.whatsappHref}?text=Hi%20Utopia%20Customs%2C%20I%27d%20like%20to%20discuss%20a%20project.`}
                onClick={() => setIsOpen(false)}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
              >
                Start on WhatsApp
              </Link>
              <p className="type-caption mt-6 text-center text-foreground/38">
                Johannesburg · South Africa
              </p>
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
