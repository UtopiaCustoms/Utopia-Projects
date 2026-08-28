"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { useRef } from "react";

import {
  heroItemVariants,
  heroSequenceVariants,
  maskRevealVariants,
  revealVariants,
  staggerContainerVariants,
  transitions,
} from "@/design-system/motion";
import { cn } from "@/lib/cn";

type MotionDivProps = ComponentProps<typeof motion.div>;

export function Reveal({ children, ...props }: MotionDivProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={shouldReduceMotion ? undefined : revealVariants}
      transition={shouldReduceMotion ? { duration: 0 } : transitions.deliberate}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, ...props }: MotionDivProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={shouldReduceMotion ? undefined : staggerContainerVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export const MotionItem = motion.div;

/**
 * Masked reveal — the child rises into view from beneath a clipped edge.
 * Falls back to a static, fully-visible element under reduced motion.
 */
export function MaskReveal({
  children,
  className,
  as = "div",
  once = true,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
  once?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const Wrapper = as === "span" ? "span" : "div";

  if (shouldReduceMotion) {
    return <Wrapper className={className}>{children}</Wrapper>;
  }

  return (
    <Wrapper className={className} style={{ overflow: "hidden", display: "block" }}>
      <motion.span
        style={{ display: "block", willChange: "transform" }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.6 }}
        variants={maskRevealVariants}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}

/**
 * Hero load sequence — orchestrates its children on mount (not on scroll) so
 * the first paint animates in a coordinated cascade.
 */
export function HeroSequence({ children, ...props }: MotionDivProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      variants={shouldReduceMotion ? undefined : heroSequenceVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({ children, ...props }: MotionDivProps) {
  return (
    <motion.div variants={heroItemVariants} {...props}>
      {children}
    </motion.div>
  );
}

/**
 * A single masked headline line for use *inside* <HeroSequence>. It inherits
 * the sequence's hidden/visible state (no local initial/animate) so each line
 * rises from beneath the clip in staggered order on first paint.
 */
export function HeroMaskLine({ children, className }: { children: ReactNode; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={cn("block", className)}>{children}</span>;
  }

  return (
    <span className={cn("block overflow-hidden pb-[0.18em] pr-[0.08em]", className)}>
      <motion.span
        className="block"
        style={{ willChange: "transform" }}
        variants={maskRevealVariants}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Subtle scroll-linked vertical drift for hero/section media. GPU-only
 * (transform), and disabled entirely under reduced motion.
 */
export function ParallaxMedia({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, willChange: "transform" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
