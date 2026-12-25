import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { meta } from './data/content'
import { addressIn, lang, routerBase, sendToSavedLang } from './lib/lang'

if (sendToSavedLang()) {
  window.location.replace(addressIn('nl', '/'))
} else {
  // screen readers, translation tools and Google read the language from here
  document.documentElement.lang = lang
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename={routerBase} useTransitions={false}>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}
