import BookButton from '../components/BookButton'
import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { contact, contactPage, images, links, newsletter, ui } from '../data/content'

const CHANNELS = [
  {
    title: 'Instagram',
    text: contactPage.instagramText,
    action: contactPage.follow(contact.instagramHandle),
    href: contact.instagram,
    external: true,
  },
  {
    title: contactPage.newsletterTitle,
    text: newsletter.text,
    action: newsletter.button,
    href: '#newsletter',
  },
  {
    title: contactPage.teamTitle,
    text: contactPage.teamText,
    action: contact.personalEmail,
    href: links.team,
  },
]

export default function Contact() {
  return (
    <>
      <PageHero title={contactPage.title} image={images.contact}>
        <p className="hook">{contactPage.hook}</p>
        <p className="lead">{contactPage.lead}</p>
        <div className="actions">
          <BookButton className="btn btn--primary">{ui.bookCallLong}</BookButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container channels" data-dock-hide="0">
          {CHANNELS.map((c, i) => (
            <article key={c.title} className="channel reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
              <a className="link" href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {c.action}
              </a>
            </article>
          ))}
        </div>
      </section>
      <NextStop />
    </>
  )
}
