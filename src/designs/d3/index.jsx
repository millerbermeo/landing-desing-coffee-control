// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 3 · BENTO — mosaico modular
// Riel lateral fijo con la navegación y piezas de tamaños desiguales que caen en
// su sitio, se inclinan con el cursor y tienen una mini animación propia.
//
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio
//   Contact.jsx        vista Contacto
//   parts/Rail.jsx     riel lateral, barra móvil, cinta de precios
//   parts/Minis.jsx    mini ilustraciones de las características
//   parts/Pricing.jsx  planes y tablero comparador
//   parts/Footer.jsx   pie de página
//   parts/ui.jsx       pieza del mosaico, flecha, botón de WhatsApp
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource-variable/figtree/wght.css'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { useDesignMotion } from '../../motion/engine.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Footer from './parts/Footer.jsx'
import { PriceStrip, Rail, TopBar } from './parts/Rail.jsx'
import { external } from './parts/ui.jsx'
import setup from './motion.js'

const MAIN_ID = 'd3-contenido'

export default function Design({ page }) {
  const root = useDesignMotion(setup)
  return (
    <div ref={root} className="d3 relative mx-auto min-h-screen max-w-[1920px] font-figtree xl:flex" style={{ '--burlap': bg(img.burlap) }}>
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="fixed left-3 top-3 z-[90] min-h-[48px] -translate-y-[200%] rounded-[18px] bg-cafe-900 px-5 font-bold text-cafe-50 focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <Rail />
      <TopBar />
      <div className="min-w-0 flex-1 overflow-x-clip p-3">
        <PriceStrip />
        <main id={MAIN_ID} tabIndex={-1} className="outline-none">
          {page === 'contacto' ? <Contact /> : <Home />}
        </main>
        <Footer />
      </div>
      <a
        href={whatsappFab.href}
        {...external}
        aria-label={whatsappFab.label}
        className="cc-fab d3-btn !fixed bottom-3 right-3 z-40 !min-h-[48px] w-12 lg:bottom-4 lg:right-4 lg:h-14 lg:w-14 !rounded-[20px] d3-btn-wa !p-0 shadow-[0_12px_26px_-10px_rgb(var(--cafe-950)/0.8)]"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  )
}
