import BookButton from '../components/BookButton'
import NextStop from '../components/NextStop'
import { Icon } from '../components/Icon'
import PageHero from '../components/PageHero'
import { destiny, images, landscape } from '../data/content'

// The four things someone needs before anything else.
const FACTS = [
  { value: destiny.seatsLabel(destiny.seats), note: destiny.facts.group },
  { value: destiny.duration, note: destiny.facts.sessions },
  { value: destiny.nextGroup, note: destiny.facts.next },
  { value: `€${destiny.price}`, note: destiny.facts.price },
]

export default function Destiny() {
  return (
    <>
      {/* what it is */}
      <PageHero title={destiny.title} image={images.destiny}>
        <p className="hook">{destiny.questions[0]}</p>
        <p className="lead">{destiny.subtitle}</p>
        <div className="actions">
          <BookButton kind="destiny" className="btn btn--primary">
            {destiny.reserve}
          </BookButton>
          <BookButton className="link">{destiny.talkFirst}</BookButton>
        </div>
      </PageHero>

      {/* the facts, then what you get */}
      <section className="section">
        <div className="container">
          <ul className="facts reveal">
            {FACTS.map((f) => (
              <li key={f.note}>
                <strong>{f.value}</strong>
                <span>{f.note}</span>
              </li>
            ))}
          </ul>
          <div className="gains-wrap reveal">
            <h2 className="h2">{destiny.gainTitle}</h2>
            <ul className="gains">
              {destiny.expect.map((item) => (
                <li key={item.text}>
                  <Icon name={item.icon} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="section section--blush">
        <div className="container split">
          <div className="reveal">
            <h2 className="h3">{destiny.howTitle}</h2>
            <div className="prose">
              <p>{destiny.lead}</p>
              <p>{destiny.questions[1]}</p>
            </div>
            <p className="motto">{destiny.motto}</p>
          </div>
          <div className="split__col reveal" style={{ transitionDelay: '100ms' }}>
            <h2 className="h3">{destiny.formatTitle}</h2>
            <ul className="list">
              {destiny.format.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* for whom, and one button */}
      <section className="section">
        <div className="container">
          <article className="panel dark reveal" data-dock-hide="0">
            <img className="panel__bg" src={landscape.small} alt="" loading="lazy" aria-hidden="true" />
            <div className="panel__grid">
              <div>
                <h2 className="h2">{destiny.whoTitle}</h2>
                <div className="prose">
                  <p>{destiny.forWhom}</p>
                  <p>{destiny.room(destiny.seats, destiny.nextGroup)}</p>
                </div>
              </div>
              <div className="panel__price">
                <strong>€{destiny.price}</strong>
                <span>
                  {destiny.duration} · {destiny.seatsLabel(destiny.seats)}
                </span>
                <div className="actions">
                  <BookButton kind="destiny" className="btn btn--primary">
                    {destiny.reserve}
                  </BookButton>
                  <BookButton className="link">{destiny.callFirst}</BookButton>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <NextStop />
    </>
  )
}
