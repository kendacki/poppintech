import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { view } from '../motion'

export function PhotoFrame({
  src,
  className,
  label = true,
  ratio,
  variants,
}: {
  src: string
  className?: string
  label?: boolean
  ratio?: 'hero'
  variants?: Variants
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      className={`photo-frame ${ratio === 'hero' ? 'photo-hero' : ''} ${className ?? ''}`}
      variants={variants}
      initial={variants ? 'hidden' : undefined}
      whileInView={variants ? 'show' : undefined}
      viewport={variants ? view : undefined}
    >
      {failed ? null : (
        <img
          src={src}
          alt=""
          className="frame-media"
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {failed && label ? <p className="photo-fallback">Image unavailable.</p> : null}
    </motion.div>
  )
}
