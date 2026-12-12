import { useReducedMotion, motion } from 'framer-motion'
import { fade, group, lineUp, pick, riseSoft, view } from '../motion'
import { Button } from '../components/Button'
import { Shell } from '../components/Shell'

export function NotFound() {
  const reduce = useReducedMotion()

  return (
    <Shell>
      <main className="missing">
        <motion.div
          className="container missing-inner"
          variants={group(reduce, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h1 className="title" variants={pick(reduce, lineUp)}>
            This address is empty.
          </motion.h1>
          <motion.p className="support" variants={pick(reduce, fade)}>
            You can still reach what we supply, who we serve, and the form from the menu.
          </motion.p>
          <motion.div variants={pick(reduce, riseSoft)}>
            <Button to="/" size="md">
              Return home
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </Shell>
  )
}
