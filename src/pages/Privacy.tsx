import { useReducedMotion, motion } from 'framer-motion'
import { fade, group, lineUp, pick, view } from '../motion'
import { Shell } from '../components/Shell'

export function Privacy() {
  const reduce = useReducedMotion()

  return (
    <Shell>
      <main className="subpage privacy-page">
        <motion.div
          className="container prose"
          variants={group(reduce, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h1 className="title" variants={pick(reduce, lineUp)}>
            Privacy
          </motion.h1>
          <motion.p variants={pick(reduce, fade)}>
            Privacy protects us while we procure equipment for individuals and organisations. The details you send stay with your request, so we can quote and deliver. We do not sell them.
          </motion.p>
          <motion.p className="support" variants={pick(reduce, fade)}>
            If you want something deleted, use the email in the footer.
          </motion.p>
        </motion.div>
      </main>
    </Shell>
  )
}
