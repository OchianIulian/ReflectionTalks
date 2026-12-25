import NextStop from '../components/NextStop'
import CheckInBand from '../components/CheckInBand'
import PageHero from '../components/PageHero'
import PhotoImg from '../components/PhotoImg'
import { brand, images, lifepath } from '../data/content'

export default function Story() {
  return (
    <>
      <PageHero title="My Lifepath" image={images.banner}>
        <p className="hook">{lifepath.greeting}</p>
        <p className="lead">{lifepath.intro}</p>
      </PageHero>

      <section className="section">
        <div className="container pillars">
          {lifepath.pillars.map((pillar) => (
            <article key={pillar.title} className="pillar reveal">
              <div>
                <span className="pillar__number">{pillar.number}</span>
                <h2>{pillar.title}</h2>
              </div>
              <div className="prose">
                {pillar.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--blush">
        <div className="container family">
          <div className="family__grid">
            {images.family.map((img, i) => (
              <figure
                key={img.src}
                className={`family__item family__item--${i + 1} reveal`}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <PhotoImg photo={img} lazy />
              </figure>
            ))}
          </div>
          <div className="reveal">
            <h2 className="h2">As it’s meant to be</h2>
            <div className="prose" style={{ marginTop: 22 }}>
              {lifepath.closing.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="sign">
              <span>Lots of Love,</span>
              <img src={images.signature} alt={brand.person} />
            </div>
          </div>
        </div>
      </section>

      <CheckInBand />
      <NextStop />
    </>
  )
}
