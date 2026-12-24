import { useRef, useState } from 'react'
import { pricing } from '../../../data/content.js'
import { Container, PlanMark, SectionTitle, WhatsAppLink } from './ui.jsx'

const { plans, comparison, totalFeatures } = pricing
const LAST = plans.length - 1 // Premium: la columna tintada en pergamino

function Price({ plan, className = '' }) {
  return (
    <p className={`flex items-baseline gap-2 text-cafe-950 ${className}`}>
      <span className="d1-display whitespace-nowrap !font-medium lining-nums tabular-nums">
        {pricing.currency} {plan.price}
      </span>
      <span className="text-[0.9375rem] font-bold text-cafe-700">{pricing.period}</span>
    </p>
  )
}

/* ── ≥ 1024px: tabla comparativa con cabecera fija ───────────────────────── */
function ComparisonTable() {
  return (
    <table className="d1-table hidden w-full table-fixed lg:table">
      <caption className="sr-only">
        Comparación de los {plans.length} planes en sus {totalFeatures} características
      </caption>
      <colgroup>
        <col className="w-[34%]" />
        <col className="w-[22%]" />
        <col className="w-[22%]" />
        <col className="w-[22%]" />
      </colgroup>
      <thead>
        <tr>
          <th
            scope="col"
            className="sticky top-[68px] z-20 border-b-2 border-cafe-900 bg-[#FFFDF7] pb-4 pr-6 text-left align-bottom font-normal"
          >
            <span className="d1-italic block text-[1.625rem] leading-tight text-cafe-600">
              {totalFeatures} características
            </span>
          </th>
          {plans.map((plan, i) => (
            <th
              key={plan.key}
              scope="col"
              className="sticky top-[68px] z-20 border-b-2 border-cafe-900 bg-[#FFFDF7] p-0 text-left align-bottom font-normal"
            >
              <div className={`px-6 pb-4 pt-4 ${i === LAST ? 'rounded-t-[10px] bg-pergamino-200' : ''}`}>
                <span className="d1-display block text-[1.875rem] text-cafe-950">{plan.name}</span>
                <span className="mt-1 flex items-center justify-between gap-2 text-[0.9375rem] font-semibold text-cafe-700">
                  {pricing.license}
                  {i === LAST ? (
                    <span className="whitespace-nowrap rounded-full bg-cafe-900 px-2.5 py-[5px] text-[0.8125rem] font-bold leading-none text-pergamino-100">
                      El más completo
                    </span>
                  ) : null}
                </span>
                <Price plan={plan} className="mt-2 text-[1.625rem]" />
                <WhatsAppLink href={plan.href} small className="mt-3 w-full">
                  {pricing.cta}
                  <span className="sr-only"> sobre el plan {plan.name}</span>
                </WhatsAppLink>
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {comparison.map((row) => (
          <tr key={row.label}>
            <th
              scope="row"
              className="border-b border-cafe-200 py-[0.8125rem] pr-6 text-left text-[1.0625rem] font-semibold text-cafe-900"
            >
              {row.label}
            </th>
            {row.values.map((value, i) => (
              <td
                key={plans[i].key}
                className={`border-b px-6 align-middle ${
                  i === LAST ? 'border-pergamino-400/60 bg-pergamino-200' : 'border-cafe-200'
                }`}
              >
                <PlanMark value={value} onTint={i === LAST} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" className="py-6 pr-6 text-left text-[1.0625rem] font-semibold text-cafe-900">
            Características incluidas
          </th>
          {plans.map((plan, i) => (
            <td key={plan.key} className={`px-6 py-6 ${i === LAST ? 'rounded-b-[10px] bg-pergamino-200' : ''}`}>
              <span className="d1-display text-[1.75rem] lining-nums text-cafe-950">{plan.includedCount}</span>
              <span className="ml-1.5 text-[0.9375rem] font-semibold text-cafe-700">de {totalFeatures}</span>
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  )
}

/* ── < 1024px: un plan a la vez, con pestañas fijas ──────────────────────── */
function PlanTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const plan = plans[active]

  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    let next = null
    if (move) next = (active + move + plans.length) % plans.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = LAST
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="lg:hidden">
      <div className="sticky top-[68px] z-20 -mx-6 border-b border-cafe-200 bg-[#FFFDF7]/95 px-6 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div
          role="tablist"
          aria-label="Planes"
          onKeyDown={onKeyDown}
          className="grid grid-cols-3 gap-1 rounded-full border border-cafe-200 bg-cafe-50 p-1"
        >
          {plans.map((p, i) => (
            <button
              key={p.key}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`d1-tab-${p.key}`}
              aria-selected={i === active}
              aria-controls="d1-plan-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex min-h-[48px] flex-col items-center justify-center rounded-full px-2 leading-tight transition-colors ${
                i === active ? 'bg-cafe-900 text-[#FFFDF7]' : 'text-cafe-800 hover:bg-cafe-100'
              }`}
            >
              <span className="text-[1rem] font-extrabold">{p.name}</span>
              <span className={`text-[0.75rem] font-semibold lining-nums ${i === active ? 'text-pergamino-200' : 'text-cafe-600'}`}>
                {pricing.currency} {p.price}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id="d1-plan-panel" aria-labelledby={`d1-tab-${plan.key}`} tabIndex={0} className="pt-6">
        <div className="rounded-[10px] bg-pergamino-200 p-6 sm:flex sm:items-end sm:justify-between sm:gap-8 sm:p-8">
          <div>
            <h3 className="d1-display text-[2.5rem] text-cafe-950">{plan.name}</h3>
            <p className="mt-1 text-[0.9375rem] font-semibold text-cafe-800">
              {pricing.license}
              {active === LAST ? ', el más completo' : ''}
            </p>
            <Price plan={plan} className="mt-4 text-[2.125rem]" />
            <p className="mt-2 text-[1rem] font-semibold text-cafe-800">
              Incluye {plan.includedCount} de {totalFeatures} características
            </p>
          </div>
          <WhatsAppLink href={plan.href} className="mt-6 w-full sm:mt-0 sm:w-auto">
            {pricing.cta}
            <span className="sr-only"> sobre el plan {plan.name}</span>
          </WhatsAppLink>
        </div>

        <ul className="mt-2 gap-x-10 md:columns-2">
          {plan.features.map((feature) => (
            <li
              key={feature.label}
              className={`flex min-h-[50px] break-inside-avoid items-center gap-4 border-b border-cafe-200 py-2.5 text-[1.0625rem] ${
                feature.included ? 'font-semibold text-cafe-900' : 'text-cafe-600'
              }`}
            >
              <span className="grid w-6 shrink-0 place-items-center">
                <PlanMark value={feature.included} />
              </span>
              {feature.label}
            </li>
          ))}
        </ul>

        {/* En teléfono la lista es larga: se repite la acción al final */}
        <div className="md:hidden">
          <WhatsAppLink href={plan.href} className="mt-8 w-full">
            {pricing.cta}
            <span className="sr-only"> sobre el plan {plan.name}</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="precios" className="pt-24 lg:pt-32">
      <Container>
        <div className="border-t border-cafe-200 pt-14 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:pt-20">
          <SectionTitle top={pricing.titleTop} bottom={pricing.titleBottom} />
          <p className="mt-5 max-w-[24rem] text-[1.0625rem] text-cafe-800 lg:mb-2 lg:mt-0 lg:text-right lg:text-[1.125rem]">
            Compara los {plans.length} planes en sus {totalFeatures} características.
          </p>
        </div>
        <div className="mt-10 lg:mt-14">
          <ComparisonTable />
          <PlanTabs />
        </div>
      </Container>
    </section>
  )
}
