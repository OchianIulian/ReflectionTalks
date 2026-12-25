import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { texts } from '../data/content'
import { addressIn, browserLang, lang, saveLang, savedLang } from '../lib/lang'

// A quiet note for someone whose browser speaks the other language: one tap to switch, one to stay.
// It never switches by itself, and once either is chosen it does not come back.
export default function LangHint() {
  const { pathname } = useLocation()
  const [other] = useState(() => {
    const wanted = browserLang()
    return wanted && wanted !== lang && !savedLang() ? wanted : null
  })
  const [shown, setShown] = useState(false)

  // after the first screen has settled, so it does not compete with the page
  useEffect(() => {
    if (!other) return
    const t = window.setTimeout(() => setShown(true), 2200)
    return () => window.clearTimeout(t)
  }, [other])

  // on phones the floating booking button steps aside while the note is there
  useEffect(() => {
    document.documentElement.classList.toggle('has-lang-hint', shown)
    return () => document.documentElement.classList.remove('has-lang-hint')
  }, [shown])

  if (!other || !shown) return null
  const words = texts[other].ui.invite

  const stay = () => {
    saveLang(lang)
    setShown(false)
  }

  return (
    <aside className="lang-hint" lang={other} aria-label={words.question}>
      <p>{words.question}</p>
      <a className="lang-hint__go" href={addressIn(other, pathname)} hrefLang={other} onClick={() => saveLang(other)}>
        {words.action}
      </a>
      <button type="button" className="lang-hint__close" aria-label={words.close} onClick={stay}>
        <span />
        <span />
      </button>
    </aside>
  )
}
