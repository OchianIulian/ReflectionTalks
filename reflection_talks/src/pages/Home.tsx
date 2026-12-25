import BookButton from '../components/BookButton'
import HeroLandscape from '../components/HeroLandscape'
import HomeQuestions from '../components/HomeQuestions'
import HomeStops from '../components/HomeStops'
import Spiral from '../components/Spiral'
import { brand, welcome } from '../data/content'

export default function Home() {
  return (
    <>
      {/* evening: the landscape and an invitation */}
      <HeroLandscape next="questions">
        <h1 className="hero__title">
          Return to your <span className="accent">natural Self</span>
        </h1>
        <p className="hero__lead">A place to experience and deepen your inner calmness and peace.</p>
      </HeroLandscape>

      {/* the night: Sabina's questions, then her answer in the light */}
      <HomeQuestions />

      {/* the river and its four stops */}
      <HomeStops />

      {/* morning: the first step */}
      <section className="sunrise">
        <div className="container">
          <span className="sunrise__sun" aria-hidden="true" />
          <div className="sunrise__head reveal">
            <h2 className="h2">Your first step</h2>
            <p className="lead">A free 20-minute call with Sabina.</p>
          </div>
          <ol className="sunrise__steps">
            {welcome.firstSteps.map((step, i) => (
              <li key={step} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
                <span>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="sunrise__cta reveal" data-dock-hide="0">
            <BookButton className="btn btn--primary btn--lg">Book a free 20-min call</BookButton>
          </div>

          <figure className="sunrise__quote reveal">
            <div className="divider">
              <Spiral />
            </div>
            <blockquote>“{brand.quote}”</blockquote>
          </figure>
        </div>
      </section>
    </>
  )
}
