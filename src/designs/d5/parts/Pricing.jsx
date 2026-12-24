import { useState } from 'react'
import { Check, ChevronDown, Minus } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { EXT, MobileStop, Pin, Title, Wrap, btn } from './ui.jsx'

// Precios: los tres planes como tres niveles de un mismo ramal. Cada nivel
// muestra cuántas de las 28 características incluye; la tabla de abajo las
// compara una por una (las 28 filas, para los tres planes).

const TOTAL = pricing.totalFeatures
const PREVIEW_ROWS = 8

// Del más claro al más tostado
const TONES = [
  {
    card: 'bg-pergamino-50 ring-1 ring-inset ring-cafe-950/15',
    sub: 'text-cafe-800',
    count: 'text-cereza-600',
    on: 'bg-cereza-600',
    off: 'bg-cafe-950/15',
  },
  {
    card: 'bg-pergamino-200',
    sub: 'text-cafe-900',
    count: 'text-cereza-700',
    on: 'bg-cereza-600',
    off: 'bg-cafe-950/20',
  },
  {
    card: 'd5-dark bg-cafe-950 text-white',
    sub: 'text-cafe-200',
    count: 'text-pergamino-200',
    on: 'bg-pergamino-200',
    off: 'bg-white/20',
  },
]

const RISE = ['lg:mt-28', 'lg:mt-14', 'lg:mt-0']

function Meter({ plan, tone }) {
  return (
    <div className="mt-7">
      <p className="flex items-baseline gap-2">
        <span className={`d5-num text-[2.5rem] ${tone.count}`}>{plan.includedCount}</span>
        <span className={`text-[1.0625rem] font-medium ${tone.sub}`}>de {TOTAL} características</span>
      </p>
      <div aria-hidden="true" className="mt-3 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-x-1 gap-y-1.5">
        {Array.from({ length: TOTAL }, (_, i) => (
          <span key={i} className={`h-2 rounded-full ${i < plan.includedCount ? tone.on : tone.off}`} />
        ))}
      </div>
    </div>
  )
}

function PlanCard({ plan, index, isLast }) {
  const tone = TONES[index] ?? TONES[0]
  const complete = plan.includedCount === TOTAL
  return (
    <li className={`relative ${RISE[index] ?? ''}`}>
      {/* Tramo del ramal sobre la tarjeta (escritorio): escalón hacia el siguiente nivel */}
      <span
        aria-hidden="true"
        className={`d5-dots-x absolute -top-9 hidden lg:block ${index === 0 ? '-left-9' : '-left-3'} ${isLast ? 'right-1/2' : '-right-3'}`}
      />
      {!isLast && <span aria-hidden="true" className="d5-dots-y absolute -right-[15px] -top-[92px] hidden h-[62px] lg:block" />}
      <span
        aria-hidden="true"
        className={`absolute -top-[43px] hidden h-5 w-5 rounded-full border-[3px] border-cereza-600 lg:block ${
          isLast ? 'left-1/2 -ml-2.5 bg-cereza-600' : 'left-8 bg-white'
        }`}
      />
      {/* Móvil: marcador sobre la línea vertical */}
      <span
        aria-hidden="true"
        className="absolute -left-[31px] top-9 h-5 w-5 rounded-full border-[3px] border-cereza-600 bg-white lg:hidden"
      />

      <article className={`relative flex flex-col rounded-[28px] p-6 sm:p-8 lg:max-xl:p-7 ${tone.card}`}>
        {complete && (
          <p className="d5-label absolute -top-3.5 right-6 rounded-full bg-cereza-600 px-4 py-2 text-[0.9375rem] leading-none text-white shadow-[0_0_0_4px_#fff]">
            El más completo
          </p>
        )}
        <h3 className="d5-display text-[2.5rem] lg:text-[2.75rem]">{plan.name}</h3>
        <p className={`mt-1.5 text-[1.0625rem] ${tone.sub}`}>{pricing.license}</p>

        <p className="mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 lg:max-xl:flex-col lg:max-xl:items-start">
          <span className="d5-num whitespace-nowrap text-[clamp(3rem,13vw,3.75rem)] lg:text-[clamp(2.75rem,4.5vw,4.25rem)]">
            {pricing.currency} {plan.price}
          </span>
          <span className={`text-[1.0625rem] font-medium ${tone.sub}`}>{pricing.period}</span>
        </p>

        <Meter plan={plan} tone={tone} />

        <a href={plan.href} {...EXT} className={btn('whatsapp', 'mt-8 w-full')}>
          <WhatsAppIcon aria-hidden="true" className="shrink-0 text-[1.35em]" />
          <span>
            {pricing.cta}
            <span className="sr-only"> sobre el plan {plan.name}</span>
          </span>
        </a>
      </article>
    </li>
  )
}

function Cell({ value }) {
  if (value === true)
    return (
      <>
        <span aria-hidden="true" className="d5-yes">
          <Check size={15} strokeWidth={3.2} />
        </span>
        <span className="sr-only">Incluido</span>
      </>
    )
  if (value === false)
    return (
      <>
        <span aria-hidden="true" className="d5-no">
          <Minus size={13} strokeWidth={3} />
        </span>
        <span className="sr-only">No incluido</span>
      </>
    )
  return <span className="d5-num text-[1.5rem] text-cereza-600">{value}</span>
}

function Compare() {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-16 lg:mt-24">
      <h3 className="d5-display text-[2rem] lg:text-[2.5rem]">Compara los 3 planes</h3>

      <div className="relative mt-6">
        <table id="d5-compare" className="d5-compare w-full table-fixed text-left">
          <caption className="sr-only">
            Las {TOTAL} características y cuáles incluye cada plan: {pricing.plans.map((p) => p.name).join(', ')}
          </caption>
          <colgroup>
            <col className="w-[37%] sm:w-[46%]" />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="py-3 pr-2 align-bottom text-[0.9375rem] font-medium text-cafe-700">
                Característica
              </th>
              {pricing.plans.map((plan) => (
                <th key={plan.key} scope="col" className="px-1 py-3 text-center align-bottom">
                  <span className="d5-display block text-[0.9375rem] sm:text-[1.5rem]">{plan.name}</span>
                  <span className="mt-1 hidden text-[0.9375rem] font-medium text-cafe-700 sm:block">
                    {pricing.currency} {plan.price}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pricing.comparison.map((row, i) => (
              <tr key={row.label} hidden={!open && i >= PREVIEW_ROWS}>
                <th scope="row" className="py-3 pr-2 text-[0.9375rem] font-medium leading-snug sm:text-[1.0625rem]">
                  {row.label}
                </th>
                {row.values.map((value, col) => (
                  <td key={pricing.plans[col].key} className="px-1 py-3 text-center align-middle">
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!open && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-white/0"
          />
        )}
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="d5-compare"
        data-d5-compare-toggle
        onClick={() => setOpen((v) => !v)}
        className={btn('dark', 'mt-6')}
      >
        {open ? 'Ver menos' : `Ver las ${TOTAL} características`}
        <ChevronDown size={20} aria-hidden="true" className={open ? 'rotate-180' : ''} />
      </button>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="precios" data-route-section className="relative py-20 lg:py-28">
      <Wrap>
        <MobileStop />
        <Title top={pricing.titleTop} bottom={pricing.titleBottom}>
          <Pin cap />
        </Title>

        <div className="relative mt-10 pl-9 lg:mt-24 lg:pl-0">
          <span aria-hidden="true" className="d5-dots-y absolute bottom-12 left-[12px] top-9 lg:hidden" />
          <ol className="grid gap-5 lg:grid-cols-3 lg:items-start lg:gap-6">
            {pricing.plans.map((plan, i) => (
              <PlanCard key={plan.key} plan={plan} index={i} isLast={i === pricing.plans.length - 1} />
            ))}
          </ol>
        </div>

        <Compare />
      </Wrap>
    </section>
  )
}
