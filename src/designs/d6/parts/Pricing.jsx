import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Minus } from 'lucide-react'
import { pricing, vitrina } from '../../../data/content.js'
import { ScrollTrigger } from '../../../motion/engine.js'
import { Button, Container, Sign, Tick, Title } from './ui.jsx'

const { plans, comparison, totalFeatures } = pricing
const LAST = plans.length - 1
const TONES = ['miel', 'cereza', 'claro']

// Qué agrega cada plan sobre el anterior. Si algún plan dejara de incluir todo
// lo del anterior, muestra su lista completa.
const gains = plans.map((plan, i) => {
  const own = plan.features.filter((f) => f.included).map((f) => f.label)
  const prev = plans[i - 1]
  const contains = prev?.features.every((f, k) => !f.included || plan.features[k].included)
  if (!contains) return { items: own }
  const before = new Set(prev.features.filter((f) => f.included).map((f) => f.label))
  return { base: prev.name, items: own.filter((label) => !before.has(label)) }
})

function Card({ plan, i }) {
  const best = i === LAST
  const { base, items } = gains[i]
  return (
    <li data-reveal className={`d6-plan ${best ? 'd6-plan-best cc-oscuro' : ''}`}>
      <Sign tone={TONES[i]} className="self-start text-[1.5rem]">
        {plan.name}
      </Sign>
      {best ? <p className="absolute right-6 top-8 text-[0.875rem] font-medium text-pergamino-200">{vitrina.pricing.best}</p> : null}
      <p className="mt-7 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-[1.5rem] font-semibold">{pricing.currency}</span>
        <span className="text-[2.5rem] font-bold sm:text-[2.875rem] leading-none tracking-[-0.03em] tabular-nums">{plan.price}</span>
        <span className={best ? 'text-claro-2' : 'text-cafe-600'}>{pricing.period}</span>
      </p>
      <p className={`mt-3 text-[0.9375rem] ${best ? 'text-claro-2' : 'text-cafe-600'}`}>
        {pricing.license}. Incluye {plan.includedCount} de {totalFeatures} funciones.
      </p>
      <span aria-hidden="true" className={`mt-3 block h-1.5 overflow-hidden rounded-full ${best ? 'bg-claro/15' : 'bg-cafe-100'}`}>
        <span data-bar className="block h-full origin-left rounded-full bg-pergamino-400" style={{ width: `${(plan.includedCount / totalFeatures) * 100}%` }} />
      </span>
      <Button tone="wa" href={plan.href} className="mt-6 w-full">
        {pricing.cta}
        <span className="sr-only"> sobre el plan {plan.name}</span>
      </Button>
      <p className="mt-7 font-semibold">{base ? `Todo lo de ${base}, y además:` : 'Incluye:'}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((label) => (
          <li key={label} className="flex items-start gap-2.5 leading-snug">
            <Tick className={best ? 'bg-pergamino-400 text-cafe-950' : 'bg-pergamino-200 text-cafe-900'} />
            {label}
          </li>
        ))}
      </ul>
    </li>
  )
}

function Cell({ value }) {
  if (typeof value === 'string') return <strong>{value}</strong>
  const Icon = value ? Check : Minus
  return (
    <>
      <Icon aria-hidden="true" size={value ? 19 : 16} strokeWidth={value ? 3 : 2} className={`mx-auto ${value ? 'text-cafe-800' : 'text-cafe-400'}`} />
      <span className="sr-only">{value ? 'Incluido' : 'No incluido'}</span>
    </>
  )
}

export default function Pricing() {
  const [open, setOpen] = useState(false)
  const first = useRef(true)

  // La tabla cambia el alto de la página: hay que recalcular lo que sigue.
  useEffect(() => {
    if (first.current) first.current = false
    else ScrollTrigger.refresh()
  }, [open])

  return (
    <section id="precios" className="bg-cafe-50 py-20 lg:py-28">
      <Container>
        <div data-reveal className="mx-auto max-w-[44rem] text-center">
          <Title text={`${pricing.titleTop}. ${pricing.titleBottom}`} hi={pricing.titleBottom} className="text-[2.125rem] sm:text-[2.75rem]" />
        </div>
        <ul className="mt-14 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Card key={plan.key} plan={plan} i={i} />
          ))}
        </ul>
        <div className="mt-10 text-center">
          <button type="button" aria-expanded={open} aria-controls="d6-comparar" onClick={() => setOpen(!open)} className="d6-btn d6-btn-linea">
            <span>{open ? vitrina.pricing.hide : vitrina.pricing.compare}</span>
            <ChevronDown aria-hidden="true" size={18} className={`transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <div id="d6-comparar" hidden={!open} className="mt-8 rounded-[20px] bg-superficie-clara px-3 pb-3 ring-1 ring-cafe-200/80 sm:px-6 sm:pb-6">
          <table className="d6-table">
            <caption className="sr-only">Funciones incluidas en cada plan</caption>
            <thead>
              <tr>
                <th scope="col">Función</th>
                {plans.map((p) => (
                  <th key={p.key} scope="col">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, i) => (
                    <td key={plans[i].key}>
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}
