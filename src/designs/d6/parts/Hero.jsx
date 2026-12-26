import { useEffect, useState } from 'react'
import { hero, vitrina } from '../../../data/content.js'
import Console from './Console.jsx'
import { Button, Container, Tick } from './ui.jsx'

const { answers, checks } = vitrina.hero

/** Responde la pregunta del titular, una respuesta por módulo, y se queda en la última. */
function Answers() {
  const [i, setI] = useState(0)
  const [held, setHeld] = useState(false) // la persona eligió una: se queda
  const last = i === answers.length - 1

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setI(answers.length - 1)
      return undefined
    }
    if (last || held) return undefined
    const timer = setTimeout(() => setI(i + 1), i === 0 ? 3000 : 2100)
    return () => clearTimeout(timer)
  }, [i, last, held])

  return (
    <div data-hero className="mt-5 lg:mt-6">
      <p className="overflow-hidden text-[clamp(1.25rem,5.6vw,2rem)] font-medium leading-[1.3] tracking-[-0.03em] text-pergamino-300 lg:text-[2.25rem]">
        <span className="sr-only">{answers.at(-1)}</span>
        <span key={i} aria-hidden="true" className="d6-swap block whitespace-nowrap">
          {answers[i]}
        </span>
      </p>
      <div role="group" aria-label="Respuestas, una por módulo" className="d6-ticks">
        {answers.map((answer, k) => (
          <button
            key={answer}
            type="button"
            aria-label={answer}
            aria-pressed={k === i}
            data-past={k < i}
            onClick={() => {
              setI(k)
              setHeld(true)
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="px-2 sm:px-3">
      <div className="d6-hero cc-oscuro">
        <svg aria-hidden="true" data-hero-bean viewBox="0 0 24 18" className="d6-hero-bean">
          <ellipse cx="12" cy="9" rx="11" ry="8" fill="currentColor" />
          <path d="M1 10.5C7 13 9 6.5 13 7.5s5 3 10 .2" fill="none" stroke="rgb(var(--cafe-950))" strokeWidth="0.9" />
        </svg>
        <Container className="relative pt-10 lg:pt-16">
          <div className="grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.35fr_1fr]">
            <div className="min-w-0">
              <p data-hero className="text-[1.0625rem] font-semibold text-claro-2">
                {hero.eyebrow}
              </p>
              <h1 data-hero-title className="d6-title mt-4 text-[clamp(2.75rem,11.6vw,4.5rem)] !leading-[0.98] !tracking-[-0.045em] lg:text-[clamp(4rem,6.2vw,6rem)]">
                {hero.title}
              </h1>
              <Answers />
            </div>
            <div>
              <p data-hero className="text-claro-2 lg:text-[1.0625rem]">
                {hero.body}
              </p>
              <div data-hero className="mt-6 flex flex-wrap gap-3">
                <span data-magnet className="flex flex-1 sm:flex-none">
                  <Button tone="miel" page="inicio" section={hero.ctaPrimary.section} className="w-full">
                    {hero.ctaPrimary.label}
                  </Button>
                </span>
                <span data-magnet className="flex flex-1 sm:flex-none">
                  <Button tone="wa" href={hero.ctaSecondary.href} className="w-full">
                    {hero.ctaSecondary.label}
                  </Button>
                </span>
              </div>
            </div>
          </div>
          <div data-hero-window className="mt-10 lg:mt-14">
            <Console />
          </div>
          <ul className="grid gap-x-6 gap-y-3 py-8 text-[0.9375rem] font-medium sm:grid-cols-2 lg:mr-[19.375rem] lg:flex lg:justify-between lg:py-9">
            {checks.map((label) => (
              <li key={label} className="flex items-center gap-2.5">
                <Tick />
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
