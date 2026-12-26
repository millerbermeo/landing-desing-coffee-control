import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, FileDown, Minus } from 'lucide-react'
import { links, pricing, vitrina } from '../../../data/content.js'
import { ScrollTrigger } from '../../../motion/engine.js'
import { Button, Container, SectionHead, Tick, external, planIndex } from './ui.jsx'

const { plans, comparison, totalFeatures } = pricing
const copy = vitrina.pricing
const LAST = plans.length - 1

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

/** Marca lo que necesitas y sale el plan más económico que lo cubre. */
function Finder({ picked, toggle, clear, fit }) {
  return (
    <fieldset data-reveal className="d6-finder mt-10 rounded-[1.5rem] bg-cafe-50 p-5 sm:p-7">
      <legend className="sr-only">{copy.ask}</legend>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div>
          <p aria-hidden="true" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
            {copy.ask}
          </p>
          <p className="mt-1 text-cafe-700">{copy.help}</p>
        </div>
        {picked.length ? (
          <button type="button" onClick={clear} className="-my-2 h-11 font-semibold underline decoration-pergamino-500 decoration-2 underline-offset-4">
            {copy.clear}
          </button>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {copy.needs.map((need) => (
          <label key={need} className="d6-need">
            <input type="checkbox" checked={picked.includes(need)} onChange={() => toggle(need)} className="sr-only" />
            <span aria-hidden="true" className="d6-need-box">
              <Check size="0.75rem" strokeWidth={3.6} />
            </span>
            {need}
          </label>
        ))}
      </div>
      <p className="sr-only" role="status">
        {picked.length ? `Plan sugerido: ${plans[fit].name}` : ''}
      </p>
      {picked.length ? (
        <div className="d6-result">
          <p className="min-w-0">
            <span className="block text-[0.875rem] text-claro-2">
              Para {picked.length === 1 ? 'lo que marcaste' : `las ${picked.length} funciones que marcaste`}, te sirve
            </span>
            <span className="block text-[1.375rem] font-semibold tracking-[-0.02em]">
              <span key={fit} className="d6-swap inline-block">
                {plans[fit].name}
              </span>{' '}
              <span className="whitespace-nowrap tabular-nums text-pergamino-300">
                {pricing.currency} {plans[fit].price} <span className="text-[0.875rem] font-medium text-claro-2">{pricing.period}</span>
              </span>
            </span>
          </p>
          <Button tone="wa" href={plans[fit].href} className="!min-h-[3rem]">
            Preguntar por este plan
          </Button>
        </div>
      ) : null}
    </fieldset>
  )
}

function Card({ plan, i, picked, fit }) {
  const { base, items } = gains[i]
  const asking = picked.length > 0
  const star = asking ? i === fit : i === LAST
  const missing = picked.filter((need) => planIndex(need) > i)
  return (
    <li data-reveal className="flex">
      <article data-glow data-star={star} data-short={missing.length > 0} className={`d6-plan ${star ? 'cc-oscuro' : ''}`}>
        <div className="flex min-h-[1.875rem] items-center justify-between gap-3">
          <h3 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{plan.name}</h3>
          {star ? <span className="d6-badge">{asking ? copy.fit : copy.best}</span> : null}
        </div>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
          <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.045em] tabular-nums xl:text-[3rem]">
            {pricing.currency} {plan.price}
          </span>
          <span className="d6-soft">{pricing.period}</span>
        </p>
        <p className="d6-soft mt-3">
          {pricing.license}, {plan.includedCount} de {totalFeatures} funciones
        </p>
        <Button tone="wa" href={plan.href} className="mt-6 w-full">
          {pricing.cta}
          <span className="sr-only"> sobre el plan {plan.name}</span>
        </Button>
        {asking ? <p className="d6-soft mt-4 min-h-[3rem] leading-normal">{missing.length ? `No incluye: ${missing.join(', ')}.` : 'Cubre todo lo que marcaste.'}</p> : null}
        <p className="mt-6 font-semibold">{base ? `Todo lo de ${base}, y además:` : 'Incluye:'}</p>
        <ul className="mt-3 space-y-2.5">
          {items.map((label) => (
            <li key={label} className="flex items-start gap-2.5 leading-snug">
              <Tick className={star ? undefined : 'bg-cafe-100 text-cafe-900'} />
              {label}
            </li>
          ))}
        </ul>
      </article>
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
  const [picked, setPicked] = useState([])
  const [open, setOpen] = useState(false)
  const first = useRef(true)
  const fit = Math.max(0, ...picked.map(planIndex))
  const toggle = (need) => setPicked((list) => (list.includes(need) ? list.filter((n) => n !== need) : [...list, need]))

  // La tabla cambia el alto de la página: hay que recalcular lo que sigue.
  useEffect(() => {
    if (first.current) first.current = false
    else ScrollTrigger.refresh()
  }, [open])

  return (
    <section id="precios" className="d6-sec">
      <Container>
        <SectionHead
          split
          kicker="Planes por año"
          title={`${pricing.titleTop}: ${pricing.titleBottom.charAt(0).toLowerCase() + pricing.titleBottom.slice(1)}`}
          lead="Cada plan suma sobre el anterior. Marca lo que necesitas y te señalamos cuál te cubre."
        />
        <Finder picked={picked} toggle={toggle} clear={() => setPicked([])} fit={fit} />
        <ul className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Card key={plan.key} plan={plan} i={i} picked={picked} fit={fit} />
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" aria-expanded={open} aria-controls="d6-comparar" onClick={() => setOpen(!open)} className="d6-btn d6-btn-linea">
            <span>{open ? copy.hide : copy.compare}</span>
            <ChevronDown aria-hidden="true" size="1.125rem" className={`transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
          </button>
          <a href={links.propuestaComercial} {...external} className="d6-btn d6-btn-linea">
            <FileDown aria-hidden="true" size="1.125rem" />
            <span>{copy.proposal}</span>
          </a>
        </div>
        <div id="d6-comparar" hidden={!open} className="d6-compare mt-8">
          <table className="d6-table">
            <caption className="sr-only">Funciones incluidas en cada plan</caption>
            <thead>
              <tr>
                <th scope="col">Función</th>
                {plans.map((p, i) => (
                  <th key={p.key} scope="col" data-fit={picked.length > 0 && i === fit}>
                    {p.name}
                    <span className="d6-table-price">
                      {pricing.currency} {p.price}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, i) => (
                    <td key={plans[i].key} data-fit={picked.length > 0 && i === fit}>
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
