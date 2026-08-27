import type { Transition, Variants } from "motion/react";

export const transitions = {
  quick: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  standard: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  deliberate: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
} satisfies Record<string, Transition>;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.deliberate },
};

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.standard },
};

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: { opacity: 1, scale: 1, transition: transitions.standard },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.09,
    },
  },
};

/* Cinematic ease used across the redesign's hero + masked reveals. */
export const cinematicEase = [0.16, 1, 0.3, 1] as const;

/* A masked reveal: content rises from beneath a clipped edge. */
export const maskRevealVariants: Variants = {
  hidden: { y: "115%" },
  visible: {
    y: "0%",
    transition: { duration: 0.9, ease: cinematicEase },
  },
};

/* Hero load sequence: nav → headline lines → copy → actions → media. */
export const heroSequenceVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.15,
      staggerChildren: 0.12,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: cinematicEase },
  },
};
