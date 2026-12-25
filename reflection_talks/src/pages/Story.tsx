import NextStop from '../components/NextStop'
import CheckInBand from '../components/CheckInBand'
import PageHero from '../components/PageHero'
import NewsletterForm from '../components/NewsletterForm'
import PhotoImg from '../components/PhotoImg'
import { brand, images, lifepath, newsletter } from '../data/content'

export default function Story() {
  return (
    <>
      <PageHero title={lifepath.title} image={images.banner} />

      {/* Her story as she wrote it: a letter, from "Hey Sweet Friends" to "Lots of Love", on one framed sheet */}
      <section className="section">
        <div className="container">
          <article className="letter">
            <div className="letter__sheet">
              <div className="reveal">
                <p className="letter__greeting">{lifepath.greeting}</p>
                <div className="prose">
                  <p>{lifepath.intro}</p>
                </div>
              </div>

              {lifepath.pillars.map((pillar) => (
                <section key={pillar.title} className="letter__part reveal">
                  <span className="letter__number">{pillar.number}</span>
                  <h2 className="letter__title">{pillar.title}</h2>
                  <div className="prose">
                    {pillar.text.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              <section className="letter__part reveal">
                <h2 className="letter__title">{lifepath.closingTitle}</h2>
                <div className="prose">
                  {lifepath.closing.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="sign">
                  <span>{lifepath.signOff}</span>
                  <img src={images.signature} alt={brand.person} />
                </div>
              </section>

              {/* a letter ends with a P.S.: here, the invitation to her monthly letters */}
              <div className="letter__ps reveal">
                <p>
                  <span className="letter__ps-mark">{lifepath.ps}</span> {newsletter.storyNote}
                </p>
                <NewsletterForm />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container">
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
        </div>
      </section>

      <CheckInBand />
      <NextStop />
    </>
  )
}
