// ─────────────────────────────────────────────────────────────────────────────
// DISEÑO 6 · VITRINA — comercial y directo
// Toma la estructura de mascontrol.com.co (la marca hermana) y la lleva a los
// cafés y la miel de Coffee Control: pestañas colgantes, mascota con globo,
// "¿Te llamamos?", módulos con letrero, pestañas y bandas de color.
//
//   motion.js          todas las animaciones
//   Home.jsx           vista Inicio
//   Contact.jsx        vista Contacto
//   parts/Header.jsx   pestañas de arriba, menú y menú móvil
//   parts/CallMe.jsx   formulario "¿Te llamamos?" (sale por WhatsApp)
//   parts/Tabs.jsx     "Tu comercializadora inteligente"
//   parts/Pricing.jsx  planes y tabla comparativa
//   parts/Footer.jsx   pie
//   parts/Fab.jsx      botón flotante de WhatsApp
//   parts/ui.jsx       botones, titulares, letreros, notas, ondas
//
// Los rótulos propios están en `vitrina`, dentro de src/data/content.js.
// ─────────────────────────────────────────────────────────────────────────────
import '@fontsource-variable/rubik/wght.css'
import '@fontsource-variable/rubik/wght-italic.css'
import '@fontsource-variable/merienda/wght.css'
import './styles.css'

import { referencePrices } from '../../data/content.js'
import { useDesignMotion } from '../../motion/engine.js'
import Marquee from '../../shared/Marquee.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Fab from './parts/Fab.jsx'
import Footer from './parts/Footer.jsx'
import Header from './parts/Header.jsx'
import setup from './motion.js'

const MAIN_ID = 'd6-contenido'

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
function PriceTape() {
  if (!referencePrices.items.length) return null
  return (
    <aside aria-label={referencePrices.label} className="bg-cafe-900 py-2.5 text-claro">
      <Marquee duration={44}>
        <span className="mx-8 font-semibold text-pergamino-200">{referencePrices.label}</span>
        {referencePrices.items.map((item) => (
          <span key={item.label} className="mx-8 whitespace-nowrap">
            {item.label} <strong className="ml-2 tabular-nums">{item.value}</strong>
          </span>
        ))}
      </Marquee>
    </aside>
  )
}

export default function Design({ page }) {
  const root = useDesignMotion(setup)
  return (
    <div ref={root} className="d6 relative min-h-screen font-rubik">
      <button
        type="button"
        onClick={() => document.getElementById(MAIN_ID)?.focus()}
        className="fixed left-4 top-4 z-[90] -translate-y-[300%] rounded-[12px] bg-cafe-900 px-5 py-3 font-semibold text-claro focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <Header />
      <PriceTape />
      <main id={MAIN_ID} tabIndex={-1} className="overflow-x-clip outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      <Fab />
    </div>
  )
}
