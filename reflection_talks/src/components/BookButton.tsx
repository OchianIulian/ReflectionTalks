import type { ReactNode } from 'react'
import { useBooking, type BookingKind } from '../booking/context'

type BookButtonProps = {
  kind?: BookingKind
  plan?: string
  className?: string
  children: ReactNode
}

// Every booking button opens the same window, on top of the page the visitor is reading.
export default function BookButton({ kind = 'call', plan, className = 'btn btn--primary', children }: BookButtonProps) {
  const { open } = useBooking()
  return (
    <button type="button" className={className} onClick={() => open({ kind, plan })}>
      {children}
    </button>
  )
}
