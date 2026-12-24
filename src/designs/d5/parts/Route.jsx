import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePageScroll, usePrefersReducedMotion } from '../../../shared/motion.jsx'
import { CoffeeBeanIcon } from '../../../shared/icons.jsx'
import { scrollToSection } from '../../../app/AppContext.jsx'

// ─────────────────────────────────────────────────────────────────────────────
// LA RUTA
//
//  · <RouteSpine>     línea de puntos (SVG) que baja por el margen izquierdo y
//                     el grano que la recorre con el scroll: el tramo ya
//                     recorrido queda en color pleno y el que falta, tenue.
//                     Solo escritorio.
//  · <RouteRail>      riel fijo a la derecha con las paradas de la página.
//  · <MobileProgress> barra fina de avance para móvil y tableta.
//
// La línea no tiene medidas fijas: se dibuja a partir de marcas en el HTML.
//   data-route-start / data-route-end → dónde nace y dónde termina
//   data-route-section                → cada sección; la línea hace una curva al cruzar su borde superior
//   data-route-tone="dark"            → paneles oscuros: ahí la línea cambia a crema
//   data-route-pin                    → marcadores que se "llenan" cuando el grano pasa
// Si cambias el contenido o el tamaño de la ventana, se vuelve a medir sola.
// ─────────────────────────────────────────────────────────────────────────────

const DESKTOP = '(min-width: 1024px)'
const INK = '#A3161A' // cereza-600
const INK_ON_DARK = '#FAE999' // pergamino-200
const BEND = 96 // medio alto de cada curva (px)

// Trazo de la línea: puntos redondos
const DOTS = {
  stroke: 'url(#d5-route-ink)',
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeDasharray: '0.01 14',
}

const round = (n) => Math.round(n * 10) / 10
const clamp01 = (n) => Math.min(1, Math.max(0, n))

function buildGeometry(scope) {
  if (!window.matchMedia(DESKTOP).matches) return null
  const start = scope.querySelector('[data-route-start]')
  const end = scope.querySelector('[data-route-end]')
  if (!start || !end) return null

  const box = scope.getBoundingClientRect()
  const center = (el) => {
    const r = el.getBoundingClientRect()
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
  }
  const a = center(start)
  const z = center(end)
  const w = Math.round(box.width)
  const h = Math.round(box.height)
  const x = round(a.x)
  const amp = Math.round(Math.min(104, Math.max(60, w * 0.065)))

  let d = `M${x} ${round(a.y)}`
  let y = a.y
  const tops = [...scope.querySelectorAll('[data-route-section]')]
    .map((el) => el.getBoundingClientRect().top - box.top)
    .sort((p, q) => p - q)
  for (const b of tops) {
    if (b - BEND < y + 24 || b + BEND > z.y - 24) continue
    const out = x + amp
    d += ` V${round(b - BEND)} C${x} ${round(b - BEND / 2)} ${out} ${round(b - BEND / 2)} ${out} ${round(b)}`
    d += ` S${x} ${round(b + BEND / 2)} ${x} ${round(b + BEND)}`
    y = b + BEND
  }
  d += ` V${round(z.y)}`

  const tones = [...scope.querySelectorAll('[data-route-tone="dark"]')]
    .map((el) => {
      const r = el.getBoundingClientRect()
      return [clamp01((r.top - box.top) / h), clamp01((r.bottom - box.top) / h)]
    })
    .sort((p, q) => p[0] - q[0])

  const pins = [...scope.querySelectorAll('[data-route-pin]')].map((el) => ({ el, y: center(el).y }))

  return { key: `${w}|${h}|${d}|${tones.join(';')}`, w, h, d, y0: a.y, y1: z.y, tones, pins }
}

export function RouteSpine({ scopeRef }) {
  const reduced = usePrefersReducedMotion()
  const [geo, setGeo] = useState(null)
  const [track, setTrack] = useState(null)
  const pathRef = useRef(null)
  const pinsRef = useRef([])

  const measure = useCallback(() => {
    const scope = scopeRef.current
    if (!scope) return
    const next = buildGeometry(scope)
    pinsRef.current = next?.pins ?? []
    setGeo((prev) => (prev && next && prev.key === next.key ? prev : next))
  }, [scopeRef])

  useEffect(() => {
    const scope = scopeRef.current
    if (!scope) return undefined
    let raf = 0
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          measure()
        })
    }
    schedule()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    observer?.observe(scope)
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)
    document.fonts?.ready?.then(schedule)
    const late = setTimeout(schedule, 800)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      clearTimeout(late)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [measure, scopeRef])

  // Muestras de la línea (x, y cada pocos píxeles) para ubicar el grano sin
  // consultar el SVG en cada cuadro.
  useLayoutEffect(() => {
    const path = pathRef.current
    if (!geo || !path) {
      setTrack(null)
      return
    }
    const length = path.getTotalLength()
    const n = Math.max(2, Math.ceil(length / 6))
    const xs = new Float32Array(n + 1)
    const ys = new Float32Array(n + 1)
    for (let i = 0; i <= n; i++) {
      const p = path.getPointAtLength((i / n) * length)
      xs[i] = p.x
      ys[i] = p.y
    }
    setTrack({ xs, ys, n, step: length / n })
  }, [geo])

  if (!geo) return null

  const stops = [{ at: 0, color: INK }]
  geo.tones.forEach(([from, to]) => {
    stops.push({ at: from, color: INK }, { at: from, color: INK_ON_DARK }, { at: to, color: INK_ON_DARK }, { at: to, color: INK })
  })
  stops.push({ at: 1, color: INK })

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[1]"
        width={geo.w}
        height={geo.h}
        viewBox={`0 0 ${geo.w} ${geo.h}`}
        fill="none"
        opacity={reduced ? 1 : 0.42}
      >
        <defs>
          <linearGradient id="d5-route-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.h}>
            {stops.map((s, i) => (
              <stop key={i} offset={s.at} stopColor={s.color} />
            ))}
          </linearGradient>
        </defs>
        <path ref={pathRef} d={geo.d} {...DOTS} />
      </svg>
      {track && <Bean geo={geo} track={track} pinsRef={pinsRef} reduced={reduced} />}
    </>
  )
}

/** El grano: baja por la línea a medida que avanza la página. */
function Bean({ geo, track, pinsRef, reduced }) {
  const { progress } = usePageScroll()
  // Con "menos movimiento" el grano se queda quieto al inicio de la ruta.
  const p = reduced ? 0 : progress
  const targetY = geo.y0 + p * (geo.y1 - geo.y0)

  // Las muestras van de arriba abajo: búsqueda binaria por altura.
  let lo = 0
  let hi = track.n
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (track.ys[mid] < targetY) lo = mid + 1
    else hi = mid
  }
  const i = Math.max(1, lo)
  const ya = track.ys[i - 1]
  const yb = track.ys[i]
  const t = yb > ya ? clamp01((targetY - ya) / (yb - ya)) : 0
  const x = track.xs[i - 1] + (track.xs[i] - track.xs[i - 1]) * t
  const y = ya + (yb - ya) * t
  const travelled = (i - 1 + t) * track.step

  useEffect(() => {
    pinsRef.current.forEach((pin) => {
      const passed = String(!reduced && pin.y <= y + 4)
      if (pin.el.dataset.passed !== passed) pin.el.dataset.passed = passed
    })
  }, [y, reduced, pinsRef, geo])

  // Tramo recorrido: una copia de la línea en color pleno, recortada a la
  // altura del grano. El recorte se mueve solo con transform (la caja sube y
  // su contenido baja lo mismo), así no hay repintado en cada cuadro.
  const cut = Math.round(y)

  return (
    <>
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[1] overflow-hidden will-change-transform"
          style={{ width: geo.w, height: geo.h, transform: `translate3d(0, ${cut - geo.h}px, 0)` }}
        >
          <svg
            className="will-change-transform"
            width={geo.w}
            height={geo.h}
            viewBox={`0 0 ${geo.w} ${geo.h}`}
            fill="none"
            style={{ transform: `translate3d(0, ${geo.h - cut}px, 0)` }}
          >
            <path d={geo.d} {...DOTS} />
          </svg>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[3] will-change-transform"
        style={{ transform: `translate3d(${round(x - 23)}px, ${round(y - 23)}px, 0)` }}
      >
        <div className="d5-bean">
          <span className="block" style={{ transform: `rotate(${round(travelled * 0.42)}deg)` }}>
            <CoffeeBeanIcon size={28} />
          </span>
        </div>
      </div>
    </>
  )
}

/** Riel fijo con las paradas de la vista Inicio (solo escritorio). */
export function RouteRail({ stops }) {
  const { y } = usePageScroll()
  const [current, setCurrent] = useState(stops[0].id)

  useEffect(() => {
    const line = window.innerHeight * 0.42
    let found = stops[0].id
    for (const stop of stops) {
      const el = document.getElementById(stop.id)
      if (el && el.getBoundingClientRect().top <= line) found = stop.id
    }
    setCurrent((prev) => (prev === found ? prev : found))
  }, [y, stops])

  return (
    <nav
      aria-label="Paradas del recorrido"
      className="group/rail fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ol className="relative flex flex-col items-center rounded-full bg-white py-2.5 shadow-[0_10px_30px_-12px_rgba(36,24,21,0.45)] ring-1 ring-cafe-950/10">
        <li aria-hidden="true" className="d5-dots-y absolute inset-y-6 left-1/2 -translate-x-1/2 opacity-40" />
        {stops.map((stop) => {
          const active = stop.id === current
          return (
            <li key={stop.id} className="relative">
              <button
                type="button"
                onClick={() => scrollToSection(stop.id)}
                aria-current={active ? 'step' : undefined}
                className="group/stop relative grid h-8 w-10 place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={
                    active
                      ? 'grid h-7 w-7 place-items-center rounded-full bg-cereza-600 text-white'
                      : 'h-3 w-3 rounded-full border-[2.5px] border-cereza-600 bg-white transition-transform duration-200 group-hover/stop:scale-125 motion-reduce:transition-none'
                  }
                >
                  {active && <CoffeeBeanIcon size={17} style={{ '--bean-crease': '#A3161A' }} />}
                </span>
                <span
                  className={`d5-label pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.8125rem] leading-none shadow-[0_6px_18px_-8px_rgba(36,24,21,0.5)] transition-opacity duration-200 motion-reduce:transition-none ${
                    active
                      ? 'bg-cafe-950 text-white opacity-0 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100 min-[1440px]:opacity-100'
                      : 'bg-white text-cafe-950 opacity-0 ring-1 ring-cafe-950/10 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100'
                  }`}
                >
                  {stop.label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** Barra de avance para móvil y tableta: el recorrido, en una línea. */
export function MobileProgress() {
  const { progress } = usePageScroll()
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 lg:hidden">
      <div
        className="h-full origin-left bg-cereza-600 will-change-transform"
        style={{ transform: `scaleX(${round(progress * 1000) / 1000})` }}
      />
    </div>
  )
}
