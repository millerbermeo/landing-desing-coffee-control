import { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { pricing } from '../../../data/content.js'
import { gsap } from '../../../motion/engine.js'
import { Button, Container, Kicker } from './ui.jsx'

const { plans } = pricing
const LAST = plans.length - 1
const amount = (plan) => Number(plan.price.replace(/\D/g, ''))
const format = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.')

/** Número que viaja de un valor a otro cuando cambia el plan. */
function Rolling({ value, className }) {
  const el = useRef(null)
  const state = useRef({ n: value })
  const [first] = useState(value)

  useEffect(() => {
    const paint = () => {
      if (el.current) el.current.textContent = format(state.current.n)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.current.n = value
      paint()
      return undefined
    }
    const tween = gsap.to(state.current, { n: value, duration: 0.8, ease: 'power3.out', onUpdate: paint })
    return () => tween.kill()
  }, [value])

  return (
    <span ref={el} aria-hidden="true" className={className}>
      {format(first)}
    </span>
  )
}

/* Un solo plan a la vez. La lista no cambia de lugar: solo se apagan o se
   encienden las filas, y así se ve qué gana cada plan. */
export default function Pricing() {
  const [index, setIndex] = useState(LAST)
  const plan = plans[index]

  return (
    <section id="precios" className="flex flex-col justify-center py-24 lg:min-h-[100svh] lg:py-14">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker className="mb-4">Planes anuales</Kicker>
            <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:text-[min(4.4vw,7.4svh,4.5rem)]">
              {pricing.titleTop} <span className="block text-cereza-600">{pricing.titleBottom}</span>
            </h2>
          </div>
          <fieldset data-fade className="relative w-full rounded-full bg-cafe-50 p-1.5 lg:w-[26.25rem] xl:w-[31.25rem]">
            <legend className="sr-only">{pricing.titleBottom}</legend>
            <span aria-hidden="true" className="absolute inset-1.5 block">
              <span
                className="block h-full w-1/3 rounded-full bg-cafe-950 transition-transform duration-500 [transition-timing-function:var(--out)]"
                style={{ transform: `translateX(${index * 100}%)` }}
              />
            </span>
            <div className="relative grid grid-cols-3">
              {plans.map((p, i) => (
                <label
                  key={p.key}
                  className={`flex h-[3.75rem] cursor-pointer flex-col items-center justify-center rounded-full leading-tight text-[1.0625rem] font-semibold transition duration-300 active:scale-95 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-cereza-600 ${
                    i === index ? 'text-fondo-ruta' : 'text-cafe-700 hover:text-cereza-600'
                  }`}
                >
                  <input type="radio" name="d5-plan" value={p.key} checked={i === index} onChange={() => setIndex(i)} className="sr-only" />
                  {p.name}
                  <span aria-hidden="true" className="text-[0.8125rem] font-medium tabular-nums opacity-80">
                    {pricing.currency}
                    {p.price}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div data-fade className="mt-12 flex flex-col gap-8 lg:mt-[4svh] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-4 font-medium text-cafe-700">
              {pricing.license}
              <span
                className={`rounded-full bg-cereza-600 px-3 py-1 text-[0.875rem] font-semibold text-fondo-ruta transition duration-500 [transition-timing-function:var(--out)] ${
                  index === LAST ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
                aria-hidden={index !== LAST}
              >
                El más completo
              </span>
            </p>
            <p className="mt-5 flex items-baseline gap-4">
              <span className="sr-only">
                {pricing.currency} {plan.price}
              </span>
              <span className="d5-num text-[15vw] sm:text-[7rem] lg:text-[min(10vw,16svh,10rem)]">
                <span aria-hidden="true" className="mr-[0.08em]">{pricing.currency}</span>
                <Rolling value={amount(plan)} />
              </span>
              <span className="text-[1.125rem] font-medium lg:text-[1.375rem]">{pricing.period}</span>
            </p>
          </div>
          <Button whatsapp href={plan.href} wrapClassName="w-full sm:w-auto sm:self-start lg:self-auto">
            {pricing.cta}
            <span className="sr-only"> sobre el plan {plan.name}</span>
          </Button>
        </div>

        {/* Un punto por función: los encendidos son los del plan */}
        <div data-fade className="mt-10 lg:mt-[4svh]">
          <p className="text-[1.0625rem] font-medium" aria-live="polite">
            El plan {plan.name} incluye <strong className="font-bold text-cereza-600 tabular-nums">{plan.includedCount}</strong> de {pricing.totalFeatures} funciones
          </p>
          <span aria-hidden="true" className="d5-meter mt-3">
            {plan.features.map((_, i) => (
              <i key={i} data-on={i < plan.includedCount} style={{ transitionDelay: `${i * 14}ms` }} />
            ))}
          </span>
        </div>

        <ul data-fade className="mt-6 grid gap-x-6 border-t border-cafe-200 pt-4 sm:grid-cols-2 lg:mt-[3svh] lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-10 xl:grid-cols-4 xl:grid-rows-7">
          {plan.features.map((f, i) => (
            <li
              key={i}
              className={`d5-feature flex min-h-[2.375rem] items-center gap-2.5 text-[1rem] lg:text-[0.9375rem] transition-[color,transform] duration-500 [transition-timing-function:var(--out)] lg:min-h-[min(2.375rem,4.2svh)] ${
                f.included ? 'font-medium' : 'text-cafe-600'
              }`}
              style={{ transitionDelay: `${(i % 7) * 25 + Math.floor(i / 7) * 45}ms` }}
            >
              <span aria-hidden="true" className="relative grid h-5 w-5 shrink-0 place-items-center">
                <Check
                  size="1.125rem"
                  strokeWidth={2.6}
                  className={`absolute text-cereza-600 transition duration-500 [transition-timing-function:var(--out)] ${f.included ? 'scale-100 opacity-100' : '-rotate-45 scale-0 opacity-0'}`}
                  style={{ transitionDelay: 'inherit' }}
                />
                <X size="0.9375rem" className={`absolute text-cafe-600 transition duration-300 ${f.included ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`} />
              </span>
              <span className="sr-only">{f.included ? 'Incluido: ' : 'No incluido: '}</span>
              {f.label}
              {f.included ? null : (
                <span className="ml-auto shrink-0 rounded-full border border-cafe-200 px-1.5 text-[0.6875rem] font-medium leading-[1.6] lg:sr-only xl:not-sr-only xl:ml-auto">
                  <span className="sr-only">, disponible desde </span>
                  {plans.find((p) => p.features[i].included)?.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
