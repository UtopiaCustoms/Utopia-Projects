import type { CSSProperties } from "react";

/**
 * HeroArtwork — a generative motif that represents graphic-design craft:
 * a pen-tool bezier being drawn, a baseline grid, floating primitives, a
 * subtle CMYK registration mark and a large editorial glyph.
 *
 * Pure SVG + CSS animation (see globals.css). No JS runtime cost, and every
 * loop resolves to its origin so `prefers-reduced-motion` leaves a clean,
 * fully-drawn still frame.
 */
export function HeroArtwork() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm champagne glow anchoring the composition to the right. */}
      <div className="absolute right-[-10%] top-1/2 size-[42rem] -translate-y-1/2 rounded-pill bg-accent/15 blur-[120px]" />

      {/* Large editorial glyph — the typography reference, kept very faint. */}
      <span
        className="anim-pulse pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none font-display italic leading-none text-accent/10 md:block"
        style={{ fontSize: "clamp(20rem, 40vw, 40rem)" }}
      >
        &amp;
      </span>

      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute right-[-14%] top-1/2 h-[135%] max-h-none -translate-y-1/2 opacity-90 sm:right-[-6%] lg:right-[2%]"
      >
        {/* Baseline design grid */}
        <g stroke="currentColor" className="text-inverse-foreground/[0.06]" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={60 + i * 60} y1="40" x2={60 + i * 60} y2="560" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="40" y1={60 + i * 60} x2="560" y2={60 + i * 60} />
          ))}
        </g>

        {/* Rotating dashed guide circle */}
        <circle
          cx="300"
          cy="300"
          r="210"
          className="anim-spin text-accent/25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />

        {/* Counter-rotating square outline */}
        <rect
          x="150"
          y="150"
          width="300"
          height="300"
          rx="6"
          className="anim-spin-rev text-inverse-foreground/10"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        {/* CMYK registration nod — soft, on-brand opacity */}
        <g className="anim-float-slow" style={{ mixBlendMode: "screen" }}>
          <circle cx="392" cy="150" r="34" fill="#22a7c4" opacity="0.28" />
          <circle cx="420" cy="176" r="34" fill="#cf4aa0" opacity="0.24" />
          <circle cx="378" cy="182" r="34" fill="#d9b24a" opacity="0.3" />
        </g>

        {/* The pen-tool bezier being drawn */}
        <g className="text-accent">
          <path
            d="M120 430 C 200 250, 300 250, 340 340 S 470 470, 500 300"
            className="anim-draw"
            style={{ "--len": 1400 } as CSSProperties}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* control-handle lines */}
          <g className="text-inverse-foreground/30" stroke="currentColor" strokeWidth="1">
            <line x1="120" y1="430" x2="200" y2="250" />
            <line x1="340" y1="340" x2="470" y2="470" />
          </g>
          {/* anchor points (squares) + handle dots */}
          <g>
            <rect
              x="112"
              y="422"
              width="16"
              height="16"
              className="fill-background"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="332"
              y="332"
              width="16"
              height="16"
              className="fill-background"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="492"
              y="292"
              width="16"
              height="16"
              className="fill-background"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="200" cy="250" r="5" fill="currentColor" />
            <circle cx="470" cy="470" r="5" fill="currentColor" />
          </g>
        </g>

        {/* Floating primitives */}
        <g className="anim-float text-inverse-foreground/40">
          <path
            d="M300 96 L326 142 L274 142 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
        <circle cx="200" cy="470" r="10" className="anim-float-slow fill-accent" />
      </svg>
    </div>
  );
}
