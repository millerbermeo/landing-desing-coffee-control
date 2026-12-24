import { useRef, useState } from 'react'
import { pricing } from '../../../data/content.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { Btn, Mark, WRAP } from './ui.jsx'

const TOTAL = pricing.totalFeatures
const isTop = (plan) => plan.includedCount === TOTAL // el plan que lo incluye todo

/** Cabeza de la etiqueta: ojal, nombre, licencia, precio y cuántas incluye. */
function TagHead({ plan, as: Name = 'p', roomy = false }) {
  return (
    <div className="relative [container-type:inline-size]">
      {isTop(plan) ? (
        <span className="d4-stencil absolute -right-3 top-[-23px] -translate-y-1/2 rotate-2 border-[3px] border-cafe-950 bg-cereza-600 px-2.5 pb-1 pt-1.5 text-[1.125rem] tracking-[0.06em] text-[#FFF9EA] xl:-right-8">
          El más completo
        </span>
      ) : null}
      <span aria-hidden="true" className="d4-eyelet mx-auto" />
      <Name
        className={`d4-stencil d4-display mt-4 leading-[0.85] ${roomy ? 'text-[clamp(3.5rem,17vw,5.5rem)]' : 'd4-tag-name'}`}
      >
        {plan.name}
      </Name>
      <p className="mt-3">
        <span className="d4-stencil inline-block -rotate-2 border-[3px] border-cereza-600 px-2.5 pb-1 pt-1.5 text-[1.125rem] tracking-[0.08em] text-cereza-600">
          {pricing.license}
        </span>
      </p>
      <p className="mt-5 flex items-start justify-center gap-1.5">
        <span className="d4-stencil mt-[0.2em] text-[clamp(1.5rem,2.2vw,2rem)]">{pricing.currency}</span>
        <span
          className={`d4-stencil d4-display leading-[0.8] tracking-normal ${roomy ? 'text-[clamp(4rem,19.5vw,6.5rem)]' : 'd4-tag-price'}`}
        >
          {plan.price}
        </span>
      </p>
      <p className="d4-label mt-2 !text-[0.9375rem]">{pricing.period}</p>
      <p className="mt-4 text-[1rem] font-semibold">
        {plan.includedCount} de {TOTAL} características
      </p>
    </div>
  )
}

function PlanCta({ plan, size = 'sm' }) {
  return (
    <Btn
      href={plan.href}
      tone="green"
      size={size}
      icon={<WhatsAppIcon size={size === 'sm' ? 19 : 22} aria-hidden="true" />}
      className="w-full"
      aria-label={`${pricing.cta} sobre el plan ${plan.name}`}
    >
      {pricing.cta}
    </Btn>
  )
}

/**
 * Escritorio: las tres etiquetas comparten un mismo "manifiesto". La primera
 * columna nombra las 28 características y cada etiqueta marca su casilla en la
 * misma fila, así se comparan de un vistazo.
 */
function Manifest() {
  const tag = 'd4-on-light border-x-[3px] border-cafe-950 bg-pergamino-200 text-cafe-950 shadow-[6px_6px_0_#C0392B]'
  return (
    <table className="hidden w-full table-fixed border-separate xl:table" style={{ borderSpacing: '24px 0', margin: '0 -24px', width: 'calc(100% + 42px)' }}>
      <caption className="sr-only">
        {pricing.titleTop}: qué incluye cada plan
      </caption>
      <colgroup>
        <col className="w-[27%]" />
        <col />
        <col />
        <col />
      </colgroup>
      <thead>
        <tr>
          <td className="pb-7 pr-4 align-bottom">
            <p className="d4-stencil d4-display text-pergamino-200">
              <span className="block text-[clamp(7rem,12vw,10.5rem)] leading-[0.76]">{TOTAL}</span>
              <span className="mt-3 block text-[clamp(1.75rem,2.7vw,2.5rem)]">características</span>
            </p>
            <p className="mt-3 max-w-[17rem] text-[1rem] leading-[1.5] text-cafe-100">
              Compara fila por fila lo que incluye cada plan.
            </p>
          </td>
          {pricing.plans.map((plan) => (
            <th key={plan.key} scope="col" abbr={plan.name} className={`${tag} border-t-[3px] px-6 pb-0 pt-5 align-top font-normal`}>
              <TagHead plan={plan} />
              <div className="mt-5">
                <PlanCta plan={plan} />
              </div>
              <div aria-hidden="true" className="d4-perf -mx-6 mt-7 [--d4-perf-out:3px]" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {pricing.comparison.map((row) => (
          <tr key={row.label} className="group">
            <th
              scope="row"
              className="border-b border-dashed border-pergamino-200/30 py-[6px] pr-3 text-left text-[1rem] font-medium leading-[1.3] text-pergamino-100 group-hover:text-pergamino-300"
            >
              {row.label}
            </th>
            {row.values.map((value, i) => (
              <td key={pricing.plans[i].key} className={`${tag} py-[6px] group-hover:bg-pergamino-300`}>
                <span className="flex justify-center">
                  <Mark value={value} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td />
          {pricing.plans.map((plan) => (
            <td key={plan.key} className={`${tag} border-b-[3px] px-6 pb-6 pt-5`}>
              <PlanCta plan={plan} />
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  )
}

/**
 * Móvil y tableta: una sola etiqueta a la vez. Las pestañas quedan pegadas
 * arriba mientras se recorre la lista, para cambiar de plan sin perder la fila.
 */
function PlanTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const plans = pricing.plans
  const plan = plans[active]

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight') next = (active + 1) % plans.length
    else if (e.key === 'ArrowLeft') next = (active - 1 + plans.length) % plans.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = plans.length - 1
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="xl:hidden">
      <div
        role="tablist"
        aria-label="Planes"
        onKeyDown={onKeyDown}
        className="sticky top-[67px] z-30 grid grid-cols-3 border-[3px] border-pergamino-200 bg-cafe-950 lg:top-[79px]"
      >
        {plans.map((p, i) => (
          <button
            key={p.key}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`d4-tab-${p.key}`}
            aria-selected={i === active}
            aria-controls="d4-plan-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`d4-stencil min-h-[52px] px-1 text-[1.375rem] sm:text-[1.625rem] ${i > 0 ? 'border-l-[3px] border-pergamino-200' : ''} ${
              i === active ? 'bg-pergamino-300 text-cafe-950' : 'text-pergamino-100'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="d4-plan-panel"
        aria-labelledby={`d4-tab-${plan.key}`}
        tabIndex={0}
        className="d4-on-light mr-[6px] mt-6 border-[3px] border-cafe-950 bg-pergamino-200 text-cafe-950 shadow-[6px_6px_0_#C0392B] focus-visible:!outline-[#FAE999]"
      >
        <div className="px-5 pt-5 text-center sm:px-8">
          <TagHead plan={plan} as="h3" roomy />
          <div className="mx-auto mt-6 max-w-[26rem]">
            <PlanCta plan={plan} size="lg" />
          </div>
        </div>
        <div aria-hidden="true" className="d4-perf mt-8 [--d4-perf-out:3px]" />
        <ul className="px-5 pb-2 pt-3 sm:columns-2 sm:gap-x-10 sm:px-8 lg:columns-3">
          {plan.features.map((feature) => (
            <li
              key={feature.label}
              className={`flex min-h-[44px] break-inside-avoid items-center gap-3.5 border-b border-dashed border-cafe-950/35 py-2 text-[1rem] leading-[1.3] ${
                feature.included ? 'font-semibold' : 'text-cafe-700'
              }`}
            >
              <Mark value={feature.included} />
              {feature.label}
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-[26rem] px-5 pb-7 pt-5 sm:px-8">
          <PlanCta plan={plan} size="lg" />
        </div>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="precios" className="d4-on-dark bg-cafe-950 pb-20 pt-16 text-pergamino-100 lg:pb-28 lg:pt-24">
      <div className={WRAP}>
        <h2 className="d4-stencil d4-display">
          <span className="block text-[clamp(1.625rem,3.2vw,2.75rem)] text-pergamino-300">{pricing.titleTop}</span>
          <span className="mt-1 block text-[clamp(2.25rem,10.4vw,7.5rem)] leading-[0.86] text-[#FFF9EA]">{pricing.titleBottom}</span>
        </h2>
        <div className="mt-10 lg:mt-14">
          <Manifest />
          <PlanTabs />
        </div>
      </div>
    </section>
  )
}
