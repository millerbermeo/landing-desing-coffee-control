// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 5 · RUTA — minimalista premium
// Blanco, una idea por pantalla. Un grano color cereza es el hilo de todo: el
// mismo grano 3D rueda bajo el titular, recorre las características y baja por
// la ruta hasta el final.
//
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio (una función por pantalla)
//   Contact.jsx        vista Contacto
//   parts/Chrome.jsx   cabecera, menú móvil, ruta lateral, cinta de precios, pie
//   parts/Pricing.jsx  selector de plan
//   parts/ui.jsx       grano, botones magnéticos, cifras
//   three/             escena del grano 3D y el estado del viaje
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/standard.css'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { useDesignMotion } from '../../motion/engine.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import { Footer, Header, PriceTape, Route } from './parts/Chrome.jsx'
import { Bean, Traveler, external } from './parts/ui.jsx'
import setup from './motion.js'

const MAIN_ID = 'd5-contenido'

export default function Design({ page }) {
  const root = useDesignMotion(setup)
  return (
    <div ref={root} className="d5 relative min-h-screen font-instrument">
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="fixed left-4 top-4 z-[90] -translate-y-[300%] rounded-full bg-cereza-600 px-5 py-2.5 font-semibold text-fondo-ruta focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <Header />
      <PriceTape />
      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      {page === 'contacto' ? null : (
        <>
          <Route />
          <span aria-hidden="true" data-margin className="d5-dots-y d5-margin" />
        </>
      )}
      <Traveler />
      <a
        href={whatsappFab.href}
        {...external}
        aria-label={whatsappFab.label}
        className="cc-fab fixed bottom-3 right-3 z-40 grid h-12 w-12 lg:bottom-5 lg:right-4 lg:h-14 lg:w-14 place-items-center rounded-full bg-wa text-wa-texto transition-transform duration-300 ease-out hover:scale-110 active:scale-90 motion-reduce:transition-none"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
      <span aria-hidden="true" data-cursor-bean className="d5-cursor">
        <Bean size={22} />
      </span>
    </div>
  )
}
