import { useReducedMotion } from 'framer-motion'

export type SupplySlide = {
  name: string
  src: string
  alt: string
}

export function SupplyReel({
  items,
  reverse = false,
}: {
  items: SupplySlide[]
  reverse?: boolean
}) {
  const reduce = useReducedMotion()
  const filled = reduce ? items : Array.from({ length: 4 }, () => items).flat()
  const sets = reduce ? [filled] : [filled, filled]

  return (
    <div className={reverse ? 'supply-reel is-reverse' : 'supply-reel'}>
      <div className="supply-window">
        <div className={reduce ? 'supply-track is-still' : 'supply-track'}>
          {sets.map((set, copy) => (
            <div className="supply-set" key={copy} aria-hidden={copy > 0 ? true : undefined}>
              {set.map((item, index) => {
                const hidden = copy > 0 || index >= items.length
                return (
                  <article className="supply-card" key={`${copy}-${item.name}-${index}`} aria-hidden={hidden ? true : undefined}>
                    <h3>{item.name}</h3>
                    <img src={item.src} alt={hidden ? '' : item.alt} width={640} height={640} />
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
