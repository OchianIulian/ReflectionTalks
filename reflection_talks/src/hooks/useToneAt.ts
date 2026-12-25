import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export type Tone = 'top' | 'dark' | 'light'

// Is the strip at the top (the logo) or at the bottom (the booking button) over a dark part
// of the page? Dark parts carry data-tone="dark". Lets the fixed pieces change colour with
// whatever passes under them.
export function useToneAt(where: 'top' | 'bottom') {
  const { pathname } = useLocation()
  const [tone, setTone] = useState<Tone>(where === 'top' ? 'top' : 'light')

  useEffect(() => {
    const update = () => {
      if (where === 'top' && window.scrollY < 12) return setTone('top')
      const y = where === 'top' ? 38 : window.innerHeight - 40
      const overDark = Array.from(document.querySelectorAll<HTMLElement>('[data-tone="dark"]')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= y && r.bottom >= y
      })
      setTone(overDark ? 'dark' : 'light')
    }
    update()
    const late = window.setTimeout(update, 120)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.clearTimeout(late)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [where, pathname])

  return tone
}
