import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'

type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => unknown }

// Moving between stops uses the browser's View Transitions: the photo you clicked grows into
// the first screen of the next page. Browsers without them simply change the page.
export function useRiverNavigate() {
  const navigate = useNavigate()
  return (to: string, morph?: string) => {
    const doc = document as ViewTransitionDocument
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduce) {
      navigate(to)
      return
    }
    // Only the photo that was clicked gets the shared name, so no other photo flies across the screen.
    if (morph) {
      const photo = document.querySelector<HTMLElement>(`[data-morph="${morph}"]`)
      if (photo) photo.style.viewTransitionName = morph
    }
    doc.startViewTransition(() => flushSync(() => navigate(to)))
  }
}

// The name that ties a stop's photo on one page to the same photo on the next page.
export const stopTransition = (key: string) => `stop-${key}`
