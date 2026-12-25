import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { brand, images, landscape, welcome } from '../data/content'
import { reducedMotion, revealLines } from '../lib/motion'
import Portrait from './Portrait'
import RiverLink from './RiverLink'

const RIVER = { src: landscape.src, alt: 'A river valley at sunset', focus: '56% 62%' }

// Sabina's three questions, all on screen at once, then her answer in the light.
// Plain scrolling: nothing holds the page, the next thing is always in sight.
export default function HomeQuestions() {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!rootRef.current || reducedMotion()) return
      rootRef.current.querySelectorAll('[data-lines]').forEach((el) => revealLines(el))
    },
    { scope: rootRef },
  )

  return (
    <div ref={rootRef}>
      <section className="asks dark" id="questions" data-tone="dark">
        <div className="container asks__grid">
          <Portrait photo={RIVER} lazy className="asks__photo reveal" />
          <div className="asks__body">
            <p className="asks__label reveal">Three questions to begin with</p>
            <ol className="asks__list">
              {welcome.questions.map((question, i) => (
                <li key={question} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="asks__num">{String(i + 1).padStart(2, '0')}</span>
                  <p className="asks__q" data-lines>
                    {question}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="answer">
        <div className="container answer__grid">
          <Portrait photo={images.welcome} lazy className="answer__portrait reveal" />
          <div className="answer__body">
            <p className="answer__label reveal">From Sabina</p>
            <blockquote className="answer__quote" data-lines>
              {welcome.answer.join(' ')}
            </blockquote>
            <p className="answer__note reveal">You are ready. For sure! See you on the inside.</p>
            <div className="answer__ways reveal">
              <span>What you can expect</span>
              <ul>
                {welcome.ways.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="answer__sign reveal">
              <img src={images.signature} alt={brand.person} />
              <RiverLink to="/story" className="link">
                Read my story
              </RiverLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
