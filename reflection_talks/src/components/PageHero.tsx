import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { river, type Photo } from '../data/content'
import { stopTransition } from '../lib/useRiverNavigate'
import Portrait from './Portrait'

type PageHeroProps = {
  title: string
  image: Photo
  children?: ReactNode
}

// First screen of the inner pages: the evening, with Sabina's photo on the right.
// The photo carries the same transition name as on the river, so the one you clicked grows into it.
export default function PageHero({ title, image, children }: PageHeroProps) {
  const { pathname } = useLocation()
  const stop = river.find((s) => s.to === pathname)

  return (
    <section className="page-hero dark" data-tone="dark" data-dock-hide="0.25">
      <div className="container page-hero__grid">
        <div className="page-hero__copy reveal">
          <h1 className="page-hero__title">{title}</h1>
          {children}
        </div>
        <Portrait
          photo={image}
          className="page-hero__portrait"
          style={stop ? { viewTransitionName: stopTransition(stop.key) } : undefined}
        />
      </div>
    </section>
  )
}
