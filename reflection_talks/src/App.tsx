import { useEffect, useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import './river.css'
import BookingProvider from './booking/BookingProvider'
import 'lenis/dist/lenis.css'
import { ScrollTrigger, scrollToElement, scrollToTop, startSmoothScroll } from './lib/motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Gifts from './pages/Gifts'
import Destiny from './pages/Destiny'
import Community from './pages/Community'
import Podcast from './pages/Podcast'
import Contact from './pages/Contact'
import Story from './pages/Story'

const TITLES: Record<string, string> = {
  '/': 'ReflectionTalks — Return to your natural Self',
  '/gifts': 'My Gifts to You — ReflectionTalks',
  '/destiny': 'Your Next Destiny Program — ReflectionTalks',
  '/community': 'Our Community — ReflectionTalks',
  '/story': 'My Story — ReflectionTalks',
  '/podcast': 'My PodcastTalks — ReflectionTalks',
  '/contact': 'Get in Touch — ReflectionTalks',
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  // A layout effect, so the new page is already at the top when the river transition takes its picture.
  useLayoutEffect(() => {
    document.title = TITLES[pathname] ?? TITLES['/']

    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => scrollToElement(el, -76))
        return
      }
    }
    scrollToTop()
  }, [pathname, hash])

  // Smooth scroll for the whole site.
  useEffect(() => startSmoothScroll(), [])

  // A new page has new scroll animations: measure them once it has settled.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => window.clearTimeout(t)
  }, [pathname])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    if (elements.length === 0) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  // Cards tilt a little under the mouse (only with a real mouse, and not with reduced motion).
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const off: (() => void)[] = []
    document.querySelectorAll<HTMLElement>('.tilt').forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.style.setProperty('--ry', `${((x - 0.5) * 6).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`)
      }
      const leave = () => {
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      off.push(() => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      })
    })
    return () => off.forEach((f) => f())
  }, [pathname])

  return null
}

function App() {
  return (
    <BookingProvider>
      <RouteEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/destiny" element={<Destiny />} />
          <Route path="/community" element={<Community />} />
          <Route path="/story" element={<Story />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BookingProvider>
  )
}

export default App
