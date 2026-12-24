import '@fontsource-variable/unbounded/wght.css'
import '@fontsource-variable/manrope/wght.css'
import './styles.css'

import Contact from './Contact.jsx'
import Home from './Home.jsx'
import { Canopy, Header, PriceTicker, UtilityBar, WhatsAppFab } from './parts/Chrome.jsx'
import Footer from './parts/Footer.jsx'

// Diseño 2 · "Tueste oscuro": sala de control nocturna. Tueste oscuro, luz
// cálida, paneles de cristal y el dorado pergamino como acento luminoso.
export default function Design({ page }) {
  return (
    <div className="d2 relative min-h-screen bg-[#150E0B] font-manrope text-cafe-50 antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[190] focus:rounded-full focus:bg-pergamino-200 focus:px-5 focus:py-3 focus:font-bold focus:text-cafe-950"
        onClick={(e) => {
          e.preventDefault()
          const main = document.getElementById('contenido')
          main?.focus()
          main?.scrollIntoView()
        }}
      >
        Saltar al contenido
      </a>

      <UtilityBar />
      <Canopy />
      <Header />
      <PriceTicker />

      <main id="contenido" tabIndex={-1} className="relative outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>

      <Footer />
      <WhatsAppFab />
    </div>
  )
}
