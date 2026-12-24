import '@fontsource-variable/big-shoulders-stencil/standard.css'
import '@fontsource-variable/archivo/standard.css'
import './styles.css'

import { bg, img } from '../../data/assets.js'
import Header from './parts/Header.jsx'
import Footer, { WhatsAppFab } from './parts/Footer.jsx'
import Home from './Home.jsx'
import Contact from './Contact.jsx'

// ─────────────────────────────────────────────────────────────────────────────
// Diseño 4 · Fique
// El lenguaje de los costales de exportación: titulares en esténcil estampados
// sobre fique, bloques planos de color, bordes gruesos y sombras duras.
// ─────────────────────────────────────────────────────────────────────────────

export default function Design({ page }) {
  return (
    <div
      className="d4 min-h-screen bg-[#F2E6CC] font-archivo text-[1.0625rem] text-cafe-950"
      style={{ '--d4-burlap-img': bg(img.burlap) }}
    >
      {/* Filtro de "tinta": borde levemente irregular y poros, como un esténcil
          pintado sobre tela. Lo usan los elementos con la clase .d4-ink */}
      <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute">
        <filter id="d4-rough" x="-3%" y="-12%" width="106%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.5 0.9" numOctaves="1" seed="3" result="specks" />
          <feColorMatrix in="specks" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -11 3.55" result="holes" />
          <feComposite in="rough" in2="holes" operator="out" />
        </filter>
        <filter id="d4-rough-sm" x="-4%" y="-12%" width="108%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <a
        href="#d4-main"
        onClick={(e) => {
          // La vista vive en el hash (#/ y #/contacto): no se puede navegar a #d4-main
          e.preventDefault()
          const main = document.getElementById('d4-main')
          main?.focus({ preventScroll: true })
          main?.scrollIntoView()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[190] focus:border-[3px] focus:border-cafe-950 focus:bg-pergamino-300 focus:px-4 focus:py-3 focus:font-bold"
      >
        Saltar al contenido
      </a>

      <Header />
      <main id="d4-main" tabIndex={-1} className="outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
