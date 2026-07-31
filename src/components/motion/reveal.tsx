"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";

import { revealVariants, staggerContainerVariants, transitions } from "@/design-system/motion";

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
