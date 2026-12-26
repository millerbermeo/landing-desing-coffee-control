import { useEffect, useState } from 'react'
import { goToScene, goToStop } from './nav.js'

/** Ejecuta `read` al montar y en cada scroll o cambio de tamaño, una vez por cuadro. */
function useOnScroll(read, extra) {
  useEffect(() => {
    let frame = 0
    const queue = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          read()
        })
      }
    }
    const target = extra?.()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    target?.addEventListener('scroll', queue, { passive: true })
    queue()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      target?.removeEventListener('scroll', queue)
    }
    // `read` y `extra` solo leen el DOM: basta con montarlos una vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

const CHAPTERS = [
  { id: 'inicio', name: 'Portada' },
  { id: 'caracteristicas', name: 'Características' },
  { id: 'precios', name: 'Planes' },
  { id: 'futuro', name: 'El futuro', land: 0.7 },
  { id: 'video', name: 'En video', land: 0.9 },
  { id: 'inteligente', name: 'Comercializadora', land: 0.95 },
  { id: 'llamanos', name: 'Llámanos' },
]

/** Índice de escenas en la barra inferior: dice dónde vas y deja saltar. */
export function Chapters() {
  const [active, setActive] = useState(0)

  useOnScroll(() => {
    let now = 0
    CHAPTERS.forEach((c, i) => {
      const el = document.getElementById(c.id)
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) now = i
    })
    setActive(now)
  })

  return (
    <nav aria-label="Escenas de la página" className="d4-chapters pointer-events-auto">
      <ul className="flex">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className="d4-tick"
              aria-current={i === active ? 'true' : undefined}
              data-past={i < active ? '' : undefined}
              aria-label={c.name}
              onClick={() => goToScene(c.id, c.land)}
            >
              <span aria-hidden="true" />
              <em aria-hidden="true">{c.name}</em>
            </button>
          </li>
        ))}
      </ul>
      <p aria-hidden="true" className="d4-cap w-[11.5rem] truncate text-[0.9375rem] text-pergamino-200">
        <span className="mr-2 tabular-nums text-cafe-200">
          {active + 1}/{CHAPTERS.length}
        </span>
        {CHAPTERS[active].name}
      </p>
    </nav>
  )
}

/** Riel del recorrido horizontal: una parada por característica. */
export function StopRail({ items }) {
  const [active, setActive] = useState(-1)

  useOnScroll(
    () => {
      const stops = document.querySelectorAll('#caracteristicas [data-stop]')
      let best = -1
      let near = window.innerWidth * 0.55
      stops.forEach((el, i) => {
        const b = el.getBoundingClientRect()
        const d = Math.abs(b.left + b.width / 2 - window.innerWidth / 2)
        if (d < near) {
          near = d
          best = i
        }
      })
      setActive(best)
    },
    () => document.querySelector('#caracteristicas [data-track]'),
  )

  return (
    <ol className="d4-rail" style={{ '--fill': Math.max(0, active) / (items.length - 1) }}>
      {items.map((item, i) => (
        <li key={item.key}>
          <button type="button" className="d4-stop" aria-current={i === active ? 'step' : undefined} data-past={i < active ? '' : undefined} onClick={() => goToStop(i)}>
            <i aria-hidden="true" />
            <span className="sr-only lg:not-sr-only">{item.title}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}
