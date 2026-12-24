import { useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { Container, Glass, Glow, SectionTitle, Spotlight, WhatsAppButton, cx } from './ui.jsx'

const FEATURED = 'premium'
const TOTAL = pricing.totalFeatures

function Row({ feature, dense = false, active = false, onEnter }) {
  return (
    <li
      onMouseEnter={onEnter}
      className={cx(
        'relative flex break-inside-avoid items-center gap-3 border-t border-white/[0.07] text-[15px] leading-tight',
        dense ? 'min-h-[42px] py-2' : 'h-[42px]',
        feature.included ? 'font-medium text-cafe-50' : 'text-cafe-200/60',
      )}
    >
      {onEnter ? (
        <span
          aria-hidden="true"
          className={cx(
            'pointer-events-none absolute -inset-x-3 inset-y-0 rounded-[10px] bg-pergamino-200/[0.08] transition-opacity duration-150 motion-reduce:transition-none',
            active ? 'opacity-100' : 'opacity-0',
          )}
        />
      ) : null}
      {feature.included ? (
        <span className="relative grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-pergamino-200/[0.14] text-pergamino-200 ring-1 ring-pergamino-200/30">
          <Check size={13} strokeWidth={3} aria-hidden="true" />
        </span>
      ) : (
        <span className="relative grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-cereza-300 ring-1 ring-cereza-400/45">
          <X size={12} strokeWidth={3} aria-hidden="true" />
        </span>
      )}
      <span className="relative">
        <span className="sr-only">{feature.included ? 'Incluido: ' : 'No incluido: '}</span>
        {feature.label}
      </span>
    </li>
  )
}

function PlanHead({ plan, headingAs: Heading = 'h3' }) {
  const featured = plan.key === FEATURED
  const pct = Math.round((plan.includedCount / TOTAL) * 100)
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <Heading className="d2-display text-[1.55rem] font-semibold leading-none text-cafe-50">{plan.name}</Heading>
        <span className="mt-0.5 shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[13px] font-semibold text-cafe-100/90">
          {pricing.license}
        </span>
      </div>

      <p className="mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="d2-display d2-gold-text whitespace-nowrap text-[clamp(1.9rem,2.7vw,2.45rem)] font-semibold leading-none">
          {pricing.currency} {plan.price}
        </span>
        <span className="text-[15px] font-semibold text-cafe-100/85">{pricing.period}</span>
      </p>

      <div className="mt-7">
        <p className="flex items-baseline justify-between text-[15px] text-cafe-100/90">
          <span>
            <span className="d2-display text-[1.05rem] font-medium text-pergamino-200">
              {plan.includedCount} de {TOTAL}
            </span>{' '}
            características
          </span>
        </p>
        <div aria-hidden="true" className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-pergamino-400 to-pergamino-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <WhatsAppButton
        href={plan.href}
        variant={featured ? 'solid' : 'glass'}
        srSuffix={`sobre el plan ${plan.name}`}
        className="mt-7 w-full"
      >
        {pricing.cta}
      </WhatsAppButton>
    </>
  )
}

function Badge() {
  return (
    <p className="absolute -top-3.5 left-7 z-10 rounded-full bg-pergamino-200 px-3.5 py-1.5 text-[13px] font-bold leading-none text-cafe-950 shadow-[0_8px_24px_-6px_rgba(250,233,153,0.6)]">
      El más completo
    </p>
  )
}

// ── Escritorio: tres columnas con las 28 filas alineadas entre planes.
// Al pasar el cursor por una fila se resalta la misma fila en los tres planes.
function PlanColumn({ plan, hoverRow, onHoverRow }) {
  const featured = plan.key === FEATURED
  const body = (
    <>
      <PlanHead plan={plan} />
      <ul className="mt-8" onMouseLeave={() => onHoverRow(null)}>
        {plan.features.map((f, i) => (
          <Row key={f.label} feature={f} active={hoverRow === i} onEnter={() => onHoverRow(i)} />
        ))}
      </ul>
    </>
  )

  if (featured) {
    return (
      <li className="relative">
        <Badge />
        <div className="d2-halo">
          <div className="d2-halo-in px-7 pb-6 pt-9">{body}</div>
        </div>
      </li>
    )
  }
  return (
    <Glass as="li" className="rounded-[30px] px-7 pb-6 pt-9">
      {body}
    </Glass>
  )
}

// ── Móvil y tableta: un plan a la vez, con pestañas que se quedan a la vista ──
function PlanTabs() {
  const plans = pricing.plans
  const [active, setActive] = useState(plans[0].key)
  const tabs = useRef({})
  const plan = plans.find((p) => p.key === active) ?? plans[0]
  const featured = plan.key === FEATURED

  const onKeyDown = (e) => {
    const i = plans.findIndex((p) => p.key === active)
    let next = null
    if (e.key === 'ArrowRight') next = plans[(i + 1) % plans.length]
    else if (e.key === 'ArrowLeft') next = plans[(i - 1 + plans.length) % plans.length]
    else if (e.key === 'Home') next = plans[0]
    else if (e.key === 'End') next = plans[plans.length - 1]
    if (!next) return
    e.preventDefault()
    setActive(next.key)
    tabs.current[next.key]?.focus()
  }

  const panel = (
    <>
      <PlanHead plan={plan} headingAs="h3" />
      <ul className="mt-8 gap-x-10 md:columns-2">
        {plan.features.map((f) => (
          <Row key={f.label} feature={f} dense />
        ))}
      </ul>
    </>
  )

  return (
    <div className="mt-9 lg:hidden">
      <div className="sticky top-[84px] z-20 -mx-2 px-2 py-2">
        <div
          role="tablist"
          aria-label="Planes"
          onKeyDown={onKeyDown}
          className="grid grid-cols-3 gap-1 rounded-full border border-white/15 bg-[#1B120E]/90 p-1 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          {plans.map((p) => {
            const selected = p.key === active
            return (
              <button
                key={p.key}
                ref={(el) => {
                  tabs.current[p.key] = el
                }}
                type="button"
                role="tab"
                id={`d2-tab-${p.key}`}
                aria-selected={selected}
                aria-controls="d2-plan-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(p.key)}
                className={cx(
                  'd2-display min-h-[44px] rounded-full px-1 text-[12.5px] font-medium transition-colors min-[400px]:text-[13.5px]',
                  selected ? 'bg-pergamino-200 text-cafe-950' : 'text-cafe-100/90 hover:bg-white/[0.08]',
                )}
              >
                {p.name}
              </button>
            )
          })}
        </div>
      </div>

      <div id="d2-plan-panel" role="tabpanel" aria-labelledby={`d2-tab-${plan.key}`} tabIndex={0} className="relative mt-6 rounded-[30px]">
        {featured ? (
          <>
            <Badge />
            <div className="d2-halo">
              <div className="d2-halo-in px-6 pb-5 pt-9 sm:px-8">{panel}</div>
            </div>
          </>
        ) : (
          <Glass className="rounded-[30px] px-6 pb-5 pt-9 sm:px-8">{panel}</Glass>
        )}
      </div>
    </div>
  )
}

export default function Pricing() {
  const [hoverRow, setHoverRow] = useState(null)
  return (
    <section id="precios" aria-labelledby="d2-pricing-title" className="relative py-20 lg:py-28">
      <Glow className="left-1/2 top-[4%] h-[700px] w-[1100px] max-w-[170vw] -translate-x-1/2" color="217,165,30" strength={0.13} />

      <Container className="relative">
        <SectionTitle id="d2-pricing-title" top={pricing.titleTop} bottom={pricing.titleBottom} align="center" />

        <PlanTabs />

        <Spotlight as="ul" className="mt-16 hidden items-start gap-5 lg:grid lg:grid-cols-3 xl:gap-7">
          {pricing.plans.map((plan) => (
            <PlanColumn key={plan.key} plan={plan} hoverRow={hoverRow} onHoverRow={setHoverRow} />
          ))}
        </Spotlight>
      </Container>
    </section>
  )
}
