import { Link, useLocation } from 'react-router-dom'
import { brand, contact, moreNav, newsletter, river, ui } from '../data/content'
import BookButton from './BookButton'
import LangSwitch from './LangSwitch'
import NewsletterForm from './NewsletterForm'
import RiverLink from './RiverLink'
import Spiral from './Spiral'

const YEAR = new Date().getFullYear()

// The river ends in the morning: a light footer, with the same stops as the map.
export default function Footer() {
  // the home page ends on one invitation only, the free call: no newsletter there
  const onHome = useLocation().pathname === '/'

  return (
    <footer className="footer" data-dock-hide="0">
      {/* for those not ready for a call yet: the smaller step, on every page but the first */}
      {!onHome && (
        <div className="container">
          <div className="footer__news" id="newsletter">
            <div>
              <h2 className="footer__news-title">{newsletter.title}</h2>
              <p className="footer__news-text">{newsletter.text}</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      )}

      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="brand">
            <Spiral />
            {brand.name}
          </Link>
          <p className="footer__quote">{ui.footer.quote}</p>
        </div>

        <nav className="footer__col" aria-label={ui.theRiver}>
          <h2 className="footer__title">{ui.theRiver}</h2>
          {river.map((stop) => (
            <RiverLink key={stop.to} to={stop.to}>
              {stop.title}
            </RiverLink>
          ))}
        </nav>

        <nav className="footer__col" aria-label={ui.footer.moreLabel}>
          <h2 className="footer__title">{ui.footer.more}</h2>
          {moreNav.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
          <BookButton className="footer__book">{ui.bookCall}</BookButton>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">{ui.footer.stay}</h2>
          <a href={contact.instagram} target="_blank" rel="noreferrer">
            Instagram {contact.instagramHandle}
          </a>
          <a href={`mailto:${contact.bookingEmail}`}>{contact.bookingEmail}</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {YEAR} {brand.name} · {brand.person}
        </span>
        <LangSwitch className="footer__lang" />
        <span>{ui.footer.bottom}</span>
      </div>
    </footer>
  )
}
