// Diseño 3 · Bento — todo el sitio es un mosaico de baldosas redondeadas.
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource-variable/figtree/wght.css'
import './styles.css'
import { bg, img } from '../../data/assets.js'
import Header, { PriceStrip } from './parts/Header.jsx'
import Footer, { Fab } from './parts/Footer.jsx'
import Home from './Home.jsx'
import Contact from './Contact.jsx'

export default function Design({ page }) {
  const skipToContent = () => document.getElementById('d3-contenido')?.focus()
  return (
    <div
      className="d3 relative min-h-screen overflow-x-clip bg-[#F5EFE2] font-figtree text-cafe-950"
      style={{ '--d3-burlap': bg(img.burlap) }}
    >
      <button
        type="button"
        onClick={skipToContent}
        className="fixed left-3 top-3 z-[90] min-h-[48px] -translate-y-[200%] rounded-full bg-cafe-900 px-5 font-bold text-cafe-50 focus:translate-y-0"
      >
        Saltar al contenido
      </button>
      <Header />
      <PriceStrip />
      <main id="d3-contenido" tabIndex={-1} className="outline-none">
        {page === 'contacto' ? <Contact /> : <Home />}
      </main>
      <Footer />
      <Fab />
    </div>
  )
}
