import { Check, X } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { Container, Stamp, WhatsAppButton } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1
const HEAD = ['bg-fique-200 text-cafe-950', 'bg-cereza-700 text-pergamino-100', 'bg-cafe-950 text-pergamino-300']

/* Tres bultos que llegan desde el fondo. Las filas quedan alineadas, así los
   planes se comparan de lado a lado. En móvil se deslizan. */
export default function Pricing() {
  return (
    <section id="precios" className="d4-scene d4-over d4-burlap z-[3] overflow-x-clip pb-20 pt-20 lg:pb-32 lg:pt-28">
      <Container>
        <Stamp lines={[pricing.titleTop, pricing.titleBottom]} className="text-[17vw] text-cafe-950 lg:text-center lg:text-[min(11vw,11rem)] [&>span:last-child]:text-cereza-700" />
      </Container>
      <ul className="d4-3d mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8 lg:mx-auto lg:mt-20 lg:grid lg:max-w-[1560px] lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-16 lg:pb-0">
        {plans.map((plan, i) => (
          <li key={plan.key} data-sack className="w-[84vw] max-w-[420px] shrink-0 snap-center lg:w-auto lg:max-w-none">
            <article data-hang className="flex h-full flex-col bg-fondo-fique shadow-[0_34px_60px_-30px_rgb(var(--cafe-950)/0.95)]">
              <header className={`px-6 pb-6 pt-7 xl:px-8 ${HEAD[i]}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="d4-type text-[3.25rem] xl:text-[4rem]">{plan.name}</h3>
                  {i === LAST ? (
                    <span className="d4-type mt-1 bg-pergamino-300 px-2.5 py-1.5 text-[1.0625rem] text-cafe-950">El más completo</span>
                  ) : null}
                </div>
                <p className="mt-1 font-semibold">{pricing.license}</p>
                <p className="mt-5 flex items-baseline gap-2 whitespace-nowrap">
                  <span className="d4-type text-[3rem] tabular-nums xl:text-[3.75rem]">
                    {pricing.currency} {plan.price}
                  </span>
                  <span className="font-semibold">{pricing.period}</span>
                </p>
              </header>
              <div className="px-6 pb-3 pt-6 xl:px-8">
                <WhatsAppButton href={plan.href} wrapClassName="w-[calc(100%-7px)]">
                  {pricing.cta}
                  <span className="sr-only"> sobre el plan {plan.name}</span>
                </WhatsAppButton>
              </div>
              <ul className="px-6 pb-7 pt-4 xl:px-8">
                {plan.features.map((f) => (
                  <li
                    key={f.label}
                    className={`flex h-[42px] items-center gap-3 border-t border-fique-300 text-[1rem] ${f.included ? 'font-semibold' : 'text-cafe-600'}`}
                  >
                    {f.included ? (
                      <Check aria-hidden="true" size={19} strokeWidth={3.2} className="shrink-0 text-hoja-800" />
                    ) : (
                      <X aria-hidden="true" size={17} className="shrink-0 text-fique-600" />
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
