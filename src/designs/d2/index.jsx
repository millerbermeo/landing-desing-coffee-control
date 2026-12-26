// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 2 · TUESTE OSCURO — editorial con tipografía cinética
// Titulares gigantes que alternan peso fino y negro, cintas que aceleran con el
// scroll, imágenes que aparecen con máscara y un menú a pantalla completa.
//
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio
//   Contact.jsx        vista Contacto
//   parts/Header.jsx   cabecera, menú a pantalla completa, cinta de precios
//   parts/Pricing.jsx  tabla de revista (escritorio) y lista de planes (móvil)
//   parts/Footer.jsx   pie de página
//   parts/ui.jsx       titulares, máscaras, rótulos que ruedan, botones
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/unbounded/wght.css'
import '@fontsource-variable/manrope/wght.css'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { useDesignMotion } from '../../motion/engine.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Footer from './parts/Footer.jsx'
import Header, { PriceTicker } from './parts/Header.jsx'
import { external } from './parts/ui.jsx'
import setup from './motion.js'

const MAIN_ID = 'd2-contenido'

export default function Design({ page }) {
  const root = useDesignMotion(setup)
  return (
    <div ref={root} className="d2 cc-oscuro relative min-h-screen font-manrope">
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="fixed left-4 top-4 z-[160] -translate-y-[300%] rounded-[0.375rem] bg-pergamino-200 px-5 py-3 font-bold text-cafe-950 focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <Header />
      <PriceTicker />
      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      <a
        href={whatsappFab.href}
        {...external}
        aria-label={whatsappFab.label}
        className="cc-fab d2-btn d2-btn-wa !fixed bottom-3 right-3 z-40 !min-h-[3rem] w-12 !p-0 lg:bottom-4 lg:right-4 lg:!min-h-[3.5rem] lg:w-14"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  )
}
