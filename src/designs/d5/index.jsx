import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/standard.css'
import './styles.css'

import { useRef } from 'react'
import Home from './Home.jsx'
import Contact from './Contact.jsx'
import { Footer, Header, ReferenceStrip, UtilityBar, WhatsAppFab } from './parts/Chrome.jsx'
import { MobileProgress, RouteRail, RouteSpine } from './parts/Route.jsx'

// ─────────────────────────────────────────────────────────────────────────────
// Diseño 5 · Ruta
// La página es el recorrido del grano: una línea de puntos color cereza baja
// por el margen, cada sección es una parada y un grano la recorre con el scroll.
// Blanco + rojo cereza; Bricolage Grotesque (titulares) + Instrument Sans (texto).
// ─────────────────────────────────────────────────────────────────────────────

// Paradas del riel de la derecha: { id de la sección, rótulo }
const STOPS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'caracteristicas', label: 'Características' },
  { id: 'precios', label: 'Precios' },
  { id: 'futuro', label: 'Futuro' },
  { id: 'video', label: 'Video' },
  { id: 'inteligente', label: 'Inteligente' },
  { id: 'llamanos', label: 'Contacto' },
]

export default function Design({ page }) {
  const scope = useRef(null)
  const isContact = page === 'contacto'

  return (
    <div className="d5 min-h-screen bg-white font-instrument text-cafe-950">
      <button
        type="button"
        onClick={() => document.getElementById('d5-main')?.focus()}
        className="fixed left-4 top-4 z-[90] -translate-y-[300%] rounded-full bg-cafe-950 px-5 py-3 font-semibold text-white focus-visible:translate-y-0"
      >
        Saltar al contenido
      </button>

      <MobileProgress />
      <UtilityBar />
      <ReferenceStrip />
      <Header />

      {/* Todo lo que recorre la ruta: de la guirnalda al pie */}
      <div ref={scope} className="relative isolate -mt-[76px]">
        <RouteSpine key={page} scopeRef={scope} />
        <main id="d5-main" tabIndex={-1} className="outline-none">
          {isContact ? <Contact /> : <Home />}
        </main>
        <Footer />
      </div>

      {!isContact && <RouteRail stops={STOPS} />}
      <WhatsAppFab />
    </div>
  )
}
