import { useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { CoffeeBeanIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { EXT, SectionTitle, Tile, WRAP, cx } from './ui.jsx'

// Cada plan es una baldosa de otro material
const SKIN = {
  basico: {
    material: 'white',
    tileBg: '#FFFFFF',
    chip: 'bg-cafe-900/[0.07]',
    button: 'bg-cafe-900 text-cafe-50 hover:bg-cafe-950',
    more: 'bg-cafe-900/[0.07] hover:bg-cafe-900/[0.12]',
    line: 'border-cafe-900/10',
    yes: 'bg-hoja-700 text-white',
    no: 'bg-cafe-900/[0.08] text-cafe-900',
    off: 'text-cafe-950/65',
    beanOn: 'text-cafe-700',
    beanOff: 'text-cafe-900/15',
    fade: 'from-white',
  },
  avanzado: {
    material: 'pergamino',
    tileBg: '#FAE999',
    chip: 'bg-cafe-900/[0.09]',
    button: 'bg-cafe-900 text-cafe-50 hover:bg-cafe-950',
    more: 'bg-cafe-900/[0.09] hover:bg-cafe-900/[0.15]',
    line: 'border-cafe-900/15',
    yes: 'bg-hoja-700 text-white',
    no: 'bg-cafe-900/10 text-cafe-900',
    off: 'text-cafe-950/70',
    beanOn: 'text-cafe-700',
    beanOff: 'text-cafe-900/20',
    fade: 'from-pergamino-200',
  },
  premium: {
    material: 'espresso',
    tileBg: '#413332',
    chip: 'bg-white/10',
    button: 'bg-pergamino-200 text-cafe-950 hover:bg-pergamino-300',
    more: 'bg-white/10 hover:bg-white/[0.16]',
    line: 'border-white/10',
    yes: 'bg-hoja-500 text-cafe-950',
    no: 'bg-white/10 text-cafe-50',
    off: 'text-cafe-50/60',
    beanOn: 'text-pergamino-300',
    beanOff: 'text-white/15',
    fade: 'from-cafe-900',
    badge: 'El más completo',
  },
}

const PEEK_ROWS = 6 // filas visibles antes de desplegar

// 28 granos: uno por característica; los rellenos son los que incluye el plan
function BeanMeter({ plan, skin }) {
  return (
    <div className="mt-7">
      <div aria-hidden="true" className="grid max-w-[336px] grid-cols-[repeat(14,minmax(0,1fr))] gap-x-1 gap-y-1.5" style={{ '--bean-crease': skin.tileBg }}>
        {plan.features.map((feature) => (
          <CoffeeBeanIcon key={feature.label} className={cx('h-auto w-full', feature.included ? skin.beanOn : skin.beanOff)} />
        ))}
      </div>
      <p className="mt-3 text-[16px] font-semibold">
        <span className="font-gabarito text-[1.3rem] font-extrabold">
          {plan.includedCount} de {pricing.totalFeatures}
        </span>{' '}
        características
      </p>
    </div>
  )
}

function PlanTile({ plan, expanded, onToggle, idPrefix, wide = false, className }) {
  const skin = SKIN[plan.key] ?? SKIN.basico
  const listId = `${idPrefix}-${plan.key}-lista`
  const titleId = `${idPrefix}-${plan.key}-titulo`
  return (
    <Tile as="article" material={skin.material} aria-labelledby={titleId} className={cx('flex flex-col p-6 sm:p-8 lg:p-7 xl:p-10', className)}>
      <div className={cx(wide && 'md:grid md:grid-cols-2 md:items-end md:gap-8')}>
        <div>
          <div className="flex flex-wrap items-center gap-1.5 xl:gap-2">
            <span className={cx('whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-semibold leading-none xl:px-3 xl:text-[14px]', skin.chip)}>
              {pricing.license}
            </span>
            {skin.badge ? (
              <span className="whitespace-nowrap rounded-full bg-pergamino-200 px-2.5 py-1.5 text-[13.5px] font-bold leading-none text-cafe-950 xl:px-3 xl:text-[14px]">
                {skin.badge}
              </span>
            ) : null}
          </div>
          <h3 id={titleId} className="mt-5 font-gabarito text-[2.5rem] font-extrabold leading-none tracking-[-0.025em] xl:text-[2.75rem]">
            {plan.name}
          </h3>
          <p className="mt-6 font-gabarito">
            <span className="block text-[clamp(2.5rem,3.7vw,3.3rem)] font-black leading-none tracking-[-0.035em]">
              {pricing.currency} {plan.price}
            </span>
            <span className="mt-2 block font-figtree text-[16px] font-semibold opacity-80">{pricing.period}</span>
          </p>
        </div>
        <div>
          <BeanMeter plan={plan} skin={skin} />
          <a
            href={plan.href}
            {...EXT}
            className={cx(
              'mt-7 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full px-6 text-[16px] font-bold transition-colors',
              skin.button,
            )}
          >
            <WhatsAppIcon size={20} aria-hidden="true" />
            {pricing.cta}
            <span className="sr-only"> sobre el plan {plan.name}</span>
          </a>
        </div>
      </div>

      <div className="relative mt-8">
        <ul
          id={listId}
          className={cx('text-[15.5px] leading-snug', wide && 'md:columns-2 md:gap-x-10', !expanded && 'overflow-hidden')}
          style={expanded ? undefined : { maxHeight: PEEK_ROWS * 44 }}
        >
          {plan.features.map((feature) => (
            <li
              key={feature.label}
              className={cx('flex min-h-[44px] break-inside-avoid items-center gap-3 border-t py-2', skin.line, !feature.included && skin.off)}
            >
              <span aria-hidden="true" className={cx('grid h-6 w-6 shrink-0 place-items-center rounded-full', feature.included ? skin.yes : skin.no)}>
                {feature.included ? <Check size={14} strokeWidth={3} /> : <X size={13} strokeWidth={2.6} />}
              </span>
              <span className={cx(feature.included ? 'font-medium' : 'line-through decoration-1')}>{feature.label}</span>
              <span className="sr-only">{feature.included ? '(incluido)' : '(no incluido)'}</span>
            </li>
          ))}
        </ul>
        {!expanded ? (
          <span aria-hidden="true" className={cx('pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t to-transparent', skin.fade)} />
        ) : null}
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={listId}
        className={cx('mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold transition-colors', skin.more)}
      >
        {expanded ? 'Ver menos' : `Ver las ${pricing.totalFeatures} características`}
        <ChevronDown size={18} strokeWidth={2.4} aria-hidden="true" className={cx('transition-transform motion-reduce:transition-none', expanded && 'rotate-180')} />
      </button>
    </Tile>
  )
}

export default function Pricing() {
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState(0)
  const plans = pricing.plans
  const toggle = () => setExpanded((v) => !v)

  // Flechas izquierda/derecha entre pestañas (móvil y tableta)
  const onTabKey = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + plans.length) % plans.length
    setActive(next)
    document.getElementById(`d3-plan-tab-${plans[next].key}`)?.focus()
  }

  return (
    <section id="precios" aria-labelledby="d3-pricing-title" className={cx(WRAP, 'mt-20 lg:mt-28')}>
      <div className="lg:pl-2">
        <SectionTitle id="d3-pricing-title" top={pricing.titleTop} bottom={pricing.titleBottom} />
      </div>

      {/* Escritorio: los tres planes lado a lado; las listas se despliegan a la vez */}
      <div className="mt-8 hidden gap-4 lg:grid lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanTile key={plan.key} plan={plan} expanded={expanded} onToggle={toggle} idPrefix="d3-plan" />
        ))}
      </div>

      {/* Móvil y tableta: un plan a la vez, con pestañas */}
      <div className="mt-6 lg:hidden">
        <div
          role="tablist"
          aria-label="Planes"
          className="sticky top-[84px] z-30 grid grid-cols-3 gap-1 rounded-full bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(65,51,50,0.55)] ring-1 ring-cafe-900/10"
        >
          {plans.map((plan, i) => (
            <button
              key={plan.key}
              type="button"
              role="tab"
              id={`d3-plan-tab-${plan.key}`}
              aria-selected={i === active}
              aria-controls="d3-plan-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onTabKey}
              className="min-h-[48px] rounded-full px-2 font-gabarito text-[1.05rem] font-bold text-cafe-900 transition-colors aria-selected:bg-cafe-900 aria-selected:text-cafe-50"
            >
              {plan.name}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="d3-plan-panel" aria-labelledby={`d3-plan-tab-${plans[active].key}`} className="mt-3">
          <PlanTile plan={plans[active]} expanded={expanded} onToggle={toggle} idPrefix="d3-plan-m" wide />
        </div>
      </div>
    </section>
  )
}
