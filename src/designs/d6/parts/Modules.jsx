import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { features, vitrina, whatsappWith } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { MODULE_ICONS } from './Console.jsx'
import { external } from './ui.jsx'

const copy = vitrina.modules
const { items } = features

function Ask({ item }) {
  return (
    <a href={whatsappWith(copy.message(item.title))} {...external} className="d6-ask">
      <WhatsAppIcon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
      {copy.ask}
      <span className="sr-only">: {item.title}</span>
    </a>
  )
}

/** Ficha del sistema que acompaña a la foto. */
function Card({ item, className = '' }) {
  return (
    <div aria-hidden="true" className={`d6-mini ${className}`}>
      <p className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">{item.title}</span>
        <span className="text-[0.75rem] text-cafe-600">{vitrina.example}</span>
      </p>
      <ul className="mt-2">
        {copy.cards[item.key].map((row) => (
          <li key={row.label} className="border-t border-cafe-950/10 py-2.5 first:border-0">
            <span className="flex justify-between gap-4">
              <span className="text-cafe-700">{row.label}</span>
              <span className="font-semibold tabular-nums">{row.value}</span>
            </span>
            {row.bar ? (
              <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-cafe-950/10">
                <span className="d6-mini-bar block h-full rounded-full bg-cafe-800" style={{ width: `${row.bar * 100}%` }} />
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Escritorio: lista que avanza sola y escenario al lado. La barra del módulo
    activo es una animación CSS; al terminar, pasa al siguiente. Elegir uno a mano
    detiene el recorrido. */
function Tour() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [seen, setSeen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.45 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  const pick = (i) => {
    setActive((i + items.length) % items.length)
    setAuto(false)
  }
  const Current = MODULE_ICONS[items[active].key]

  return (
    <div ref={box} data-run={auto && seen} className="d6-tour mt-14 hidden gap-12 lg:grid lg:grid-cols-[1fr_1.2fr]">
      <div className="flex min-h-[35rem] flex-col">
        <ul>
          {items.map((item, i) => {
            const Icon = MODULE_ICONS[item.key]
            const on = i === active
            return (
              <li key={item.key} data-active={on} className="d6-stop">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`d6-modulo-${item.key}`}
                    onClick={() => pick(i)}
                    className="flex h-[3.875rem] w-full items-center gap-4 text-left text-[1.375rem] font-semibold tracking-[-0.02em]"
                  >
                    <span aria-hidden="true" className="d6-stop-icon">
                      <Icon size="1.1875rem" strokeWidth={2} />
                    </span>
                    {item.title}
                  </button>
                </h3>
                <div id={`d6-modulo-${item.key}`} inert={!on} className="d6-fold">
                  <div className="overflow-hidden">
                    <p className="max-w-[30rem] pl-[3.25rem] text-cafe-700">{item.body}</p>
                    <div className="pb-5 pl-[3.25rem] pt-3">
                      <Ask item={item} />
                    </div>
                  </div>
                </div>
                <span aria-hidden="true" className="d6-stop-line">
                  {on ? <span key={active} onAnimationEnd={() => setActive((active + 1) % items.length)} /> : null}
                </span>
              </li>
            )
          })}
        </ul>
        <button type="button" onClick={() => setAuto(!auto)} className="d6-tour-toggle mt-auto flex h-11 items-center gap-2 self-start text-[0.9375rem] text-cafe-700 hover:text-cafe-950">
          {auto ? <Pause aria-hidden="true" size="1rem" /> : <Play aria-hidden="true" size="1rem" />}
          {auto ? copy.pause : copy.play}
        </button>
      </div>
      <div data-glow className="d6-stage relative overflow-hidden rounded-[1.75rem] bg-pergamino-200">
        <div className="d6-stage-bar">
          <span className="flex items-center gap-2.5 font-semibold">
            <Current aria-hidden="true" size="1.125rem" />
            {items[active].title}
          </span>
          <span className="flex items-center gap-1">
            <span aria-hidden="true" className="mr-2 text-[0.875rem] tabular-nums text-cafe-700">
              {active + 1} de {items.length}
            </span>
            <button type="button" onClick={() => pick(active - 1)} aria-label="Módulo anterior">
              <ChevronLeft aria-hidden="true" size="1.25rem" />
            </button>
            <button type="button" onClick={() => pick(active + 1)} aria-label="Módulo siguiente">
              <ChevronRight aria-hidden="true" size="1.25rem" />
            </button>
          </span>
        </div>
        {items.map((item, i) => (
          <div key={item.key} data-active={i === active} className="d6-scene absolute inset-0">
            <Img asset={img.features[item.key]} className="d6-scene-photo absolute left-[8%] top-[16%] h-[54%] w-auto" />
            <Card item={item} className="d6-scene-card absolute bottom-[8%] right-[6%] w-[20rem]" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Móvil y tableta: las mismas fichas en un carrusel que se arrastra. */
function Carousel() {
  const list = useRef(null)
  const [at, setAt] = useState({ i: 0, p: 0 })
  const move = () => {
    const el = list.current
    const p = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)
    setAt({ i: Math.round(p * (items.length - 1)), p })
  }
  const go = (i) => {
    const el = list.current
    const card = el.children[Math.max(0, Math.min(items.length - 1, i))]
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior })
  }
  return (
    <div className="lg:hidden">
      <ul ref={list} onScroll={move} tabIndex={0} aria-label={features.titleTop} className="d6-carousel relative -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
        {items.map((item) => {
          const Icon = MODULE_ICONS[item.key]
          return (
            <li key={item.key} className="flex w-[84%] max-w-[23.75rem] shrink-0 snap-center flex-col overflow-hidden rounded-[1.5rem] bg-cafe-50 ring-1 ring-inset ring-cafe-950/10">
              <div className="d6-stage grid h-[14.375rem] place-items-center bg-pergamino-200">
                <Img asset={img.features[item.key]} className="h-[12.25rem] w-auto" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="flex items-center gap-3 text-[1.5rem] font-semibold tracking-[-0.02em]">
                  <Icon aria-hidden="true" size="1.375rem" />
                  {item.title}
                </h3>
                <p className="mb-4 mt-2 flex-1 text-cafe-700">{item.body}</p>
                <Ask item={item} />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="mt-4 flex items-center gap-4">
        <div aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-cafe-950/10">
          <span className="block h-full rounded-full bg-cafe-900" style={{ width: `${100 / items.length}%`, transform: `translateX(${at.p * (items.length - 1) * 100}%)` }} />
        </div>
        <span aria-hidden="true" className="text-[0.875rem] tabular-nums text-cafe-700">
          {at.i + 1} de {items.length}
        </span>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(at.i - 1)} disabled={at.i === 0} aria-label="Módulo anterior" className="d6-round">
            <ChevronLeft aria-hidden="true" size="1.25rem" />
          </button>
          <button type="button" onClick={() => go(at.i + 1)} disabled={at.i === items.length - 1} aria-label="Módulo siguiente" className="d6-round">
            <ChevronRight aria-hidden="true" size="1.25rem" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Modules() {
  return (
    <>
      <Tour />
      <Carousel />
    </>
  )
}
