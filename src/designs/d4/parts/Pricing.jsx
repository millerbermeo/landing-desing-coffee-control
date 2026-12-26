import { useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { Container, Stamp, WhatsAppButton } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1
const HEAD = ['bg-fique-200 text-cafe-950', 'bg-cereza-700 text-pergamino-100', 'bg-cafe-950 text-pergamino-200']

/* Tres bultos que llegan desde el fondo. Las filas quedan alineadas, así los
   planes se comparan de lado a lado. En móvil se deslizan. */
// Filas en las que los tres planes no dicen lo mismo
const DIFFERS = pricing.comparison.map((row) => new Set(row.values).size > 1)

export default function Pricing() {
  const [only, setOnly] = useState(false) // resaltar solo las diferencias
  const [row, setRow] = useState(-1) // fila señalada: se enciende en los tres
  const [shown, setShown] = useState(0) // plan a la vista en el carrusel
  const list = useRef(null)

  const onScroll = () => {
    const el = list.current
    const max = el.scrollWidth - el.clientWidth
    if (max > 0) setShown(Math.round((el.scrollLeft / max) * LAST))
  }
  const show = (i) => {
    const el = list.current
    const card = el.children[i]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <section id="precios" className="d4-scene d4-over d4-burlap d4-burlap-top z-[3] overflow-x-clip pb-16 pt-16 lg:pb-20 lg:pt-16">
      <Container>
        <Stamp lines={[pricing.titleTop, pricing.titleBottom]} className="text-[17vw] text-cafe-950 lg:text-center lg:text-[min(8vw,8.5rem)] [&>span:last-child]:text-cereza-700" />
        <div className="mt-7 flex justify-center">
          <button type="button" aria-pressed={only} onClick={() => setOnly((v) => !v)} className="d4-switch d4-cap">
            <span aria-hidden="true" />
            Resaltar diferencias
          </button>
        </div>
        <div className="mt-4 flex gap-2 lg:hidden">
          {plans.map((plan, i) => (
            <button key={plan.key} type="button" aria-pressed={i === shown} onClick={() => show(i)} className="d4-tab d4-cap">
              {plan.name}
            </button>
          ))}
        </div>
      </Container>
      <ul ref={list} onScroll={onScroll} className="d4-3d relative mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8 lg:mx-auto lg:mt-12 lg:grid lg:max-w-[97.5rem] lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-16 lg:pb-0">
        {plans.map((plan, i) => (
          <li key={plan.key} data-sack className="w-[84vw] max-w-[26.25rem] shrink-0 snap-center lg:w-auto lg:max-w-none">
            <article data-hang className="flex h-full flex-col bg-fondo-fique shadow-[0_2.125rem_3.75rem_-1.875rem_rgb(var(--cafe-950)/0.95)]">
              <header className={`relative px-6 pb-5 pt-6 xl:px-8 ${HEAD[i]}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="d4-type text-[3rem] xl:text-[3.5rem]">{plan.name}</h3>
                  {i === LAST ? (
                    <span className="d4-cap mt-2 shrink-0 lg:max-xl:absolute lg:max-xl:-top-3 lg:max-xl:right-4 lg:max-xl:mt-0 bg-pergamino-200 px-2 py-1 text-[0.8125rem] text-cafe-950">El más completo</span>
                  ) : null}
                </div>
                <p className="mt-1 font-semibold">{pricing.license}</p>
                <p className="mt-3 flex items-baseline gap-2 whitespace-nowrap">
                  <span className="d4-num text-[2.25rem] lg:text-[1.875rem] xl:text-[min(3.1vw,3rem)]">
                    {pricing.currency} {plan.price}
                  </span>
                  <span className="font-semibold">{pricing.period}</span>
                </p>
              </header>
              <div className="px-6 pb-3 pt-6 xl:px-8">
                <WhatsAppButton href={plan.href} wrapClassName="w-[calc(100%-0.4375rem)]">
                  {pricing.cta}
                  <span className="sr-only"> sobre el plan {plan.name}</span>
                </WhatsAppButton>
              </div>
              <div className="px-6 pt-4 xl:px-8">
                <p className="flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold">
                  <span>Funciones incluidas</span>
                  <span className="d4-num text-[1.25rem]">
                    {plan.includedCount}
                    <span className="text-[0.9375rem] text-cafe-600"> de {pricing.totalFeatures}</span>
                  </span>
                </p>
                <span aria-hidden="true" className="d4-meter">
                  <i data-meter style={{ width: `${(plan.includedCount / pricing.totalFeatures) * 100}%` }} />
                </span>
              </div>
              <ul className="px-3 pb-7 pt-3 xl:px-5" onPointerLeave={() => setRow(-1)}>
                {plan.features.map((f, j) => (
                  <li
                    key={f.label}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setRow(j)}
                    data-lit={row === j ? '' : undefined}
                    data-dim={only && !DIFFERS[j] ? '' : undefined}
                    className={`d4-row flex h-[2.625rem] items-center gap-3 border-t border-fique-300 px-3 text-[1rem] lg:h-[2.0625rem] lg:max-xl:text-[0.8125rem] lg:max-xl:leading-[1.15] ${f.included ? 'font-semibold' : 'text-cafe-600'}`}
                  >
                    {f.included ? (
                      <Check aria-hidden="true" size="1.1875rem" strokeWidth={3.2} className="shrink-0 text-hoja-800" />
                    ) : (
                      <X aria-hidden="true" size="1.0625rem" className="shrink-0 text-cafe-600" />
                    )}
                    <span className="sr-only">{f.included ? 'Incluido: ' : 'No incluido: '}</span>
                    {f.label}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
