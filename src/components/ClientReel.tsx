import { useReducedMotion } from 'framer-motion'

export type ClientSlide = {
  label: string
  line: string
  src: string
  alt: string
}

export function ClientReel({ items }: { items: ClientSlide[] }) {
  const reduce = useReducedMotion()
  const sets = reduce ? [items] : [items, items]

  return (
    <div className={reduce ? 'reel is-still' : 'reel'} aria-label="Who we serve">
      <div className="reel-track">
        {sets.map((set, copy) => (
          <div className="reel-set" key={copy} aria-hidden={copy > 0 ? true : undefined} inert={copy > 0 ? true : undefined}>
            {set.map((item) => (
              <article className="reel-card" key={`${copy}-${item.label}`}>
                <img src={item.src} alt={copy === 0 ? item.alt : ''} width={840} height={1120} />
                <div className="reel-copy">
                  <h3 className="reel-label">{item.label}</h3>
                  <p>{item.line}</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
