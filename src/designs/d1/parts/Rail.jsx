import { useEffect, useState } from 'react'
import { scrollToSection } from '../../../app/AppContext.jsx'

// Índice de la historia: un punto por capítulo, pegado al borde derecho.
const STOPS = [
  { id: 'inicio', label: 'Portada' },
  { id: 'caracteristicas', label: 'Características' },
  { id: 'precios', label: 'Precios' },
  { id: 'futuro', label: 'El futuro' },
  { id: 'video', label: 'Video' },
  { id: 'inteligente', label: 'Tu comercializadora' },
  { id: 'llamanos', label: 'Llámenos' },
]

export default function Rail() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    STOPS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) watcher.observe(el)
    })
    return () => watcher.disconnect()
  }, [])

  return (
    <nav aria-label="Capítulos de la página" className="d1-rail">
      <ol>
        {STOPS.map(({ id, label }) => (
          <li key={id}>
            <button type="button" aria-current={active === id ? 'step' : undefined} onClick={() => scrollToSection(id)}>
              <span className="d1-rail-label">{label}</span>
              <span aria-hidden="true" className="d1-rail-dot" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
