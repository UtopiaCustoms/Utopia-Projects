import type { Transition, Variants } from "motion/react";

export const transitions = {
  quick: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  standard: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  deliberate: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  cinematic: { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
} satisfies Record<string, Transition>;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.deliberate },
};

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.deliberate },
};

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: transitions.cinematic },
};

export const maskVariants: Variants = {
  hidden: { y: "112%", rotate: 1.5 },
  visible: { y: "0%", rotate: 0, transition: transitions.cinematic },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.12,
    },
  },
};
