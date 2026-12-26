// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 4 · FIQUE — inmersivo, con profundidad
// La página se ve como una película: barras de formato ancho, escenas fijas que
// se recorren con el scroll, capas que siguen al cursor, un tramo horizontal y
// un telón de fique que se abre.
//
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio (una función por escena)
//   Contact.jsx        vista Contacto
//   parts/Frame.jsx    barras superior e inferior, menú móvil, cinta de precios
//   parts/Pricing.jsx  planes
//   parts/Footer.jsx   pie de página
//   parts/ui.jsx       capas, titulares estampados, botones, follaje
//   parts/Reel.jsx     índice de escenas y riel del recorrido (parts/nav.js)
//   three/             costal estampado y granos suspendidos
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/big-shoulders-stencil/standard.css'
import '@fontsource-variable/archivo/standard.css'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { useDesignMotion } from '../../motion/engine.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Footer from './parts/Footer.jsx'
import { BottomBar, PriceTape, TopBar } from './parts/Frame.jsx'
import { external } from './parts/ui.jsx'
import setup from './motion.js'

const MAIN_ID = 'd4-contenido'

export default function Design({ page }) {
  const root = useDesignMotion(setup)
  return (
    <div ref={root} className="d4 relative min-h-screen font-archivo" >
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="fixed left-4 top-3 z-[90] -translate-y-[300%] bg-pergamino-200 px-5 py-2.5 font-bold text-cafe-950 focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <TopBar />
      <PriceTape />
      <main id={MAIN_ID} tabIndex={-1} className="relative outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      <BottomBar page={page === 'contacto' ? 'contacto' : 'inicio'} />
      <a
        href={whatsappFab.href}
        {...external}
        aria-label={whatsappFab.label}
        className="cc-fab cc-fab-fijo fixed bottom-3 right-3 z-40 grid h-12 w-12 lg:h-14 lg:w-14 place-items-center bg-wa text-wa-texto lg:bg-hoja-500 lg:text-cafe-950 transition-transform duration-300 ease-out hover:-translate-y-1 active:scale-90 motion-reduce:transition-none lg:right-6"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  )
}
