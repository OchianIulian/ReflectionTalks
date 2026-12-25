import type { ReactNode } from 'react'
import { ui } from '../data/content'
import BookButton from './BookButton'

type CheckInBandProps = {
  title?: ReactNode
  text?: string
  tone?: 'ivory' | 'blush'
}

// The last word on most pages: one calm invitation to the free call.
export default function CheckInBand({
  title = ui.checkIn.title,
  text = ui.checkIn.text,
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
          <BookButton>{ui.bookCall}</BookButton>
        </div>
      </div>
    </section>
  )
}
