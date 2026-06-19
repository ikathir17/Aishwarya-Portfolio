import type { Variants } from 'framer-motion';

export const fadeIn = (duration = 0.5): Variants => ({
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration, ease: 'easeOut' }
  }
});

export const fadeUp = (duration = 0.6, delay = 0): Variants => ({
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration, delay, ease: [0.25, 1, 0.5, 1] } // Decelerating cubic-bezier
  }
});

export const staggerContainer = (staggerChildren = 0.15, delayChildren = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

export const scaleUp = (duration = 0.5, delay = 0): Variants => ({
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration, delay, ease: 'easeOut' }
  }
});

export const slideIn = (direction: 'left' | 'right' | 'up' | 'down', duration = 0.6, delay = 0): Variants => ({
  hidden: {
    opacity: 0,
    x: direction === 'left' ? -50 : direction === 'right' ? 50 : 0,
    y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration, delay, ease: [0.25, 1, 0.5, 1] }
  }
});
