import { motion, useReducedMotion } from 'framer-motion'
import { enter, fadeIn, fromLeft, fromRight, mark, mediaIn, pick, view } from '../motion'

const kinds = {
  rise: enter,
  fade: fadeIn,
  fromLeft: (reduce: boolean | null) => pick(reduce, fromLeft),
  fromRight: (reduce: boolean | null) => pick(reduce, fromRight),
  media: (reduce: boolean | null) => pick(reduce, mediaIn),
  mark: (reduce: boolean | null) => pick(reduce, mark),
}

export function Reveal({
  children,
  className,
  delay = 0,
  kind = 'rise',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  kind?: keyof typeof kinds
}) {
  const reduce = useReducedMotion()
  const variants = kinds[kind](reduce)

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={view}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  )
}
