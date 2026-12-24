import { Check, ChevronDown, Minus } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { Container, WhatsAppLink } from './ui.jsx'

const { plans, comparison, totalFeatures } = pricing
const LAST = plans.length - 1

function Mark({ value }) {
  if (typeof value === 'string') return <span className="d2-type text-[1.25rem]">{value}</span>
  return (
    <>
      {value ? (
        <Check aria-hidden="true" size={20} strokeWidth={2.75} />
      ) : (
        <Minus aria-hidden="true" size={18} className="text-cafe-600" />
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
  return (
    <table className="d2-table mt-16 hidden w-full table-fixed text-left lg:table">
      <colgroup>
        <col className="w-[31%]" />
        <col span={3} className="w-[23%]" />
      </colgroup>
      <thead>
        {/* Plan y precio quedan a la vista mientras se recorre la tabla */}
        <tr className="d2-table-head">
          <td />
          {plans.map((plan, i) => (
            <th key={plan.key} scope="col" className="px-5 pb-4 pt-5 align-bottom font-normal">
              <span className={`d2-type block text-[clamp(1.375rem,2vw,2.125rem)] ${i === LAST ? '' : 'd2-thin'}`}>{plan.name}</span>
              <span className="mt-1.5 block whitespace-nowrap">
                <span className="cc-line-mask inline-block overflow-clip align-bottom">
                  <span data-price className="d2-type block text-[clamp(1.125rem,1.6vw,1.75rem)] tabular-nums">
                    {pricing.currency} {plan.price}
                  </span>
                </span>
                <span className="ml-2 text-[0.875rem] font-semibold">{pricing.period}</span>
              </span>
            </th>
          ))}
        </tr>
        <tr>
          <td className="pb-7 align-bottom text-[1.125rem] text-cafe-700">{pricing.license}</td>
          {plans.map((plan, i) => (
            <td key={plan.key} className="px-5 pb-7 pt-2 align-bottom">
              {i === LAST ? (
                <span className="mb-3 inline-block rounded-[4px] bg-cafe-950 px-2.5 py-1 text-[0.8125rem] font-bold text-pergamino-200">
                  El más completo
                </span>
              ) : null}
              <Cta plan={plan} className="w-full max-w-[240px] !px-4" />
            </td>
          ))}
        </tr>
      </thead>
      <tbody>
        {comparison.map((row) => (
          <tr key={row.label} data-row>
            <th scope="row" className="border-t border-cafe-300 py-[0.875rem] text-[1.0625rem] font-semibold">
              <span>{row.label}</span>
            </th>
            {row.values.map((value, i) => (
              <td key={plans[i].key} className="border-t border-cafe-300 px-5 align-middle">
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
    <ul className="mt-14 border-b border-cafe-950 lg:hidden">
      {plans.map((plan, i) => (
        <li key={plan.key} className="border-t border-cafe-950 py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className={`d2-type text-[2.125rem] ${i === LAST ? '' : 'd2-thin'}`}>{plan.name}</h3>
            {i === LAST ? (
              <span className="rounded-[4px] bg-cafe-950 px-2.5 py-1 text-[0.8125rem] font-bold text-pergamino-200">El más completo</span>
            ) : null}
          </div>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="d2-type whitespace-nowrap text-[1.75rem] tabular-nums">
              {pricing.currency} {plan.price}
            </span>
            <span className="font-semibold">{pricing.period}</span>
          </p>
          <p className="mt-1 text-cafe-700">{pricing.license}</p>
          <Cta plan={plan} className="mt-6 w-full sm:w-auto" />
          <details className="mt-3">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between font-bold">
              <span>
                {plan.includedCount} / {totalFeatures}
                <span className="sr-only"> características incluidas en {plan.name}</span>
              </span>
              <ChevronDown aria-hidden="true" size={22} className="d2-chev" />
            </summary>
            <ul className="sm:columns-2 sm:gap-x-8">
              {plan.features.map((f) => (
                <li
                  key={f.label}
                  className={`flex min-h-[44px] break-inside-avoid items-center gap-3 border-t border-cafe-200 ${
                    f.included ? 'font-semibold' : 'text-cafe-600'
                  }`}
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
    <section id="precios" className="cc-claro relative overflow-x-clip bg-cafe-50 py-20 text-cafe-950 lg:py-32">
      <Container>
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
