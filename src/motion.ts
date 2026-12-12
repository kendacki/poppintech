import type { Variants } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const

const quiet: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
}

export function pick(reduce: boolean | null, variant: Variants): Variants {
  return reduce ? quiet : variant
}

export function group(reduce: boolean | null, step = 0.08): Variants {
  if (reduce) return { hidden: {}, show: {} }
  return {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: 0.02 } },
  }
}

export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease } },
}

export const lineUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease, staggerChildren: 0.14 },
  },
}

export const lineSide: Variants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
}

export const specIn: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease } },
}

export const riseSoft: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

export const fromLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, ease } },
}

export const fromRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, ease } },
}

export const mediaIn: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease, delay: 0.12 } },
}

export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.72 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease } },
}

export const card: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, staggerChildren: 0.08 },
  },
}

export const sayCard: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.92, rotate: -1.2 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.75, ease, staggerChildren: 0.1 },
  },
  hover: { y: -10, scale: 1.02, transition: { duration: 0.4, ease } },
}

export const sayCardAlt: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.92, rotate: 1.2 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.75, ease, staggerChildren: 0.1 },
  },
  hover: { y: -10, scale: 1.02, transition: { duration: 0.4, ease } },
}

export const sayPhoto: Variants = {
  hidden: { scale: 1.2, opacity: 0.65 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.1, ease } },
}

export const sayStars: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

export const sayStar: Variants = {
  hidden: { opacity: 0, scale: 0.2, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease } },
}

export const sayLine: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export const servePhotoLeft: Variants = {
  hidden: { opacity: 0, x: -56, y: 28, scale: 0.92, rotate: -1.5 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.9, ease },
  },
  hover: { y: -10, scale: 1.02, transition: { duration: 0.4, ease } },
}

export const servePhotoRight: Variants = {
  hidden: { opacity: 0, x: 56, y: 28, scale: 0.92, rotate: 1.5 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.9, ease },
  },
  hover: { y: -10, scale: 1.02, transition: { duration: 0.4, ease } },
}

export const serveImage: Variants = {
  hidden: { scale: 1.18, opacity: 0.7 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.25, ease } },
  hover: { scale: 1.07, transition: { duration: 0.85, ease } },
}

export const serveStory: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease, staggerChildren: 0.12 },
  },
  hover: { y: -10, transition: { duration: 0.4, ease } },
}

export const serveStoryAlt: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.94, x: 24 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    x: 0,
    transition: { duration: 0.85, ease, staggerChildren: 0.12 },
  },
  hover: { y: -10, transition: { duration: 0.4, ease } },
}

export const stepListen: Variants = {
  hidden: { opacity: 0, scale: 0.9, rotate: -3 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease, staggerChildren: 0.12 },
  },
}

export const stepAdvise: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease, staggerChildren: 0.12 },
  },
}

export const stepQuote: Variants = {
  hidden: { opacity: 0, x: 56, rotate: 2 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.8, ease, staggerChildren: 0.12 },
  },
}

export const stepDeliver: Variants = {
  hidden: { opacity: 0, y: 64, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease, staggerChildren: 0.1 },
  },
}

export const copyListen: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

export const copyAdvise: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
}

export const copyQuote: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
}

export const copyDeliver: Variants = {
  hidden: { opacity: 0, scale: 0.86 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease } },
}

export const word: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
}

export const mark: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
}

export const clip: Variants = {
  hidden: {},
  show: { transition: { duration: 0.01 } },
}

export const stagger = group(false, 0.08)

export const press = { scale: 0.98 }

export const shake = {
  x: [0, -4, 4, -3, 3, 0],
  transition: { duration: 0.4, ease: 'easeInOut' as const },
}

export function enter(reduce: boolean | null) {
  return pick(reduce, rise)
}

export function fadeIn(reduce: boolean | null) {
  return pick(reduce, fade)
}

export const view = { once: true, amount: 0.25 } as const
