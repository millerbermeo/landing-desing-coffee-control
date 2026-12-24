import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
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
      <WhatsAppIcon aria-hidden="true" className="h-[18px] w-[18px]" />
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

  return (
    <div ref={box} data-run={auto && seen} className="d6-tour mt-14 hidden gap-12 lg:grid lg:grid-cols-[1fr_1.2fr]">
      <div className="flex min-h-[590px] flex-col">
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
                    onClick={() => {
                      setActive(i)
                      setAuto(false)
                    }}
                    className="flex h-[66px] w-full items-center gap-4 text-left text-[1.375rem] font-semibold tracking-[-0.02em]"
                  >
                    <Icon aria-hidden="true" size={22} strokeWidth={1.9} />
                    {item.title}
                  </button>
                </h3>
                <div id={`d6-modulo-${item.key}`} inert={!on} className="d6-fold">
                  <div className="overflow-hidden">
                    <p className="max-w-[30rem] pl-[38px] text-cafe-700">{item.body}</p>
                    <div className="pb-5 pl-[38px] pt-3">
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
          {auto ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
          {auto ? copy.pause : copy.play}
        </button>
      </div>
      <div className="relative overflow-hidden rounded-[28px] bg-pergamino-200">
        {items.map((item, i) => (
          <div key={item.key} data-active={i === active} className="d6-scene absolute inset-0">
            <Img asset={img.features[item.key]} className="d6-scene-photo absolute left-[8%] top-[10%] h-[56%] w-auto" />
            <Card item={item} className="d6-scene-card absolute bottom-[8%] right-[6%] w-[320px]" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Móvil y tableta: las mismas fichas en un carrusel que se arrastra. */
function Carousel() {
  return (
    <ul tabIndex={0} aria-label={features.titleTop} className="d6-carousel relative -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
      {items.map((item) => (
        <li key={item.key} className="flex w-[84%] max-w-[380px] shrink-0 snap-center flex-col overflow-hidden rounded-[24px] bg-cafe-50">
          <div className="grid h-[230px] place-items-center bg-pergamino-200">
            <Img asset={img.features[item.key]} className="h-[196px] w-auto" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{item.title}</h3>
            <p className="mb-4 mt-2 flex-1 text-cafe-700">{item.body}</p>
            <Ask item={item} />
          </div>
        </li>
      ))}
    </ul>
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
