import NewsletterForm from '../components/NewsletterForm'
import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { contact, images, newsletter, podcast } from '../data/content'

export default function Podcast() {
  return (
    <>
      <PageHero title={podcast.title} image={images.podcast}>
        <p className="hook">{podcast.lead}</p>
        <div className="prose">
          {podcast.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {/* the episodes are not out yet: the newsletter brings them, Instagram stays a quiet second */}
        <div className="page-hero__signup">
          <p className="page-hero__signup-lead">{newsletter.podcastNote}</p>
          <NewsletterForm />
          <a className="link" href={contact.instagram} target="_blank" rel="noreferrer">
            {podcast.orFollow(contact.instagramHandle)}
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="h2">{podcast.soonTitle}</h2>
            <p className="lead">{podcast.soonLead}</p>
          </div>
          <ol className="episodes">
            {podcast.episodes.map((ep, i) => (
              <li key={ep.number} className="episode reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="episode__number">{String(ep.number).padStart(2, '0')}</span>
                <div>
                  <h3>{ep.title}</h3>
                  <p>{ep.subtitle}</p>
                </div>
                <span className="episode__tag">{podcast.soonTag}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <NextStop />
    </>
  )
}
