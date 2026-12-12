import { useReducedMotion, motion } from 'framer-motion'
import { fade, group, lineUp, pick, view } from '../motion'
import { Shell } from '../components/Shell'

export function Credits() {
  const reduce = useReducedMotion()

  return (
    <Shell>
      <main className="subpage">
        <motion.div
          className="container prose"
          variants={group(reduce, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h1 className="title" variants={pick(reduce, lineUp)}>
            Credits
          </motion.h1>
          <motion.p variants={pick(reduce, fade)}>
            <a className="text-link" href="https://www.svgrepo.com" target="_blank" rel="noreferrer">
              Icons from SVG Repo
            </a>
          </motion.p>
          <motion.p className="support" variants={pick(reduce, fade)}>
            Collection: ant-design-icon-library. License: MIT. Author: wangwenwang3.
          </motion.p>
          <motion.p className="support" variants={pick(reduce, fade)}>
            The photographs on this site were prepared for the page.
          </motion.p>
        </motion.div>
      </main>
    </Shell>
  )
}
