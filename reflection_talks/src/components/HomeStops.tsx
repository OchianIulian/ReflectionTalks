import { useGSAP } from '@gsap/react'
import { useRef, type CSSProperties } from 'react'
import { river } from '../data/content'
import { gsap, reducedMotion, revealLines } from '../lib/motion'
import { stopTransition } from '../lib/useRiverNavigate'
import PhotoImg from './PhotoImg'
import RiverLink from './RiverLink'

// In the wide cards the photos are cropped as a landscape: these keep each face in the frame.
const CARD_CROP: Record<string, { focus: string; zoom: number }> = {
  story: { focus: '50% 40%', zoom: 1.15 },
  gifts: { focus: '55% 40%', zoom: 1.2 },
  destiny: { focus: '52% 46%', zoom: 1.15 },
  community: { focus: '42% 34%', zoom: 1.3 },
}

// The four stops as four big cards, with the river flowing between them.
export default function HomeStops() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || reducedMotion()) return
      root.querySelectorAll('[data-lines]').forEach((el) => revealLines(el))
      // the river flows down between the cards as you scroll past them (the page is never held)
      gsap.fromTo(
        '.stops__river',
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: '.stops__grid', start: 'top 75%', end: 'bottom 75%', scrub: 0.6 },
        },
      )
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} className="stops" id="river">
      <div className="container">
        <header className="stops__head">
          <h2 className="h2" data-lines>
            Where would you like to begin?
          </h2>
          <p className="lead reveal">Follow the river, and stop wherever you feel the pull.</p>
        </header>

        <div className="stops__grid">
          <svg className="stops__river" viewBox="0 0 80 1000" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M40 0 C 72 110, 8 230, 40 340 S 72 560, 40 670 S 8 890, 40 1000"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {river.map((stop, i) => {
            const name = stopTransition(stop.key)
            return (
              <RiverLink
                key={stop.key}
                to={stop.to}
                morph={name}
                className="door reveal"
                style={{ transitionDelay: `${(i % 2) * 120}ms` } as CSSProperties}
              >
                <div className="door__photo" data-morph={name}>
                  <PhotoImg photo={{ ...stop.image, ...CARD_CROP[stop.key] }} lazy />
                </div>
                <div className="door__body">
                  <p className="door__meta">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {stop.meta}
                  </p>
                  <h3 className="door__title">{stop.title}</h3>
                  <p className="door__line">{stop.line}</p>
                  <span className="door__go">
                    Follow this path
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h13M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </RiverLink>
            )
          })}
        </div>
      </div>
    </section>
  )
}
