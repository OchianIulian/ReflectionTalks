import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { booking, contact, links, mailto, welcome } from '../data/content'
import { useToneAt } from '../hooks/useToneAt'
import { lockScroll } from '../lib/motion'
import { BookingContext, type BookingRequest } from './context'

type Flow = { title: string; text: string; embed: string | null; email: string; steps?: string[] }

// Calendly and Tally both offer a page made to sit inside another site.
function calendlyUrl(base: string) {
  const sep = base.includes('?') ? '&' : '?'
  const host = typeof window === 'undefined' ? '' : window.location.hostname
  return `${base}${sep}embed_type=Inline&embed_domain=${host}&hide_gdpr_banner=1&background_color=fffdf9&text_color=2b1a14&primary_color=2b1a14`
}

function tallyUrl(id: string, plan?: string) {
  const extra = plan ? `&plan=${encodeURIComponent(plan)}` : ''
  return `https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1${extra}`
}

function flowFor({ kind, plan }: BookingRequest): Flow {
  if (kind === 'destiny') {
    return {
      title: 'Reserve your seat',
      text: 'Your Next Destiny · a small group of 8 people.',
      embed: booking.tally.destiny ? tallyUrl(booking.tally.destiny) : null,
      email: links.destiny,
    }
  }
  if (kind === 'gifts' && plan) {
    return {
      title: plan,
      text: 'One of my 1:1 trajectories. Tell me a little about you, and we choose a moment together.',
      embed: booking.tally.gifts ? tallyUrl(booking.tally.gifts, plan) : null,
      email: mailto(contact.bookingEmail, plan),
    }
  }
  return {
    title: 'Your free 20-minute call',
    text: 'Twenty minutes, free of charge, just the two of us.',
    steps: welcome.firstSteps,
    embed: booking.calendly ? calendlyUrl(booking.calendly) : null,
    email: links.checkIn,
  }
}

// One booking window for the whole site, and a quiet button that is always there.
export default function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [request, setRequest] = useState<BookingRequest | null>(null)
  const dockTone = useToneAt('bottom')

  const open = useCallback((next: BookingRequest) => setRequest(next), [])
  const api = useMemo(() => ({ open }), [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !request || dialog.open) return
    // The window itself takes the focus, so no button lights up on opening.
    dialog.setAttribute('autofocus', '')
    dialog.showModal()
    lockScroll(true)
  }, [request])

  const onClose = () => {
    setRequest(null)
    lockScroll(false)
  }

  const flow = request ? flowFor(request) : null

  return (
    <BookingContext.Provider value={api}>
      {children}

      <button
        type="button"
        className={`dock ${dockTone === 'dark' ? 'dock--dark' : ''} ${request ? 'is-hidden' : ''}`}
        onClick={() => open({ kind: 'call' })}
      >
        <span className="dock__dot" aria-hidden="true" />
        Book a free call
      </button>

      <dialog
        ref={dialogRef}
        className={`booking ${flow?.embed ? 'booking--embed' : ''}`}
        aria-labelledby="booking-title"
        data-lenis-prevent
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        {flow && (
          <div className="booking__panel">
            <button
              type="button"
              className="booking__close"
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
            >
              <span />
              <span />
            </button>
            <header className="booking__head">
              <h2 id="booking-title">{flow.title}</h2>
              <p>{flow.text}</p>
            </header>

            {flow.embed ? (
              <iframe className="booking__frame" src={flow.embed} title={flow.title} />
            ) : (
              <div className="booking__soon">
                {flow.steps && (
                  <ol className="booking__steps">
                    {flow.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
                <p>
                  Online booking opens very soon. Until then, send a short email and we will find a
                  moment together.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href={flow.email}>
                    Write an email
                  </a>
                  <a className="link" href={contact.instagram} target="_blank" rel="noreferrer">
                    Or a message on Instagram
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </BookingContext.Provider>
  )
}
