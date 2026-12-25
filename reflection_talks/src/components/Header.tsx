import { useState } from 'react'
import { Link } from 'react-router-dom'
import { brand, ui } from '../data/content'
import { useToneAt } from '../hooks/useToneAt'
import LangSwitch from './LangSwitch'
import RiverMap from './RiverMap'
import Spiral from './Spiral'

// No classic menu bar: the logo leads back to the beginning, and "The river" opens the map
// of the whole site. Booking lives in the button at the bottom of the screen.
export default function Header() {
  const tone = useToneAt('top')
  const [mapOpen, setMapOpen] = useState(false)
  const toneClass = tone === 'light' ? 'is-light' : tone === 'dark' ? 'is-dark' : ''

  return (
    <header className={`header ${toneClass}`}>
      <div className="container header__bar">
        <Link to="/" className="brand" aria-label={`${brand.name} — ${ui.home}`}>
          <Spiral />
          {brand.name}
        </Link>

        <LangSwitch className="header__lang" />

        <button
          type="button"
          className="header__river"
          aria-haspopup="dialog"
          aria-expanded={mapOpen}
          onClick={() => setMapOpen(true)}
        >
          {ui.theRiver}
          <svg viewBox="0 0 28 16" aria-hidden="true">
            <path d="M1 3.5c3.2-2.4 6.3-2.4 9.5 0s6.3 2.4 9.5 0 5.4-2.1 7.5-.6" />
            <path d="M1 12.5c3.2-2.4 6.3-2.4 9.5 0s6.3 2.4 9.5 0 5.4-2.1 7.5-.6" />
          </svg>
        </button>
      </div>

      <RiverMap open={mapOpen} onClose={() => setMapOpen(false)} />
    </header>
  )
}
