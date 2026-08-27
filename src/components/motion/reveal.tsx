"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { useRef } from "react";

import {
  maskVariants,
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
      viewport={{ once: true, amount: 0.18 }}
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
      viewport={{ once: true, amount: 0.12 }}
      variants={shouldReduceMotion ? undefined : staggerContainerVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={cn("block overflow-hidden pb-[0.08em]", className)}>
      <motion.span
        className="block origin-bottom-left"
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
        variants={shouldReduceMotion ? undefined : maskVariants}
        transition={shouldReduceMotion ? { duration: 0 } : { ...transitions.cinematic, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ParallaxMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div className="relative h-[108%] w-full" style={{ y: shouldReduceMotion ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}

export const MotionItem = motion.div;
