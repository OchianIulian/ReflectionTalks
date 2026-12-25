import BookButton from '../components/BookButton'
import NextStop from '../components/NextStop'
import PageHero from '../components/PageHero'
import { community, images, ui } from '../data/content'

export default function Community() {
  return (
    <>
      <PageHero title={community.title} image={images.community}>
        <p className="hook">{community.motto}</p>
        <p className="lead">{community.lead}</p>
        <div className="actions">
          <BookButton className="btn btn--primary">{ui.bookCallLong}</BookButton>
        </div>
        <p className="page-hero__note">{community.access}</p>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <h2 className="h2">{community.powerTitle}</h2>
          </div>
          <div className="prose reveal" style={{ transitionDelay: '100ms' }}>
            {community.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container split">
          <div className="split__col reveal">
            <h2 className="h3">{community.insideTitle}</h2>
            <div className="prose">
              <p>{community.themeNote}</p>
            </div>
            <ul className="list">
              {community.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ transitionDelay: '100ms' }} data-dock-hide="0">
            <h2 className="h3">{community.joinTitle}</h2>
            <ol className="steps">
              {community.join.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="actions">
              <BookButton className="btn btn--primary">{ui.bookCall}</BookButton>
            </div>
          </div>
        </div>
      </section>
      <NextStop />
    </>
  )
}
