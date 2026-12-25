import BookButton from '../components/BookButton'
import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { contact, images, links } from '../data/content'

const CHANNELS = [
  {
    title: 'Instagram',
    text: 'For extra inspiration and interaction, follow me on Instagram.',
    action: `Follow ${contact.instagramHandle}`,
    href: contact.instagram,
    external: true,
  },
  {
    title: 'Newsletter',
    text: 'Stay up to date on the Monthly Themes, the PodcastTalks and the Gifts I send into the world.',
    action: 'Sign up',
    href: links.newsletter,
  },
  {
    title: 'Email the team',
    text: 'For PodcastTalks requests, speaking at events, or any other requests and questions.',
    action: contact.personalEmail,
    href: links.team,
  },
]

export default function Contact() {
  return (
    <>
      <PageHero title="Great to have you here" image={images.contact}>
        <p className="hook">Love you, and hope to see you soon!</p>
        <p className="lead">Forever connected.</p>
        <div className="actions">
          <BookButton className="btn btn--primary">Book a free 20-min call</BookButton>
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
