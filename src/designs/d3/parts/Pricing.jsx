import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { scrollToTarget } from '../../../motion/engine.js'
import { Tile, WhatsAppLink } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1
const TONE = ['white', 'sand', 'sun']

/**
 * Los planes se comparan dentro del mosaico: al elegir uno, el tablero enciende
 * lo que incluye y apaga lo que no.
 */
export default function Pricing() {
  const [active, setActive] = useState(LAST)
  const plan = plans[active]

  // En móvil el tablero queda debajo de los planes: se lleva la vista hasta él.
  const choose = (i) => {
    setActive(i)
    if (window.matchMedia('(max-width: 1279.98px)').matches) scrollToTarget(document.getElementById('d3-tablero'))
  }

  return (
    <section id="precios" aria-labelledby="d3-precios" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-5" tone="cherry" className="flex flex-col justify-end p-7 xl:min-h-[260px] xl:p-10">
        <h2 id="d3-precios" className="d3-type d3-pop-sm pt-16 text-[clamp(2.5rem,4.4vw,4.25rem)]">
          <span className="block">{pricing.titleTop}</span>
          <span className="block text-pergamino-200">{pricing.titleBottom}</span>
        </h2>
      </Tile>

      <Tile
        span="order-last col-span-2 md:col-span-12 xl:order-none xl:col-span-7 xl:row-span-2"
        tone="espresso"
        flat
        id="d3-tablero"
        className="flex flex-col p-6 sm:p-8 xl:p-10"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="d3-type text-[2.5rem] text-pergamino-200">{plan.name}</h3>
          <p className="d3-type text-[2.5rem] tabular-nums" aria-hidden="true">
            {plan.includedCount}
            <span className="text-cafe-300"> / {pricing.totalFeatures}</span>
          </p>
        </div>
        <ul className="mt-7 flex flex-1 flex-wrap content-start gap-2">
          {plan.features.map((f, i) => (
            // La clave es la posición: así la misma ficha cambia de estado en vez de recrearse
            <li key={i} data-in={f.included} className="d3-pill" style={{ '--n': i }}>
              {f.included ? <Check aria-hidden="true" size={16} strokeWidth={3} /> : <Minus aria-hidden="true" size={16} />}
              <span className="sr-only">{f.included ? 'Incluido: ' : 'No incluido: '}</span>
              {f.label}
            </li>
          ))}
        </ul>
      </Tile>

      <div className="col-span-2 grid gap-3 md:col-span-12 md:grid-cols-3 xl:col-span-5 xl:grid-cols-1">
        {plans.map((p, i) => (
          <Tile key={p.key} tone={TONE[i]} className="p-5 sm:p-6">
            <span aria-hidden="true" className="d3-plan-ring" />
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => choose(i)}
              className="block w-full text-left after:absolute after:inset-0 after:rounded-[30px]"
            >
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="d3-type text-[1.75rem]">{p.name}</span>
                {i === LAST ? (
                  <span className="rounded-full bg-cafe-900 px-3 py-1 text-[0.8125rem] font-bold text-pergamino-200">El más completo</span>
                ) : null}
              </span>
              <span className="mt-0.5 block text-[0.9375rem] font-medium text-cafe-700">{pricing.license}</span>
            </button>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <p className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="d3-type text-[2rem] tabular-nums">
                  {pricing.currency} {p.price}
                </span>
                <span className="text-[0.875rem] font-bold">{pricing.period}</span>
              </p>
              <WhatsAppLink href={p.href} className="relative z-10 !min-h-[46px] !px-4 !text-[0.9375rem]">
                {pricing.cta}
                <span className="sr-only"> sobre el plan {p.name}</span>
              </WhatsAppLink>
            </div>
          </Tile>
        ))}
      </div>
    </section>
  )
}
