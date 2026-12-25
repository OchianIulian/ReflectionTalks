// Two languages, one site: English at the root, Dutch one folder deeper, under /nl/.
// The address decides the language when the page loads, so every page can be linked to in either
// language. Switching language loads the same page at the other address.
export type Lang = 'en' | 'nl'

const BASE = import.meta.env.BASE_URL // '/' locally, '/ReflectionTalks/<variant>/' on GitHub Pages
const NL = `${BASE}nl`
const KEY = 'rt-lang'

const path = window.location.pathname
export const lang: Lang = path === NL || path.startsWith(`${NL}/`) ? 'nl' : 'en'

// What the router treats as its root: inside /nl every link stays Dutch on its own.
export const routerBase = lang === 'nl' ? NL : BASE

// The full address of a page (a router path such as /story) in a language.
export const addressIn = (target: Lang, to: string) => (target === 'nl' ? `${NL}${to}` : `${BASE}${to.slice(1)}`)

// The visitor's own choice, kept in the browser: chosen once, never asked again.
export function savedLang(): Lang | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'en' || v === 'nl' ? v : null
  } catch {
    return null // storage blocked: nothing remembered
  }
}

export function saveLang(choice: Lang) {
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // storage blocked: the choice simply lasts for this visit
  }
}

// Someone who chose Dutch before and comes back through the English front door goes to the Dutch one.
// Only the front door: a link to a specific page was sent on purpose, in that language.
export const sendToSavedLang = () => lang === 'en' && path === BASE && savedLang() === 'nl'

// The language the browser prefers among ours, if it names one of them.
export function browserLang(): Lang | null {
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = l.toLowerCase()
    if (code.startsWith('nl')) return 'nl'
    if (code.startsWith('en')) return 'en'
  }
  return null
}

// Tells search engines that the same page exists in the other language.
export function markAlternates(to: string) {
  const links: [string, Lang][] = [
    ['en', 'en'],
    ['nl', 'nl'],
    ['x-default', 'en'],
  ]
  for (const [hreflang, target] of links) {
    let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`)
    if (!el) {
      el = document.createElement('link')
      el.rel = 'alternate'
      el.hreflang = hreflang
      document.head.append(el)
    }
    el.href = `${window.location.origin}${addressIn(target, to)}`
  }
}
