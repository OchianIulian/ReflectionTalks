import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { booking, contact, destiny, links, mailto, ui, welcome } from '../data/content'
import { useToneAt } from '../hooks/useToneAt'
import { lang } from '../lib/lang'
import { lockScroll } from '../lib/motion'
import { BookingContext, type BookingRequest } from './context'

type Flow = {
  title: string
  text: string
  embed: string | null
  form?: boolean // a Tally form: narrower window, and a thank-you of our own once it is sent
  email: string
  steps?: string[]
}

// Calendly and Tally both offer a page made to sit inside another site.
function calendlyUrl(base: string) {
  const sep = base.includes('?') ? '&' : '?'
  const host = typeof window === 'undefined' ? '' : window.location.hostname
  return `${base}${sep}embed_type=Inline&embed_domain=${host}&hide_gdpr_banner=1&background_color=fffdf9&text_color=2b1a14&primary_color=2b1a14`
}

// The hidden fields travel in the address: the form's language, and the trajectory chosen.
function tallyUrl(id: string, hidden: Record<string, string> = {}) {
  const params = new URLSearchParams({ alignLeft: '1', hideTitle: '1', transparentBackground: '1', lang, ...hidden })
  return `https://tally.so/embed/${id}?${params}`
}

// Tally tells the page around it when a form is sent. The first short text answer is the name.
type TallyField = { type?: string; answer?: { value?: unknown } }

function sentFrom(event: MessageEvent): { name: string } | null {
  if (event.origin !== 'https://tally.so' || typeof event.data !== 'string') return null
  if (!event.data.includes('Tally.FormSubmitted')) return null
  try {
    const fields: TallyField[] = JSON.parse(event.data).payload?.fields ?? []
    const value = fields.find((f) => f.type === 'INPUT_TEXT')?.answer?.value
    return { name: typeof value === 'string' ? (value.trim().split(/\s+/)[0] ?? '') : '' }
  } catch {
    return { name: '' }
  }
}

function flowFor({ kind, plan }: BookingRequest): Flow {
  if (kind === 'destiny') {
    const id = booking.tally.destiny[lang]
    return {
      title: ui.booking.destinyTitle,
      text: ui.booking.destinyText(destiny.seats),
      embed: id ? tallyUrl(id) : null,
      form: true,
      email: links.destiny,
    }
  }
  if (kind === 'gifts' && plan) {
    const id = booking.tally.gifts[lang]
    return {
      title: plan,
      text: ui.booking.giftsText,
      embed: id ? tallyUrl(id, { plan }) : null,
      form: true,
      email: mailto(contact.bookingEmail, plan),
    }
  }
  return {
    title: ui.booking.callTitle,
    text: ui.booking.callText,
    steps: welcome.firstSteps,
    embed: booking.calendly ? calendlyUrl(booking.calendly) : null,
    email: links.checkIn,
  }
}

// True while an element marked data-dock-hide is on screen: the first screen of the home page,
// the big booking button, the footer. The value is how much of it must show (0 = any part).
function useDockTucked() {
  const { pathname } = useLocation()
  const [tucked, setTucked] = useState(false)
  useEffect(() => {
    const marked = document.querySelectorAll<HTMLElement>('[data-dock-hide]')
    const showing = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const min = Number((entry.target as HTMLElement).dataset.dockHide) || 0
          if (entry.isIntersecting && entry.intersectionRatio > min) showing.add(entry.target)
          else showing.delete(entry.target)
        }
        setTucked(showing.size > 0)
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    marked.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      setTucked(false)
    }
  }, [pathname])
  return tucked
}

// One booking window for the whole site, and a quiet button that is always there.
export default function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [request, setRequest] = useState<BookingRequest | null>(null)
  const [sent, setSent] = useState<{ name: string } | null>(null)
  const dockTone = useToneAt('bottom')
  // on phones the button steps aside where it would cover the page or repeat a booking button
  const dockTucked = useDockTucked()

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

  // While a window is open, listen for its form being sent.
  useEffect(() => {
    if (!request) return
    const onMessage = (event: MessageEvent) => {
      const result = sentFrom(event)
      if (result) setSent(result)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [request])

  const onClose = () => {
    setRequest(null)
    setSent(null)
    lockScroll(false)
  }

  const flow = request ? flowFor(request) : null
  const showFrame = Boolean(flow?.embed) && !sent

  return (
    <BookingContext.Provider value={api}>
      {children}

      <button
        type="button"
        className={`dock ${dockTone === 'dark' ? 'dock--dark' : ''} ${request ? 'is-hidden' : ''} ${dockTucked ? 'is-tucked' : ''}`}
        onClick={() => open({ kind: 'call' })}
      >
        <span className="dock__dot" aria-hidden="true" />
        {ui.bookCall}
      </button>

      <dialog
        ref={dialogRef}
        className={`booking ${showFrame ? 'booking--embed' : ''} ${showFrame && flow?.form ? 'booking--form' : ''}`}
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
              aria-label={ui.close}
              onClick={() => dialogRef.current?.close()}
            >
              <span />
              <span />
            </button>
            <header className="booking__head" role={sent ? 'status' : undefined}>
              <h2 id="booking-title">{sent ? ui.booking.sentTitle(sent.name) : flow.title}</h2>
              <p>{sent ? ui.booking.sentText : flow.text}</p>
            </header>

            {sent ? (
              <div className="actions">
                <button type="button" className="btn btn--primary" onClick={() => dialogRef.current?.close()}>
                  {ui.close}
                </button>
              </div>
            ) : flow.embed ? (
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
                <p>{ui.booking.soon}</p>
                <div className="actions">
                  <a className="btn btn--primary" href={flow.email}>
                    {ui.booking.email}
                  </a>
                  <a className="link" href={contact.instagram} target="_blank" rel="noreferrer">
                    {ui.booking.instagram}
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
