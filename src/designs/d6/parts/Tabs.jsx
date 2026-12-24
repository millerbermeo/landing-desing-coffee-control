import { useRef, useState } from 'react'
import { ChartColumn, FolderKanban, Package, Route } from 'lucide-react'
import { links, pricing, smart, vitrina } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { Button, Tick } from './ui.jsx'

const ICONS = { inventarios: Package, analitica: ChartColumn, organizacion: FolderKanban, trazabilidad: Route }

// Primer plan que incluye una fila de la tabla de precios.
const planFrom = (label) => {
  const row = pricing.comparison.find((r) => r.label === label)
  return row ? pricing.plans[row.values.findIndex((v) => v !== false)]?.name : undefined
}

/** Los cuatro paneles ocupan la misma celda: al cambiar, la página no salta. */
export default function Tabs() {
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const { items } = smart

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : step ? (active + step + items.length) % items.length : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    list.current.children[next].focus()
  }

  return (
    <div data-reveal className="overflow-hidden rounded-[22px] bg-superficie-clara shadow-[0_24px_60px_-34px_rgb(var(--cafe-950)/0.5)] ring-1 ring-cafe-200/80">
      <div ref={list} role="tablist" aria-label={smart.title} onKeyDown={onKeyDown} className="grid grid-cols-2 gap-px bg-cafe-700 lg:grid-cols-4">
        {items.map((item, i) => {
          const Icon = ICONS[item.key]
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`d6-tab-${item.key}`}
              aria-controls={`d6-panel-${item.key}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="d6-tabbtn"
            >
              <Icon aria-hidden="true" size={20} strokeWidth={2.2} className="shrink-0" />
              {item.title}
            </button>
          )
        })}
      </div>
      <div className="grid">
        {items.map((item, i) => {
          const copy = vitrina.tabs[item.key]
          return (
            <div
              key={item.key}
              role="tabpanel"
              id={`d6-panel-${item.key}`}
              aria-labelledby={`d6-tab-${item.key}`}
              inert={i !== active}
              data-active={i === active}
              className="d6-panel grid items-center gap-x-14 gap-y-10 p-6 pt-10 [grid-area:1/1] sm:p-10 lg:grid-cols-2 lg:p-14"
            >
              <div className="d6-panel-art relative mx-2 mb-4 sm:mx-6 lg:mx-0">
                <span aria-hidden="true" className="d6-blob absolute -inset-x-5 -bottom-7 -top-6 bg-pergamino-200" />
                <Img asset={img.smart[item.key]} className="relative aspect-[474/300] h-auto w-full rounded-[18px] object-cover" />
                <p className="d6-card-float -right-3 -top-5 rotate-3 lg:-right-6">
                  <Tick className="bg-pergamino-400 text-cafe-950" />
                  {copy.cards[0]}
                </p>
                <p className="d6-card-float -bottom-5 -left-3 -rotate-3 lg:-left-6">
                  <Tick className="bg-pergamino-400 text-cafe-950" />
                  {copy.cards[1]}
                </p>
              </div>
              <div className="d6-panel-text">
                <h3 className="d6-title text-[1.75rem] lg:text-[2.125rem]">{item.title}</h3>
                <p className="mt-3 max-w-[32rem] text-[1.0625rem] text-cafe-700">{copy.body}</p>
                <ul className="mt-6 space-y-2">
                  {copy.rows.map((row) => (
                    <li key={row} className="flex min-h-[42px] items-center gap-3 rounded-[10px] bg-cafe-50 px-3.5 py-2 font-medium">
                      <Tick className="bg-cafe-700 text-claro" />
                      <span className="flex-1 leading-snug">{row}</span>
                      <span className="shrink-0 text-[0.8125rem] font-normal text-cafe-600">Desde {planFrom(row)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button page="inicio" section="precios">
                    Ver planes
                  </Button>
                  <Button tone="linea" href={links.propuestaComercial}>
                    Propuesta comercial
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
