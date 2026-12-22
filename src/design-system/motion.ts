import type { MotionProps, Transition, Variants } from 'framer-motion';

export const MOTION_DURATION = {
  fast: 0.15,
  base: 0.18,
} as const;

export const MOTION_EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const pageTransition: Transition = {
  duration: MOTION_DURATION.fast,
  ease: MOTION_EASE_OUT,
};

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
};

export const fadeInViewProps: MotionProps = {
  initial: { opacity: 0, y: 4 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: {
    duration: MOTION_DURATION.base,
    ease: MOTION_EASE_OUT,
  },
};
