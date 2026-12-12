import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

type StatFigureProps = {
  value: number
  suffix?: string
  className?: string
}

function formatValue(n: number) {
  return n.toLocaleString('en-GB')
}

export function StatFigure({ value, suffix = '', className }: StatFigureProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setShown(value)
      return
    }

    let cancelled = false
    let timer = 0
    const started = performance.now()
    const scrambleMs = 920
    const digits = Math.max(1, String(Math.floor(value)).length)
    const min = digits === 1 ? 0 : 10 ** (digits - 1)
    const max = 10 ** digits - 1

    const tick = () => {
      if (cancelled) return
      const elapsed = performance.now() - started
      if (elapsed >= scrambleMs) {
        setShown(value)
        return
      }
      setShown(Math.floor(min + Math.random() * (max - min + 1)))
      timer = window.setTimeout(tick, 28 + Math.random() * 18)
    }

    tick()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [inView, reduce, value])

  return (
    <p ref={ref} className={className}>
      {formatValue(shown)}
      {suffix}
    </p>
  )
}
