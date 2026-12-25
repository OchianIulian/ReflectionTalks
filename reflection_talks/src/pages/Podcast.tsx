import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { contact, images, podcast } from '../data/content'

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
        <div className="actions">
          <a className="btn btn--soft" href={contact.instagram} target="_blank" rel="noreferrer">
            Follow on Instagram for updates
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
