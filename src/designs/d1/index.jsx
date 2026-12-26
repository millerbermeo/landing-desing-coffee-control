// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 1 · COSECHA — narrativa con scroll
// La página se lee como una historia: escenas que se fijan, piezas que viajan a
// su sitio y un grano que madura en la cabecera a medida que se avanza.
//
//   index.jsx          fuentes, estilos y estructura común
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio
//   Contact.jsx        vista Contacto
//   parts/Header.jsx   navegación, barra de progreso, menú móvil, cinta de precios
//   parts/Pricing.jsx  hojas que se apilan (escritorio) y pestañas por plan (móvil)
//   parts/Footer.jsx   pie de página
//   parts/ui.jsx       contenedor, botones, rótulos de capítulo, títulos
//   parts/Rail.jsx     índice de capítulos (escritorio)
//   three/             cereza que madura y granos de la portada
//   styles.css         todo lo que no es utilidad de Tailwind (bajo .d1)
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/nunito'
import './styles.css'

import { whatsappFab } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { useDesignMotion } from '../../motion/engine.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Footer from './parts/Footer.jsx'
import Header from './parts/Header.jsx'
import Rail from './parts/Rail.jsx'
import setup from './motion.js'

const MAIN_ID = 'd1-contenido'

export default function Design({ page }) {
  const isContact = page === 'contacto'
  const root = useDesignMotion(setup)

  return (
    <div ref={root} className="d1 relative min-h-screen font-nunito" style={{ '--d1-burlap': bg(img.burlap) }}>
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="absolute left-4 top-4 z-[100] -translate-y-[300%] rounded-full bg-cafe-900 px-5 py-3 font-bold text-fondo-cosecha focus:translate-y-0"
      >
        Saltar al contenido
      </button>

      <Header />

      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        {isContact ? <Contact /> : <Home />}
      </main>

      <Footer band={!isContact} />

      {isContact ? null : <Rail />}

      <a
        href={whatsappFab.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappFab.label}
        className="cc-fab d1-fab fixed bottom-3 right-3 z-40 lg:bottom-4 lg:right-4 lg:h-14 lg:w-14 grid h-12 w-12 place-items-center rounded-full bg-wa text-wa-texto shadow-[0_0.625rem_1.5rem_-0.5rem_rgb(var(--cafe-950)/0.6)]"
      >
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  )
}
