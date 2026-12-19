import { useReducedMotion, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { fade, group, lineSide, mark, pick, view } from '../motion'

export function Footer() {
  const reduce = useReducedMotion()

  return (
    <footer className="footer">
      <div className="footer-scene">
        <img src="/assets/photo/serve-road.png?v=road1" alt="" width={1280} height={720} />
      </div>
      <motion.div
        className="container footer-top"
        variants={group(reduce, 0.12)}
        initial="hidden"
        whileInView="show"
        viewport={view}
      >
        <motion.div className="footer-cols" variants={pick(reduce, lineSide)}>
          <nav className="footer-col" aria-label="Buying">
            <p className="footer-label">Buying</p>
            <a href="/#steps">How buying works</a>
            <a href="/#brief">Request a quote</a>
          </nav>
          <nav className="footer-col" aria-label="Company">
            <p className="footer-label">Company</p>
            <a href="/#reviews">What our clients say</a>
            <Link to="/privacy">Privacy</Link>
          </nav>
        </motion.div>
      </motion.div>
      <motion.a className="footer-email" href="mailto:procurement@poppintechs.com" variants={pick(reduce, fade)}>
        <Icon name="mail" size="sm" />
        procurement@poppintechs.com
      </motion.a>
      <motion.p
        className="wordmark"
        variants={pick(reduce, mark)}
        initial="hidden"
        whileInView="show"
        viewport={view}
      >
        Poppintech
      </motion.p>
    </footer>
  )
}
