import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { brand, images, landscape, welcome } from '../data/content'
import { reducedMotion, revealLines } from '../lib/motion'
import Portrait from './Portrait'
import RiverCta from './RiverCta'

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
        <div className="container">
          <div className="answer__grid">
            <Portrait photo={images.welcome} lazy className="answer__portrait reveal" />
            <div className="answer__body">
              <blockquote className="answer__quote" data-lines>
                {welcome.answer.join(' ')}
              </blockquote>
              <p className="answer__note reveal">You are ready. For sure! See you on the inside.</p>
            </div>
          </div>

          {/* how she works, then her signature, like the end of a letter */}
          <div className="answer__close">
            {/* the four pillars of working with her, on a sheet of paper framed like her photos */}
            <div className="expect reveal">
              <div className="expect__sheet">
                <h3 className="expect__title">What you can expect</h3>
                <ul className="expect__pillars">
                  {welcome.ways.map((w, i) => (
                    <li key={w} className="reveal" style={{ transitionDelay: `${200 + i * 110}ms` }}>
                      {w}
                    </li>
                  ))}
                </ul>
                <p className="expect__line reveal">… {welcome.waysLine}</p>
              </div>
            </div>
            <img className="answer__signature reveal" src={images.signature} alt={brand.person} />
            <div className="reveal">
              <RiverCta to="/story">Read my story</RiverCta>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
