import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { initCookieConsent } from './cookieconsent'

initCookieConsent()

// El título y la descripción de index.html son solo de respaldo (HTML sin JS).
// Se retiran para que no se dupliquen con los que <Seo> genera en cada ruta.
document.querySelectorAll('[data-seo-fallback]').forEach((el) => el.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
