import BookButton from '../components/BookButton'
import NextStop from '../components/NextStop'
import CheckInBand from '../components/CheckInBand'
import PageHero from '../components/PageHero'
import { gifts, images, ui } from '../data/content'

export default function Gifts() {
  return (
    <>
      <PageHero title={gifts.title} image={images.gifts}>
        <p className="hook">{gifts.lead}</p>
        <div className="prose">
          {gifts.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="actions">
          <BookButton className="btn btn--primary">{ui.bookCallLong}</BookButton>
          <a className="link" href="#trajectories">
            {gifts.seeTrajectories}
          </a>
        </div>
      </PageHero>

      {/* The prices come first: it is what people look for */}
      <section className="section" id="trajectories">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="h2">{gifts.trajectoriesTitle}</h2>
            <p className="lead">{gifts.trajectoriesIntro}</p>
          </div>
          <div className="plans">
            {gifts.trajectories.map((plan, i) => (
              <article
                key={plan.title}
                className={`plan tilt reveal ${plan.featured ? 'plan--featured dark' : ''}`}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {plan.featured && (
                  <span className="plan__badge">
                    {gifts.launchOffer(Math.round((1 - plan.launchPrice / plan.price) * 100))}
                  </span>
                )}
                <h3>{plan.title}</h3>
                <p className="plan__duration">{plan.duration}</p>
                <p className="plan__price">
                  <strong>€{plan.launchPrice}</strong>
                  <s>€{plan.price}</s>
                </p>
                <p className="plan__text">{plan.text}</p>
                <ul className="list">
                  {plan.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <BookButton
                  kind="gifts"
                  plan={plan.title}
                  className={`btn ${plan.featured ? 'btn--primary' : 'btn--soft'}`}
                >
                  {gifts.bookNow}
                </BookButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container">
          <div className="for-whom reveal">
            <h2 className="h3">{gifts.forWhomTitle}</h2>
            <div className="prose">
              <p>{gifts.forWhom}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="h2">{gifts.exploreTitle}</h2>
            <p className="lead">{gifts.topicsIntro}</p>
          </div>
          <div className="split split--wide">
            <div className="split__col reveal">
              <h3 className="h3">{gifts.topicsTitle}</h3>
              <ul className="list list--columns list--flow">
                {gifts.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="split__col reveal" style={{ transitionDelay: '100ms' }}>
              <h3 className="h3">{gifts.formsTitle}</h3>
              <ul className="list list--flow">
                {gifts.forms.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CheckInBand
        tone="blush"
        title={
          <>
            {gifts.checkInTitle.start}
            <span className="nowrap">{gifts.checkInTitle.keep}</span>
            {gifts.checkInTitle.end}
          </>
        }
        text={gifts.checkIn}
      />
      <NextStop />
    </>
  )
}
