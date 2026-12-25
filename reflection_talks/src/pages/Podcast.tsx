import NewsletterForm from '../components/NewsletterForm'
import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { contact, images, newsletter, podcast } from '../data/content'

export default function Podcast() {
  return (
    <>
      <PageHero title="My PodcastTalks" image={images.podcast}>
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
            Or follow {contact.instagramHandle}
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="h2">Coming soon</h2>
            <p className="lead">The first episodes are on their way.</p>
          </div>
          <ol className="episodes">
            {podcast.episodes.map((ep, i) => (
              <li key={ep.number} className="episode reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="episode__number">{String(ep.number).padStart(2, '0')}</span>
                <div>
                  <h3>{ep.title}</h3>
                  <p>{ep.subtitle}</p>
                </div>
                <span className="episode__tag">Soon</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <NextStop />
    </>
  )
}
