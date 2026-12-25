import { Link } from 'react-router-dom'
import { brand, contact, links, moreNav, river } from '../data/content'
import BookButton from './BookButton'
import RiverLink from './RiverLink'
import Spiral from './Spiral'

const YEAR = new Date().getFullYear()

// The river ends in the morning: a light footer, with the same stops as the map.
export default function Footer() {
  return (
    <footer className="footer" data-dock-hide="0">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="brand">
            <Spiral />
            {brand.name}
          </Link>
          <p className="footer__quote">Return to your natural Self.</p>
        </div>

        <nav className="footer__col" aria-label="The river">
          <h2 className="footer__title">The river</h2>
          {river.map((stop) => (
            <RiverLink key={stop.to} to={stop.to}>
              {stop.title}
            </RiverLink>
          ))}
        </nav>

        <nav className="footer__col" aria-label="More pages">
          <h2 className="footer__title">More</h2>
          {moreNav.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
          <BookButton className="footer__book">Book a free call</BookButton>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">Stay connected</h2>
          <a href={contact.instagram} target="_blank" rel="noreferrer">
            Instagram {contact.instagramHandle}
          </a>
          <a href={links.newsletter}>Monthly newsletter</a>
          <a href={`mailto:${contact.bookingEmail}`}>{contact.bookingEmail}</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {YEAR} {brand.name} · {brand.person}
        </span>
        <span>Forever connected ♡</span>
      </div>
    </footer>
  )
}
