// First screen of Home: one wide landscape and an invitation to come in.
// No buttons and no portrait here: it only opens the door, the arrow leads down.
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { landscape, welcome } from '../data/content'
import { scrollToElement } from '../lib/motion'

type HeroLandscapeProps = {
  next: string // id of the section the arrow leads to
  children: ReactNode
}

export default function HeroLandscape({ next, children }: HeroLandscapeProps) {
  const rootRef = useRef<HTMLElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  // The words come in once the photo is there (or after a moment, if it is slow).
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 1800)
    return () => window.clearTimeout(t)
  }, [])

  // Scroll and pointer feed CSS variables; the layers turn them into a little depth.
  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let raf = 0
    let visible = true
    let mx = 0
    let my = 0
    let px = 0
    let py = 0

    const frame = () => {
      px += (mx - px) * 0.05
      py += (my - py) * 0.05
      root.style.setProperty('--s', Math.min(window.scrollY, root.offsetHeight).toFixed(1))
      root.style.setProperty('--px', px.toFixed(3))
      root.style.setProperty('--py', py.toFixed(3))
      raf = visible ? requestAnimationFrame(frame) : 0
    }
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(frame)
    })
    io.observe(root)
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const goNext = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(next)
    if (!target) return
    e.preventDefault()
    scrollToElement(target)
  }

  const vars = { '--focus': landscape.focus, '--focus-m': landscape.mobileFocus } as CSSProperties

  return (
    <section ref={rootRef} className={`hero ${ready ? 'is-ready' : ''}`} style={vars} data-tone="dark" data-dock-hide="0.25">
      <div className="hero__media" aria-hidden="true">
        <img
          src={landscape.src}
          srcSet={`${landscape.small} 1200w, ${landscape.src} 2400w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className={loaded ? 'is-on' : ''}
          onLoad={() => {
            setLoaded(true)
            setReady(true)
          }}
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__fade" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">{children}</div>
      </div>

      <a className="hero__next" href={`#${next}`} onClick={goNext}>
        <span>{welcome.stepInside}</span>
        <svg viewBox="0 0 24 44" aria-hidden="true">
          <path d="M12 2v38M5 33l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
