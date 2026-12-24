// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 1 · COSECHA — editorial, claro y cálido
// El catálogo impreso de un exportador de café convertido en página de producto:
// la guirnalda de cerezas como cabecera, titulares grandes en Fraunces alineados
// a la izquierda, reglas finas en lugar de tarjetas y el pergamino como único
// color de relleno.
//
//   index.jsx          fuentes, estilos y estructura común (cabecera, pie, WhatsApp)
//   Home.jsx           vista Inicio
//   Contact.jsx        vista Contacto
//   parts/Header.jsx   guirnalda, navegación, menú móvil, cinta de precios
//   parts/Pricing.jsx  tabla comparativa (escritorio) y pestañas por plan (móvil)
//   parts/Footer.jsx   pie de página
//   parts/ui.jsx       contenedor, botón de WhatsApp, títulos, ruta punteada
//   styles.css         todo lo que no es utilidad de Tailwind (bajo .d1)
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/nunito'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Footer from './parts/Footer.jsx'
import Header from './parts/Header.jsx'

const MAIN_ID = 'd1-contenido'

export default function Design({ page }) {
  const isContact = page === 'contacto'

  return (
    <div className="d1 relative min-h-screen font-nunito" style={{ '--d1-burlap': bg(img.burlap) }}>
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="absolute left-4 top-4 z-[100] -translate-y-[300%] rounded-full bg-cafe-900 px-5 py-3 font-bold text-[#FFFDF7] focus:translate-y-0"
      >
        Saltar al contenido
      </button>

      <Header />

      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        {isContact ? <Contact /> : <Home />}
      </main>

      <Footer band={!isContact} />

      <a
        href={whatsappFab.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappFab.label}
        className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-hoja-500 text-cafe-950 shadow-[0_10px_24px_-8px_rgba(15,68,38,0.6)] ring-1 ring-inset ring-hoja-800/20 transition-transform duration-200 hover:scale-105 hover:bg-hoja-400 motion-reduce:transition-none motion-reduce:hover:scale-100"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  )
}
