import { createContext, useContext } from 'react'

// What the visitor wants to book decides what opens in the window:
// the free call (Calendly), a seat in Destiny (Tally) or a 1:1 trajectory (Tally).
export type BookingKind = 'call' | 'destiny' | 'gifts'

export type BookingRequest = { kind: BookingKind; plan?: string }

type BookingApi = { open: (request: BookingRequest) => void }

export const BookingContext = createContext<BookingApi>({ open: () => {} })

export const useBooking = () => useContext(BookingContext)
