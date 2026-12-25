import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText }

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

// Smooth scroll (Lenis), in step with GSAP's ScrollTrigger. Off when the visitor asked for less motion.
export function startSmoothScroll() {
  if (reducedMotion()) return () => {}
  // anchors: links to #something on the page glide there, stopping below the fixed header
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: -90 } })
  lenis.on('scroll', ScrollTrigger.update)
  // only while developing: lets the browser checks jump to an exact place
  if (import.meta.env.DEV) (window as unknown as { __lenis?: Lenis }).__lenis = lenis
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

// The page stays still while a window (booking, map) is open.
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.classList.toggle('is-locked', locked)
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export function scrollToElement(target: HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 })
  else target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}

// Titles rise line by line from behind a mask when they come into view.
export function revealLines(el: Element, delay = 0) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        delay,
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      }),
  })
}
