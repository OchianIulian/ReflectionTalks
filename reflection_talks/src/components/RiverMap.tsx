import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { brand, contact, images, landscape, moreNav, river, ui, type Photo } from '../data/content'
import { lockScroll } from '../lib/motion'
import LangSwitch from './LangSwitch'
import PhotoImg from './PhotoImg'
import RiverLink from './RiverLink'
import Spiral from './Spiral'

type MapProps = { open: boolean; onClose: () => void }

// Home is the source of the river; the four stops follow it downstream.
const home = {
  key: 'home',
  to: '/',
  ...ui.beginning,
  image: { src: landscape.small, alt: landscape.alt, focus: '50% 62%' } as Photo,
}
const places = [home, ...river]

// The river bends a little left and right between the stops (x in px, in a 56 px wide strip).
const BENDS = [16, 40, 14, 38, 18]
const riverPath = (h: number) => {
  const n = places.length
  const pts = [{ x: 28, y: 0 }, ...BENDS.map((x, i) => ({ x, y: ((i + 0.5) / n) * h })), { x: 28, y: h }]
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    const dy = (b.y - a.y) / 2
    d += ` C ${a.x} ${(a.y + dy).toFixed(1)}, ${b.x} ${(b.y - dy).toFixed(1)}, ${b.x} ${b.y.toFixed(1)}`
  }
  return d
}

// The menu, drawn as a map of the river: where you are, and where you can go next.
export default function RiverMap({ open, onClose }: MapProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
  const current = places.find((p) => p.to === pathname)?.key
  const [focus, setFocus] = useState<string | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [height, setHeight] = useState(0)
  const shown = focus ?? current ?? 'home'
  // A link to the page you are already on only needs to close the map.
  const closeIfHere = (to: string) => () => {
    if (to === pathname) ref.current?.close()
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      // The window itself takes the focus, so no link lights up on opening.
      dialog.setAttribute('autofocus', '')
      dialog.showModal()
      lockScroll(true)
    }
  }, [open])

  // The river is drawn to the real height of the list of places.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const ro = new ResizeObserver(() => setHeight(list.offsetHeight))
    ro.observe(list)
    return () => ro.disconnect()
  }, [])

  // Changing page closes the map inside the same transition, so the map fades into the new page.
  useLayoutEffect(() => {
    ref.current?.close()
  }, [pathname])

  return (
    <dialog
      ref={ref}
      className="map dark"
      aria-label={ui.mapLabel}
      data-lenis-prevent
      onClose={() => {
        lockScroll(false)
        setFocus(null)
        onClose()
      }}
    >
      <img className="map__bg" src={landscape.small} alt="" aria-hidden="true" />

      <div className="container map__bar">
        <Link to="/" className="brand" aria-label={`${brand.name} — ${ui.home}`} onClick={closeIfHere('/')}>
          <Spiral />
          {brand.name}
        </Link>
        <LangSwitch className="map__lang" />
        <button type="button" className="map__close" onClick={() => ref.current?.close()}>
          {ui.close}
          <span className="map__x" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div className="container map__body">
        <nav className="map__river" aria-label={ui.pages}>
          <svg className="map__line" width="56" height={height} viewBox={`0 0 56 ${height || 1}`} aria-hidden="true">
            {height > 0 && <path d={riverPath(height)} pathLength={1} />}
          </svg>
          <ol ref={listRef}>
            {places.map((place, i) => (
              <li
                key={place.key}
                className={place.key === current ? 'is-here' : ''}
                style={{ '--i': i, '--x': `${BENDS[i]}px` } as CSSProperties}
              >
                <span className="map__dot" aria-hidden="true" />
                <RiverLink
                  to={place.to}
                  aria-current={place.key === current ? 'page' : undefined}
                  onClick={closeIfHere(place.to)}
                  onMouseEnter={() => setFocus(place.key)}
                  onFocus={() => setFocus(place.key)}
                  onMouseLeave={() => setFocus(null)}
                >
                  <span className="map__title">{place.title}</span>
                  <span className="map__meta">{place.key === current ? ui.youAreHere : place.meta}</span>
                </RiverLink>
              </li>
            ))}
          </ol>
        </nav>

        <div className="map__preview" aria-hidden="true">
          {places.map((place) => (
            <figure key={place.key} className={`map__photo ${place.key === shown ? 'is-on' : ''}`}>
              <div className="map__frame">
                <PhotoImg photo={place.image} lazy />
              </div>
              <figcaption>{place.line}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="container map__more">
        {moreNav.map((link) => (
          <Link key={link.to} to={link.to} onClick={closeIfHere(link.to)}>
            {link.label}
          </Link>
        ))}
        <a href={contact.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
        {/* on the narrowest phones the bar above has no room for it */}
        <LangSwitch className="map__lang-low" />
        <span className="map__sign">
          <img src={images.signature} alt={brand.person} />
        </span>
      </div>
    </dialog>
  )
}
