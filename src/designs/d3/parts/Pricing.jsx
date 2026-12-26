import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { Label, Tile, WhatsAppLink, scrollToCell } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1
const TONE = ['white', 'sand', 'sun']

// Lo que suma cada plan sobre el anterior, contado de la misma tabla
const gained = (i) => plans[i].includedCount - plans[i - 1].includedCount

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
    if (window.matchMedia('(max-width: 1279.98px)').matches) scrollToCell(document.getElementById('d3-tablero'))
  }

  return (
    <section id="precios" aria-labelledby="d3-precios">
      <Label n="02">Planes</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12" tone="espresso" className="flex flex-col justify-between gap-5 p-7 lg:flex-row lg:items-end xl:p-10">
          <h2 id="d3-precios" className="d3-type d3-pop-sm text-[clamp(2.5rem,4.4vw,4.25rem)]">
            <span className="block">{pricing.titleTop}</span>
            <span className="block text-pergamino-200">{pricing.titleBottom}</span>
          </h2>
          <p className="d3-pop-sm max-w-[26rem] text-[1.0625rem] leading-[1.6] text-cafe-100">
            Tres planes con licencia de un año. Elige uno y el tablero enciende lo que incluye.
          </p>
        </Tile>

        <div className="col-span-2 grid gap-[var(--gap)] md:col-span-12 md:grid-cols-3 xl:col-span-5 xl:grid-cols-1">
          {plans.map((p, i) => (
            <Tile key={p.key} tone={TONE[i]} className="flex flex-col justify-between gap-4 p-5 sm:p-6">
              <span aria-hidden="true" className="d3-plan-ring" />
              <button type="button" aria-pressed={i === active} onClick={() => choose(i)} className="d3-plan-btn block w-full text-left">
                <span className="flex items-center justify-between gap-3">
                  <span className="d3-type text-[1.875rem]">{p.name}</span>
                  <span aria-hidden="true" className="d3-radio">
                    <Check size="0.9375rem" strokeWidth={3.5} />
                  </span>
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-2 text-[0.9375rem] font-semibold text-cafe-700">
                  {pricing.license}
                  {i === LAST ? <span className="rounded-full bg-cafe-900 px-2.5 py-0.5 text-[0.75rem] font-bold text-pergamino-200">El más completo</span> : null}
                </span>
                <span aria-hidden="true" className="d3-meter mt-4">
                  <i style={{ '--v': p.includedCount / pricing.totalFeatures }} />
                </span>
              </button>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <p className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="d3-type whitespace-nowrap text-[2.125rem] tabular-nums md:text-[1.75rem] xl:text-[2.125rem]">
                    {pricing.currency} {p.price}
                  </span>
                  <span className="text-[0.875rem] font-bold text-cafe-700">{pricing.period}</span>
                </p>
                <WhatsAppLink href={p.href} className="relative z-10 !min-h-[2.875rem] !px-4 !text-[0.9375rem]">
                  {pricing.cta}
                  <span className="sr-only"> sobre el plan {p.name}</span>
                </WhatsAppLink>
              </div>
            </Tile>
          ))}
        </div>

        <Tile span="col-span-2 md:col-span-12 xl:col-span-7" tone="white" flat id="d3-tablero" className="flex flex-col p-5 sm:p-8">
          <div role="group" aria-label="Plan que muestra el tablero" className="d3-tabs" style={{ '--i': active }}>
            <span aria-hidden="true" />
            {plans.map((p, i) => (
              <button key={p.key} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                {p.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h3 className="d3-type text-[2.5rem]">{plan.name}</h3>
              <p className="mt-1 text-[0.9375rem] font-semibold text-cafe-700">
                {active ? `Suma ${gained(active)} funciones al plan ${plans[active - 1].name}` : 'Lo esencial para recibir, liquidar y vender'}
              </p>
            </div>
            <p className="d3-type text-[2.75rem] tabular-nums">
              {plan.includedCount}
              <span className="text-cafe-600"> / {pricing.totalFeatures}</span>
              <span className="sr-only"> funciones incluidas</span>
            </p>
          </div>
          <ul className="d3-board mt-6">
            {plan.features.map((f, i) => (
              // La clave es la posición: así la misma ficha cambia de estado en vez de recrearse
              <li key={i} data-in={f.included} className="d3-pill" style={{ '--n': i }}>
                <span aria-hidden="true" className="d3-mark">
                  {f.included ? <Check size="0.8125rem" strokeWidth={3.5} /> : <Minus size="0.8125rem" strokeWidth={3} />}
                </span>
                <span className="sr-only">{f.included ? 'Incluido: ' : 'No incluido: '}</span>
                {f.label}
              </li>
            ))}
          </ul>
        </Tile>
      </div>
    </section>
  )
}
