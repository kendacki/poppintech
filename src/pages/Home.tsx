import { useReducedMotion, motion } from 'framer-motion'
import {
  card,
  clip,
  copyAdvise,
  copyDeliver,
  copyListen,
  copyQuote,
  fade,
  group,
  lineSide,
  lineUp,
  pick,
  riseSoft,
  sayCard,
  sayCardAlt,
  sayLine,
  sayPhoto,
  sayStar,
  sayStars,
  serveImage,
  servePhotoLeft,
  servePhotoRight,
  serveStory,
  serveStoryAlt,
  specIn,
  stepAdvise,
  stepDeliver,
  stepListen,
  stepQuote,
  view,
  word,
} from '../motion'
import { BriefForm } from '../components/BriefForm'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { Shell } from '../components/Shell'
import { StatFigure } from '../components/StatFigure'
import { SupplyReel } from '../components/SupplyReel'

const steps: {
  title: string
  body: string
  src: string
  alt: string
  motion: 'listen' | 'advise' | 'quote' | 'deliver'
  tone?: 'green' | 'photo'
}[] = [
  {
    title: 'We listen',
    body: 'Tell us the work, what you prefer, and the budget you have in mind.',
    src: '/assets/photo/step-listen.jpg?v=cast3',
    alt: 'A woman with twisted hair in a blue vest and white shirt, listening through a green earpiece beside a laptop',
    motion: 'listen',
  },
  {
    title: 'We Advise',
    body: 'We recommend equipment that fits your software and your team.',
    src: '/assets/photo/step-advise.jpg?v=cast2',
    alt: 'A man with glasses and a beard in a blue shirt, explaining from a tablet',
    motion: 'advise',
    tone: 'green',
  },
  {
    title: 'Create Quote',
    body: 'You receive a clear quotation you can rely on, before payment.',
    src: '/assets/photo/step-quote.jpg?v=cast3',
    alt: 'A woman with a bob in a green shirt, writing in a blue folder',
    motion: 'quote',
    tone: 'photo',
  },
  {
    title: 'Prompt Delivery',
    body: 'We purchase, check the items, and follow them until they reach you.',
    src: '/assets/photo/step-deliver.jpg?v=cast2',
    alt: 'A young man in a green jacket handing over a closed laptop',
    motion: 'deliver',
  },
]

const stepEnter = {
  listen: stepListen,
  advise: stepAdvise,
  quote: stepQuote,
  deliver: stepDeliver,
}

const copyEnter = {
  listen: copyListen,
  advise: copyAdvise,
  quote: copyQuote,
  deliver: copyDeliver,
}

const computers = [
  {
    name: 'Laptop',
    src: '/assets/photo/supply-laptop.png?v=supply1',
    alt: 'A silver laptop, open, in a three-quarter view',
  },
  {
    name: 'MacBook',
    src: '/assets/photo/supply-macbook.png?v=supply2',
    alt: 'A space-gray MacBook seen from above, with a black keyboard',
  },
  {
    name: 'Monitor',
    src: '/assets/photo/supply-monitor.png?v=supply1',
    alt: 'A slim silver monitor on a matching stand',
  },
  {
    name: 'Tablet',
    src: '/assets/photo/supply-tablet.png?v=supply2',
    alt: 'A large silver tablet facing the viewer',
  },
  {
    name: 'Desktop',
    src: '/assets/photo/supply-desktop.png?v=supply2',
    alt: 'A compact silver desktop computer',
  },
]

const gadgets = [
  {
    name: 'Phone',
    src: '/assets/photo/supply-phone.png?v=supply1',
    alt: 'A silver phone seen from the back',
  },
  {
    name: 'Headphones',
    src: '/assets/photo/supply-headphones.png?v=supply1',
    alt: 'White over-ear headphones',
  },
  {
    name: 'Printer',
    src: '/assets/photo/supply-printer.png?v=supply1',
    alt: 'A compact white office printer with the paper tray open',
  },
  {
    name: 'Keyboard',
    src: '/assets/photo/supply-keyboard.png?v=supply2',
    alt: 'A slim white wireless keyboard',
  },
  {
    name: 'Mouse',
    src: '/assets/photo/supply-mouse.png?v=supply2',
    alt: 'A white wireless mouse',
  },
]

const reviews = [
  {
    name: 'Adaeze Okonkwo',
    role: 'School administrator, Enugu',
    photo: '/assets/photo/review-adaeze.jpg?v=say1',
    avatar: '/assets/photo/review-adaeze-avatar.jpg?v=say3',
    quote:
      'The laptops arrived together, and they were the exact models we agreed on. We did not have to start chasing the supplier.',
  },
  {
    name: 'Ibrahim Suleiman',
    role: 'Clinic manager, Kano',
    photo: '/assets/photo/review-ibrahim.jpg?v=say1',
    avatar: '/assets/photo/review-ibrahim-avatar.jpg?v=say3',
    quote:
      'The desktops and printers matched each room, and the quotation was clear before we made payment.',
  },
  {
    name: 'Ama Serwaa',
    role: 'Office lead, Accra',
    photo: '/assets/photo/review-ama.jpg?v=say1',
    avatar: '/assets/photo/review-ama-avatar.jpg?v=say3',
    quote:
      'We were setting up a new floor and needed machines and accessories. The list, the price, and the delivery all stayed in one conversation.',
  },
  {
    name: 'Tunde Adebayo',
    role: 'Founder, Lagos',
    photo: '/assets/photo/review-tunde.jpg?v=say1',
    avatar: '/assets/photo/review-tunde-avatar.jpg?v=say3',
    quote:
      'I needed a few laptops and phones for the team. The advice on what to buy saved us from placing a second order.',
  },
]

const stats: { value: number; suffix?: string; label: string }[] = [
  { value: 340, label: 'Orders delivered' },
  { value: 68, label: 'Clients served' },
  { value: 97, suffix: '%', label: 'On-time delivery' },
  { value: 1840, label: 'Items sourced' },
]

const watchWords = 'Your technology procurement partner.'.split(' ')

const partners = [
  { src: '/assets/partners/client-mixta.png?v=c2', alt: 'Mixta Africa' },
  { src: '/assets/partners/client-uridium.png?v=c2', alt: 'Uridium Technologies' },
  { src: '/assets/partners/client-inq.png?v=c2', alt: 'inq.' },
  { src: '/assets/partners/client-avitech.png?v=c2', alt: 'AviTech' },
  { src: '/assets/partners/client-aviat.png?v=c2', alt: 'Aviat Networks' },
  { src: '/assets/partners/client-sahara.png?v=c2', alt: 'Sahara Group' },
]

export function Home() {
  const reduce = useReducedMotion()

  return (
    <Shell>
      <main id="top">
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <img src="/assets/photo/hero-bg.webp?v=sky4k" alt="" />
          </div>
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              variants={group(reduce, 0.12)}
              initial="hidden"
              animate="show"
            >
              <h1>
                <motion.span className="line" variants={pick(reduce, clip)}>
                  <motion.span className="line-inner" variants={pick(reduce, lineUp)}>
                    <span className="purchase">The</span>
                  </motion.span>
                </motion.span>
                <motion.span className="line" variants={pick(reduce, clip)}>
                  <motion.span className="line-inner" variants={pick(reduce, lineSide)}>
                    <span className="purchase">right technology</span>
                  </motion.span>
                </motion.span>
                <motion.span className="line" variants={pick(reduce, clip)}>
                  <motion.span className="line-inner" variants={pick(reduce, lineUp)}>
                    <motion.span className="spec" variants={pick(reduce, specIn)}>
                      <span className="hero-green">delivered</span><span className="purchase">.</span>
                    </motion.span>
                  </motion.span>
                </motion.span>
              </h1>
              <motion.p className="support hero-support" variants={pick(reduce, fade)}>
                We source laptops, phones, and office equipment for businesses and individuals across Nigeria, send a clear quotation, and we will deliver them to you.
              </motion.p>
              <motion.div className="btn-row" variants={pick(reduce, riseSoft)}>
                <Button href="#brief" size="lg" icon>
                  Request a quote
                </Button>
                <Button href="#supply" size="lg" variant="secondary">
                  What we supply
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="steps" className="band process-band">
          <div className="container">
            <div className="process-head">
              <div>
                <h2>From your need to delivery</h2>
                <p>
                  You tell us the need. We advise on the equipment, send a clear quotation, and stay with the order until it is delivered.
                </p>
              </div>
            </div>
            <motion.div
              className="process-grid"
              variants={group(reduce, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              {steps.map((step) => (
                <motion.article
                  key={step.title}
                  className={step.tone ? `process-card is-${step.motion} is-${step.tone}` : `process-card is-${step.motion}`}
                  variants={pick(reduce, stepEnter[step.motion])}
                >
                  <img src={step.src} alt={step.alt} width={864} height={864} />
                  <motion.div className="process-copy" variants={pick(reduce, copyEnter[step.motion])}>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </motion.div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="supply" className="band supply-band">
          <div className="container">
            <BandHead
              title="What we supply"
              support="We supply individuals and offices. From laptops and networking equipment to printers and phones: one item, or a bulk order for the whole office."
            />
          </div>
          <SupplyReel items={computers} />
          <SupplyReel items={gadgets} reverse />
        </section>

        <section id="clients" className="band serve-band">
          <div className="container">
            <BandHead
              title="Who we serve"
              support="We supply individuals, organisations, and offices. One laptop for yourself, a bulk order for an organisation, or an upgrade for the whole office."
            />
            <motion.div
              className="serve-board"
              variants={group(reduce, 0.16)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.figure
                className="serve-visual is-individual"
                variants={pick(reduce, servePhotoLeft)}
                whileHover={reduce ? undefined : 'hover'}
              >
                <motion.video
                  src="/assets/photo/serve-individual.mp4?v=ind4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="A person in a blue shirt"
                  variants={pick(reduce, serveImage)}
                  whileHover={reduce ? undefined : 'hover'}
                />
              </motion.figure>
              <motion.article
                className="serve-story is-raised"
                variants={pick(reduce, serveStory)}
                whileHover={reduce ? undefined : 'hover'}
              >
                <motion.h3 variants={pick(reduce, riseSoft)}>Individuals</motion.h3>
                <motion.p variants={pick(reduce, riseSoft)}>
                  You are not an insignificant order. Whether you need a laptop for work, or a reliable phone, or a few devices you've been wanting to upgrade. We listen and will provide a clear quote, and proceed with delivering it in a prompt manner.
                </motion.p>
              </motion.article>
              <motion.article
                className="serve-story is-raised is-green"
                variants={pick(reduce, serveStoryAlt)}
                whileHover={reduce ? undefined : 'hover'}
              >
                <motion.h3 variants={pick(reduce, riseSoft)}>Offices and organisations</motion.h3>
                <motion.p variants={pick(reduce, riseSoft)}>
                  Behind every list is a team eager to begin work. An upgrade for coworkers, or a large order for a school, hospital, or company. You will receive a single, straightforward quotation, and we will stick to it until everything is delivered.
                </motion.p>
              </motion.article>
              <motion.figure
                className="serve-visual is-office"
                variants={pick(reduce, servePhotoRight)}
                whileHover={reduce ? undefined : 'hover'}
              >
                <motion.video
                  src="/assets/photo/serve-office.mp4?v=off3"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Two people working at an office desk"
                  variants={pick(reduce, serveImage)}
                  whileHover={reduce ? undefined : 'hover'}
                />
              </motion.figure>
            </motion.div>
          </div>
        </section>

        <section id="reviews" className="band reviews-band">
          <div className="container">
            <BandHead title="What our clients say" />
            <motion.div
              className="reviews"
              variants={group(reduce, 0.16)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
            >
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  className="say-card"
                  variants={pick(reduce, index % 2 === 0 ? sayCard : sayCardAlt)}
                  whileHover={reduce ? undefined : 'hover'}
                >
                  <div className="say-photo-frame">
                    <motion.img
                      className="say-photo"
                      src={review.photo}
                      alt=""
                      width={640}
                      height={480}
                      variants={pick(reduce, sayPhoto)}
                    />
                  </div>
                  <div className="say-body">
                    <motion.div
                      className="stars"
                      role="img"
                      aria-label="5 out of 5"
                      variants={pick(reduce, sayStars)}
                    >
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <motion.span key={starIndex} variants={pick(reduce, sayStar)}>
                          <Icon name="star" size="sm" />
                        </motion.span>
                      ))}
                    </motion.div>
                    <motion.p className="say-quote" variants={pick(reduce, sayLine)}>
                      {review.quote}
                    </motion.p>
                    <motion.div className="say-person" variants={pick(reduce, sayLine)}>
                      <img src={review.avatar} alt="" width={44} height={44} />
                      <div>
                        <h3 className="say-name">{review.name}</h3>
                        <p className="say-role">{review.role}</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="glass-stage is-marks">
          <div className="glass-panel">
        <section id="partners" className="band">
          <div className="container">
            <BandHead
              title="Some previous clients"
              support="Organisations we have supplied, from one laptop to a full office order."
            />
            <motion.div
              className="partner-grid"
              variants={group(reduce, 0.05)}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              {partners.map((partner) => (
                <PartnerMark key={partner.src} src={partner.src} alt={partner.alt} />
              ))}
            </motion.div>
          </div>
        </section>
          </div>
        </div>

        <section className="band stay-band" id="why-stay" aria-label="Results">
          <div className="container stay-wrap">
            <div className="stay-lockup">
              <motion.p
                className="watchword"
                variants={group(reduce, 0.045)}
                initial="hidden"
                whileInView="show"
                viewport={view}
              >
                {watchWords.map((token, index) => (
                  <motion.span key={token} className="watch-word" variants={pick(reduce, word)}>
                    {token}
                    {index < watchWords.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                ))}
              </motion.p>
              <Reveal kind="fade">
                <p className="slogan">Clear advice, a readable quotation, and delivery you can follow until it arrives.</p>
              </Reveal>
            </div>

            <motion.div
              className="ledger"
              variants={group(reduce, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} className="stat" variants={pick(reduce, card)}>
                  <StatFigure
                    className="stat-figure"
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                  <motion.p className="stat-label" variants={pick(reduce, fade)}>
                    {stat.label}
                  </motion.p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="brief" className="band order-band">
          <div className="container brief-wrap">
            <Reveal kind="fade">
              <BriefForm />
            </Reveal>
          </div>
        </section>
      </main>
    </Shell>
  )
}

function BandHead({
  title,
  support,
  eyebrow,
}: {
  title: string
  support?: string
  eyebrow?: string
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="band-head"
      variants={group(reduce, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={view}
    >
      {eyebrow ? (
        <motion.p className="eyebrow" variants={pick(reduce, lineSide)}>
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2 className="title" variants={pick(reduce, lineUp)}>
        {title}
      </motion.h2>
      {support ? (
        <motion.p className="support" variants={pick(reduce, fade)}>
          {support}
        </motion.p>
      ) : null}
    </motion.div>
  )
}

function PartnerMark({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion()

  return (
    <motion.div className="partner-cell" variants={pick(reduce, fade)}>
      <img
        className="partner-logo"
        src={src}
        alt={alt}
        onError={(event) => {
          event.currentTarget.hidden = true
        }}
      />
    </motion.div>
  )
}
