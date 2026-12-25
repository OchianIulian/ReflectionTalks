import type { ReactNode } from 'react'
import BookButton from './BookButton'

type CheckInBandProps = {
  title?: ReactNode
  text?: string
  tone?: 'ivory' | 'blush'
}

// The last word on most pages: one calm invitation to the free call.
export default function CheckInBand({
  title = 'Not sure where to start?',
  text = 'Book a free 20-minute check-in call. We get to know each other, explore where you are at, and find the perfect match for you.',
  tone = 'ivory',
}: CheckInBandProps) {
  return (
    <section className={`section ${tone === 'blush' ? 'section--blush' : ''}`}>
      <div className="container">
        <div className="cta-box reveal" data-dock-hide="0">
          <div>
            <h2 className="h2">{title}</h2>
            <p>{text}</p>
          </div>
          <BookButton>Book a free call</BookButton>
        </div>
      </div>
    </section>
  )
}
