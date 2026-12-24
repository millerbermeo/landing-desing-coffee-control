import { useRef, useState } from 'react'
import { pricing } from '../../../data/content.js'
import { Container, PlanMark, SectionTitle, WhatsAppLink } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1

// Cada hoja un tono más tostada que la anterior.
const TONES = [
  { sheet: 'bg-cafe-100 text-cafe-950', soft: 'text-cafe-700', off: 'text-cafe-600', on: 'bg-cafe-800', none: 'bg-cafe-300' },
  { sheet: 'bg-pergamino-200 text-cafe-950', soft: 'text-cafe-800', off: 'text-cafe-700', on: 'bg-cafe-900', none: 'bg-pergamino-400' },
  { sheet: 'cc-oscuro bg-cafe-900 text-pergamino-100', soft: 'text-cafe-200', off: 'text-cafe-300', on: 'bg-pergamino-200', none: 'bg-cafe-700' },
]

function Price({ plan, className = '' }) {
  return (
    <p className={`flex items-baseline gap-2 ${className}`}>
      <span className="d1-display whitespace-nowrap lining-nums tabular-nums">
        {pricing.currency} {plan.price}
      </span>
      <span className="text-[0.9375rem] font-bold">{pricing.period}</span>
    </p>
  )
}

/** Una marca por característica: se ve de un vistazo cuánto trae el plan. */
function Coverage({ plan, tone }) {
  return (
    <div aria-hidden="true" data-coverage className="flex h-12 items-end gap-[5px]">
      {plan.features.map((f) => (
        <span
          key={f.label}
          className={`w-full max-w-[7px] origin-bottom rounded-full ${f.included ? `h-full ${tone.on}` : `h-1/3 ${tone.none}`}`}
        />
      ))}
    </div>
  )
}

/* ── Escritorio: tres hojas que se apilan. De las anteriores siempre queda a la
   vista la pestaña con el nombre y el precio. ───────────────────────────── */
function Sheet({ plan, index }) {
  const tone = TONES[index]
  return (
    <li className="d1-sheet" style={{ '--i': index }}>
      <article
        data-sheet
        className={`origin-top rounded-[28px] px-10 pb-10 shadow-[0_-18px_40px_-30px_rgb(var(--cafe-950)/0.7)] xl:px-12 ${tone.sheet}`}
      >
        <header className="flex h-[76px] items-center justify-between gap-6">
          <h3 className="d1-display text-[2.25rem]">
            {plan.name}
            {index === LAST ? <span className={`d1-italic ml-4 text-[1.375rem] ${tone.soft}`}>El más completo</span> : null}
          </h3>
          <Price plan={plan} className="text-[2.25rem]" />
        </header>

        <div className="grid grid-cols-12 items-end gap-x-10 pt-6">
          <div className="col-span-3 flex h-full flex-col justify-between gap-8">
            <p className={`d1-italic text-[1.5rem] ${tone.soft}`}>{pricing.license}</p>
            <div>
              <Coverage plan={plan} tone={tone} />
              <WhatsAppLink href={plan.href} className="mt-7 w-full !px-4">
                {pricing.cta}
                <span className="sr-only"> sobre el plan {plan.name}</span>
              </WhatsAppLink>
            </div>
          </div>
          <ul className="col-span-9 columns-3 gap-x-9">
            {plan.features.map((f) => (
              <li
                key={f.label}
                className={`flex h-[37px] break-inside-avoid items-center gap-3 whitespace-nowrap text-[clamp(0.875rem,1.08vw,1rem)] ${
                  f.included ? 'font-bold' : tone.off
                }`}
              >
                <PlanMark included={f.included} />
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  )
}

/* ── < 1024px: un plan a la vez, con pestañas fijas ──────────────────────── */
function PlanTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const plan = plans[active]
  const tone = TONES[active]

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
    <div className="mt-8 lg:hidden">
      <div className="sticky top-[68px] z-20 -mx-6 bg-fondo-cosecha px-6 py-3 sm:-mx-8 sm:px-8">
        <div
          role="tablist"
          aria-label="Planes"
          onKeyDown={onKeyDown}
          className="relative grid grid-cols-3 rounded-full bg-cafe-100 p-1"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-cafe-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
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
              className={`relative flex min-h-[48px] flex-col items-center justify-center rounded-full px-2 leading-tight ${
                i === active ? 'text-fondo-cosecha' : 'text-cafe-800'
              }`}
            >
              <span className="text-[1rem] font-extrabold">{p.name}</span>
              <span className="text-[0.75rem] font-semibold lining-nums">
                {pricing.currency} {p.price}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id="d1-plan-panel" aria-labelledby={`d1-tab-${plan.key}`} tabIndex={0} className="pt-4">
        <div key={plan.key} className="d1-swap">
          <div className={`rounded-[24px] p-6 sm:p-8 ${tone.sheet}`}>
            <h3 className="d1-display text-[2.75rem]">{plan.name}</h3>
            <p className={`d1-italic mt-1 text-[1.1875rem] ${tone.soft}`}>
              {pricing.license}
              {active === LAST ? ', el más completo' : ''}
            </p>
            <Price plan={plan} className="mt-5 text-[2.25rem]" />
            <div className="mt-6">
              <Coverage plan={plan} tone={tone} />
            </div>
            <WhatsAppLink href={plan.href} className="mt-7 w-full sm:w-auto">
              {pricing.cta}
              <span className="sr-only"> sobre el plan {plan.name}</span>
            </WhatsAppLink>
          </div>
          <ul className="mt-3 gap-x-10 sm:columns-2">
            {plan.features.map((f) => (
              <li
                key={f.label}
                className={`flex min-h-[46px] break-inside-avoid items-center gap-4 border-b border-cafe-200 py-2 text-[1.0625rem] ${
                  f.included ? 'font-bold text-cafe-900' : 'text-cafe-600'
                }`}
              >
                <PlanMark included={f.included} />
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="precios" className="pt-16 lg:pt-20">
      <Container>
        <SectionTitle top={pricing.titleTop} bottom={pricing.titleBottom} />
        <ol className="mt-10 hidden space-y-6 lg:block">
          {plans.map((plan, i) => (
            <Sheet key={plan.key} plan={plan} index={i} />
          ))}
        </ol>
        <PlanTabs />
      </Container>
    </section>
  )
}
