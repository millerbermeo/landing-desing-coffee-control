import { useState } from 'react'
import { Check, ChevronDown, Minus } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { ScrollTrigger } from '../../../motion/engine.js'
import { Container, Folio, WhatsAppLink } from './ui.jsx'

const { plans, comparison, totalFeatures } = pricing
const LAST = plans.length - 1
// Filas en las que los tres planes no traen lo mismo.
const differs = (row) => new Set(row.values).size > 1
const DIFF_COUNT = comparison.filter(differs).length

/** Cuántas funciones trae el plan, dibujado como una barra. */
function Meter({ plan, className = '' }) {
  return (
    <span className={`block ${className}`}>
      <span className="block text-[0.875rem] font-semibold tabular-nums">
        {plan.includedCount} de {totalFeatures} funciones
      </span>
      <span aria-hidden="true" className="relative mt-2 block h-[0.375rem] overflow-clip rounded-full">
        <span className="absolute inset-0 bg-current opacity-20" />
        <span data-meter className="relative block h-full origin-left rounded-full bg-current" style={{ width: `${(plan.includedCount / totalFeatures) * 100}%` }} />
      </span>
    </span>
  )
}

function Mark({ value }) {
  if (typeof value === 'string') return <span className="d2-type text-[1.25rem]">{value}</span>
  return (
    <>
      {value ? (
        <Check aria-hidden="true" size="1.25rem" strokeWidth={2.75} />
      ) : (
        <Minus aria-hidden="true" size="1.125rem" className="opacity-60" />
      )}
      <span className="sr-only">{value ? 'Incluido' : 'No incluido'}</span>
    </>
  )
}

function Cta({ plan, className = '' }) {
  return (
    <WhatsAppLink
      href={plan.href}
      className={className}
      after={<span className="sr-only"> sobre el plan {plan.name}</span>}
    >
      {pricing.cta}
    </WhatsAppLink>
  )
}

/* ── Escritorio: la tabla comparativa como página de revista ─────────────── */
function Table() {
  const [onlyDiff, setOnlyDiff] = useState(false)
  const toggle = () => {
    setOnlyDiff((v) => !v)
    // Cambia el alto de la página: las animaciones de abajo recalculan su sitio.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }
  return (
    <table className="d2-table mt-14 hidden w-full table-fixed text-left lg:table">
      <colgroup>
        <col className="w-[31%]" />
        <col span={3} className="w-[23%]" />
      </colgroup>
      <thead>
        {/* Plan y precio quedan a la vista mientras se recorre la tabla */}
        <tr className="d2-table-head">
          <td className="pb-4 align-bottom">
            <button type="button" aria-pressed={onlyDiff} onClick={toggle} className="d2-switch flex min-h-[3rem] items-center gap-3 text-left font-bold">
              <span aria-hidden="true" className="d2-switch-track">
                <i />
              </span>
              <span>
                Ver solo diferencias
                <span className="block text-[0.875rem] font-semibold text-cafe-700">
                  {DIFF_COUNT} de {totalFeatures} funciones cambian
                </span>
              </span>
            </button>
          </td>
          {plans.map((plan, i) => (
            <th key={plan.key} scope="col" className={`px-5 pb-4 pt-5 align-bottom font-normal ${i === LAST ? 'text-pergamino-200' : ''}`}>
              <span className={`d2-type block text-[clamp(1.375rem,2vw,2.125rem)] ${i === LAST ? '' : 'd2-thin'}`}>{plan.name}</span>
              <span className="mt-1.5 block">
                <span className="cc-line-mask inline-block overflow-clip whitespace-nowrap align-bottom">
                  <span data-price className="d2-type block text-[clamp(1.125rem,1.6vw,1.75rem)] tabular-nums">
                    {pricing.currency} {plan.price}
                  </span>
                </span>
                <span className="ml-2 inline-block text-[0.875rem] font-semibold">{pricing.period}</span>
              </span>
            </th>
          ))}
        </tr>
        <tr>
          <td className="pb-7 align-bottom text-[1.125rem] text-cafe-700">{pricing.license}</td>
          {plans.map((plan, i) => (
            <td key={plan.key} className={`px-5 pb-7 pt-2 align-bottom ${i === LAST ? 'cc-oscuro text-cafe-50' : ''}`}>
              {i === LAST ? (
                <span className="mb-3 inline-block rounded-[0.25rem] bg-pergamino-200 px-2.5 py-1 text-[0.8125rem] font-bold text-cafe-950">
                  El más completo
                </span>
              ) : null}
              <Meter plan={plan} className="mb-5 max-w-[15rem]" />
              <Cta plan={plan} className="w-full max-w-[15rem] !px-4" />
            </td>
          ))}
        </tr>
      </thead>
      <tbody>
        {comparison.map((row) => (
          <tr key={row.label} hidden={onlyDiff && !differs(row)}>
            <th scope="row" className="border-t border-cafe-300 py-[0.875rem] text-[1.0625rem] font-semibold">
              <span>{row.label}</span>
            </th>
            {row.values.map((value, i) => (
              <td key={plans[i].key} className={`border-t px-5 align-middle ${i === LAST ? 'border-cafe-800 text-pergamino-200' : 'border-cafe-300'}`}>
                <Mark value={value} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ── Móvil y tableta: cada plan con su lista desplegable ─────────────────── */
function PlanList() {
  return (
    <ul className="mt-14 lg:hidden">
      {plans.map((plan, i) => (
        <li
          key={plan.key}
          className={i === LAST ? 'cc-oscuro -mx-3 mt-2 rounded-[0.875rem] bg-cafe-950 px-3 py-8 text-cafe-50 sm:-mx-5 sm:px-5' : 'border-t border-cafe-950 py-8'}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className={`d2-type text-[2.125rem] ${i === LAST ? 'text-pergamino-200' : 'd2-thin'}`}>{plan.name}</h3>
            {i === LAST ? (
              <span className="rounded-[0.25rem] bg-pergamino-200 px-2.5 py-1 text-[0.8125rem] font-bold text-cafe-950">El más completo</span>
            ) : null}
          </div>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="d2-type whitespace-nowrap text-[1.75rem] tabular-nums">
              {pricing.currency} {plan.price}
            </span>
            <span className="font-semibold">{pricing.period}</span>
          </p>
          <p className="mt-1">{pricing.license}</p>
          <Meter plan={plan} className="mt-5 max-w-[22rem]" />
          <Cta plan={plan} className="mt-6 w-full sm:w-auto" />
          <details className="mt-3">
            <summary className="flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between font-bold">
              <span>
                Ver qué incluye
                <span className="sr-only"> el plan {plan.name}</span>
              </span>
              <ChevronDown aria-hidden="true" size="1.375rem" className="d2-chev" />
            </summary>
            <ul className="sm:columns-2 sm:gap-x-8">
              {plan.features.map((f) => (
                <li
                  key={f.label}
                  className={`d2-renglon flex min-h-[2.75rem] break-inside-avoid items-center gap-3 ${f.included ? 'font-semibold' : 'opacity-75'}`}
                >
                  <Mark value={f.included} />
                  {f.label}
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  )
}

export default function Pricing() {
  return (
    <section id="precios" className="cc-claro d2-papel relative overflow-x-clip py-20 text-cafe-950 lg:py-32">
      <Container>
        <Folio n="02" className="mb-8 text-cafe-700">
          Planes y licencias
        </Folio>
        <h2 className="d2-type text-[7.6vw] lg:text-[min(7.2vw,8rem)]">
          <span data-slide="-1" className="block">
            <span className="cc-line-mask block overflow-clip">
              <span data-line className="d2-thin block">
                {pricing.titleTop}{' '}
              </span>
            </span>
          </span>
          <span data-slide="1" className="block lg:pl-[7vw]">
            <span className="cc-line-mask block overflow-clip">
              <span data-line className="block">
                {pricing.titleBottom}
              </span>
            </span>
          </span>
        </h2>
        <Table />
        <PlanList />
      </Container>
    </section>
  )
}
