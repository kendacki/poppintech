import { forwardRef } from 'react'
import { useReducedMotion, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { press } from '../motion'
import { Icon } from './Icon'

const MotionLink = motion.create(Link)

type Size = 'sm' | 'md' | 'lg'
type Variant = 'primary' | 'secondary'

type Props = {
  variant?: Variant
  size?: Size
  href?: string
  to?: string
  icon?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  busy?: boolean
  lockWidth?: number
  children: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  {
    variant = 'primary',
    size = 'md',
    href,
    to,
    icon = false,
    type = 'button',
    disabled = false,
    busy = false,
    lockWidth,
    children,
    onClick,
  },
  ref,
) {
  const reduce = useReducedMotion()
  const className = `btn btn-${variant} btn-${size}`
  const tap = reduce || disabled || busy ? undefined : press
  const style = lockWidth ? { width: lockWidth } : undefined
  const content = (
    <>
      {children}
      {icon ? <Icon name="arrow" size={size === 'sm' ? 'sm' : 'md'} /> : null}
    </>
  )

  if (to) {
    return (
      <MotionLink to={to} className={className} style={style} whileTap={tap} onClick={onClick}>
        {content}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={className} style={style} whileTap={tap} onClick={onClick}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={className}
      style={style}
      whileTap={tap}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      onClick={onClick}
    >
      {content}
    </motion.button>
  )
})
