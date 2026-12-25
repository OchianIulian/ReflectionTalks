import { Fragment } from 'react'
import { useLocation } from 'react-router-dom'
import { ui } from '../data/content'
import { addressIn, lang, saveLang, type Lang } from '../lib/lang'

const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'nl', short: 'NL', name: 'Nederlands' },
]

// EN · NL: the language you are reading stands out, the other one opens the same page in it.
export default function LangSwitch({ className = '' }: { className?: string }) {
  const { pathname } = useLocation()

  return (
    <div className={`lang ${className}`} role="group" aria-label={ui.language}>
      {LANGS.map((l, i) => (
        <Fragment key={l.code}>
          {i > 0 && (
            <span className="lang__sep" aria-hidden="true">
              ·
            </span>
          )}
          {l.code === lang ? (
            <span className="lang__item is-current" aria-current="true" title={l.name}>
              {l.short}
            </span>
          ) : (
            <a
              className="lang__item"
              href={addressIn(l.code, pathname)}
              hrefLang={l.code}
              lang={l.code}
              aria-label={l.name}
              title={l.name}
              onClick={() => saveLang(l.code)}
            >
              {l.short}
            </a>
          )}
        </Fragment>
      ))}
    </div>
  )
}
