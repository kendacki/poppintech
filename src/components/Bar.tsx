import { useEffect, useRef, useState } from 'react'
import { useReducedMotion, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { fade, group, pick } from '../motion'
import { Button } from './Button'
import { Icon } from './Icon'

const links = [
  { href: '/#supply', label: 'Services' },
  { href: '/#clients', label: 'Clients' },
  { href: '/#reviews', label: 'What our clients say' },
  { href: '/#partners', label: 'Partners' },
]

export function Bar() {
  const reduce = useReducedMotion()
  const barRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [moving, setMoving] = useState(false)
  const location = useLocation()
  const docked = location.pathname === '/'

  useEffect(() => {
    if (docked) return
    const bar = barRef.current
    if (!bar) return
    let frame = 0
    let timer = 0
    const update = () => {
      const hero = document.querySelector('.hero')
      const headerBottom = bar.getBoundingClientRect().bottom
      const onHero = Boolean(hero && hero.getBoundingClientRect().bottom > headerBottom)
      setScrolled(!onHero)
    }
    const onScroll = () => {
      setMoving(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setMoving(false), 220)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [docked])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const goToOrder = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault()
    setOpen(false)
    const target = document.getElementById('brief')
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      if (location.hash !== '#brief') {
        window.history.pushState(null, '', '/#brief')
      }
      return
    }
    window.location.assign('/#brief')
  }

  return (
    <motion.header
      ref={barRef}
      className={docked ? 'bar bar-docked' : 'bar'}
      data-scrolled={!docked && scrolled ? 'true' : 'false'}
      data-moving={!docked && moving ? 'true' : 'false'}
      aria-hidden={!docked && moving}
      initial={reduce ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: moving ? 0 : 1, y: 0 }}
      transition={{ duration: reduce ? 0.01 : moving ? 0.05 : 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container bar-inner">
        <Link to="/" className="logo-link" aria-label="Poppintech Procurement">
          <img src="/brand/logo-lockup.png?v=cart" alt="" />
        </Link>
        <motion.nav
          className="bar-links"
          aria-label="Primary"
          variants={group(reduce, 0.06)}
          initial="hidden"
          animate="show"
        >
          {links.map((link) => (
            <motion.a key={link.href} href={link.href} variants={pick(reduce, fade)}>
              {link.label}
            </motion.a>
          ))}
        </motion.nav>
        <div className="bar-actions">
          <span className="bar-order">
            <Button href="/#brief" size="md" onClick={goToOrder}>
              Order Now
            </Button>
          </span>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-panel"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'closeCircle' : 'menu'} />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      {open ? (
        <motion.div
          id="mobile-panel"
          className="panel"
          variants={group(reduce, 0.05)}
          initial="hidden"
          animate="show"
        >
          {links.map((link) => (
            <motion.a key={link.href} href={link.href} variants={pick(reduce, fade)}>
              {link.label}
            </motion.a>
          ))}
          <motion.div variants={pick(reduce, fade)}>
            <Button href="/#brief" size="md" onClick={goToOrder}>
              Order Now
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </motion.header>
  )
}
