import { useState } from 'react'
import { vitrina } from '../../../data/content.js'
import historial from '../capturas/historial.webp'
import inicio from '../capturas/inicio.webp'
import liquidacion from '../capturas/liquidacion.webp'
import taza from '../capturas/taza.webp'
import { Container } from './ui.jsx'

const W = 2000
const H = 1250

// Zonas de cada captura, en fracciones de su ancho y su alto. `lens` es el
// recorte que se amplía en escritorio; `phone`, la esquina que se ve en celular,
// donde la captura completa no se podría leer.
const SHOTS = {
  inicio: { src: inicio, lens: { x: 0.787, y: 0.09, w: 0.197, h: 0.142 }, phone: { x: 0.18, y: 0.06 } },
  historial: { src: historial, lens: { x: 0.725, y: 0.392, w: 0.19, h: 0.12 }, phone: { x: 0.25, y: 0.333 } },
  taza: { src: taza, lens: { x: 0.083, y: 0.562, w: 0.14, h: 0.066 }, phone: { x: 0.14, y: 0.333 } },
  liquidacion: { src: liquidacion, lens: { x: 0.752, y: 0.43, w: 0.17, h: 0.072 }, phone: { x: 0.65, y: 0.3 } },
}

const copy = vitrina.inside

/** Pantallas reales del sistema. La nueva se despliega encima de la anterior. */
export default function Inside() {
  const [{ now, before }, setView] = useState({ now: 0, before: -1 })
  const pick = (i) => i !== now && setView({ now: i, before: now })
  const { lens } = SHOTS[copy.screens[now].key]

  return (
    <section id="por-dentro" className="overflow-x-clip pt-20 lg:pt-32">
      <Container>
        <div className="grid items-end gap-x-14 gap-y-4 lg:grid-cols-[1.35fr_1fr]">
          <h2 data-rise className="d6-title text-[2.25rem] sm:text-[3.25rem]">
            {copy.title}
          </h2>
          <p data-reveal className="text-cafe-700 lg:text-[1.0625rem]">
            {copy.intro}
          </p>
        </div>
        <div data-reveal className="d6-inside-tabs">
          {copy.screens.map((s, i) => (
            <button key={s.key} type="button" aria-pressed={i === now} onClick={() => pick(i)} className="d6-inside-tab">
              {s.name}
            </button>
          ))}
        </div>
        <div data-inside className="relative mt-5">
          <div className="d6-inside-frame">
            {copy.screens.map((s, i) => {
              const { src, phone } = SHOTS[s.key]
              return (
                <img
                  key={s.key}
                  src={src}
                  width={W}
                  height={H}
                  alt={i === now ? s.alt : ''}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  data-state={i === now ? 'now' : i === before ? 'before' : 'off'}
                  data-moved={before >= 0}
                  className="d6-inside-shot"
                  style={{ '--x': `${-phone.x * 100}%`, '--y': `${-phone.y * 100}%` }}
                />
              )
            })}
          </div>
          <div aria-hidden="true" key={now} className="d6-inside-lens" style={{ aspectRatio: `${lens.w * W} / ${lens.h * H}` }}>
            <img
              src={SHOTS[copy.screens[now].key].src}
              alt=""
              loading="lazy"
              draggable={false}
              style={{ width: `${100 / lens.w}%`, transform: `translate(${-lens.x * 100}%, ${-lens.y * 100}%)` }}
            />
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-x-10 gap-y-3 lg:mt-7 lg:flex-row lg:items-start lg:justify-between lg:pl-[34%]">
          <p aria-live="polite" className="max-w-[34rem] text-[1.0625rem] font-medium">
            {copy.screens[now].body}
          </p>
          <p className="shrink-0 text-[0.875rem] text-cafe-600 lg:pt-0.5">{copy.note}</p>
        </div>
      </Container>
    </section>
  )
}
