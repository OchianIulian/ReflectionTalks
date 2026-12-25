import { useLocation } from 'react-router-dom'
import { landscape, river } from '../data/content'
import { stopTransition } from '../lib/useRiverNavigate'
import Portrait from './Portrait'
import RiverLink from './RiverLink'

// The end of every page is the start of the next one: you can walk the whole river page by page.
export default function NextStop() {
  const { pathname } = useLocation()
  const here = river.findIndex((s) => s.to === pathname)
  const next = here >= 0 ? river[here + 1] : undefined

  if (!next) {
    return (
      <section className="next next--home">
        <div className="container next__inner">
          <RiverLink to="/" className="next__card">
            <div className="next__thumb">
              <img src={landscape.small} alt="" />
            </div>
            <div>
              <p className="next__label">Back to the beginning</p>
              <p className="next__title">Return to your natural Self</p>
            </div>
          </RiverLink>
        </div>
      </section>
    )
  }

  return (
    <section className="next">
      <div className="container next__inner">
        <RiverLink to={next.to} morph={stopTransition(next.key)} className="next__card">
          <Portrait photo={next.image} lazy className="next__portrait" morph={stopTransition(next.key)} />
          <div>
            <p className="next__label">Next on the river</p>
            <p className="next__title">{next.title}</p>
            <p className="next__line">{next.line}</p>
          </div>
        </RiverLink>
      </div>
    </section>
  )
}
