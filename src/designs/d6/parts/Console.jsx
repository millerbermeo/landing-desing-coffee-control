import { useEffect, useRef, useState } from 'react'
import { Calculator, Check, RefreshCw, Route, Sprout, Truck, Warehouse } from 'lucide-react'
import { vitrina } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { Grain, Num, Screen, format } from './ui.jsx'

export const MODULE_ICONS = { inventarios: Warehouse, trazabilidad: Route, liquidacion: Calculator, cafeteros: Sprout, transformacion: RefreshCw, ventas: Truck }

const data = vitrina.console
const VISIBLE = 4
const BEST = data.week.reduce((best, d, i, week) => (d.kg > week[best].kg ? i : best), 0)
const weekTotal = data.week.reduce((sum, d) => sum + d.kg, 0)
const stockTotal = data.stock.reduce((sum, s) => sum + s.kg, 0)
const STOCK_COLORS = ['bg-fique-400', 'bg-cafe-500', 'bg-cafe-800', 'bg-cafe-950']

/** Movimientos que van entrando. Se detiene fuera de pantalla o con menos movimiento. */
function Feed() {
  const [tick, setTick] = useState(0)
  const box = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let timer
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = setInterval(() => setTick((t) => t + 1), 2600)
    })
    io.observe(box.current)
    return () => {
      clearInterval(timer)
      io.disconnect()
    }
  }, [])

  const size = data.feed.length
  return (
    <ul ref={box} className="mt-2 h-[14.5rem] overflow-hidden">
      {Array.from({ length: VISIBLE + 1 }, (_, i) => {
        const n = tick - i
        const item = data.feed[((n % size) + size) % size]
        return (
          <li key={n} className={i === 0 && tick > 0 ? 'd6-feed-new' : undefined}>
            <div className="flex h-[3.625rem] items-center gap-3 border-b border-cafe-950/10">
              <span className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? 'bg-pergamino-400' : 'bg-cafe-200'}`} />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[0.8125rem] text-cafe-600">{item.label}</span>
                <span className="block text-[0.9375rem] font-semibold tabular-nums">{item.value}</span>
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** La semana contada en granos: cada uno vale `data.beanKg` kilos. */
function Week() {
  const [day, setDay] = useState(BEST)
  const now = data.week[day]
  const facts = [
    { label: now.name, value: format(now.kg), unit: 'kg' },
    { label: data.purchases, value: now.purchases },
    { label: data.factor, value: format(now.factor, 1) },
    { label: 'En la semana', value: format(weekTotal), unit: 'kg', wide: true },
  ]
  return (
    <div className="p-4 sm:p-6 lg:px-7">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        {/* Volumen: luz arriba a la izquierda, sombra abajo y sombra sobre el de atrás */}
        <radialGradient id="d6-bean-light" cx="0.34" cy="0.24" r="0.85">
          <stop offset="0" stopColor="rgb(var(--blanco))" stopOpacity="0.42" />
          <stop offset="0.42" stopColor="rgb(var(--blanco))" stopOpacity="0" />
          <stop offset="0.6" stopColor="rgb(var(--cafe-950))" stopOpacity="0" />
          <stop offset="1" stopColor="rgb(var(--cafe-950))" stopOpacity="0.55" />
        </radialGradient>
        <symbol id="d6-bean" viewBox="0 0 24 18" overflow="visible">
          <ellipse cx="12.8" cy="11" rx="11" ry="8" fill="rgb(var(--cafe-950) / 0.2)" />
          <ellipse cx="12" cy="9" rx="11" ry="8" fill="currentColor" />
          <ellipse cx="12" cy="9" rx="11" ry="8" fill="url(#d6-bean-light)" />
          <path d="M2 10.5C7 13 9 6.5 13 7.5s5 3 9 .2" fill="none" stroke="var(--crease)" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
      </svg>
      <dl aria-live="polite" className="grid grid-cols-[1.5fr_1fr_1fr] items-end gap-3 sm:gap-6 md:grid-cols-[1.4fr_1fr_1.2fr_1.4fr]">
        {facts.map((fact, i) => (
          <div key={i} className={fact.wide ? 'border-l border-cafe-950/10 pl-4 max-md:hidden' : undefined}>
            <dt className="text-[0.8125rem] leading-tight text-cafe-600 sm:text-[0.9375rem]">{fact.label}</dt>
            <dd className="mt-1 overflow-hidden text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.035em] tabular-nums sm:text-[2.25rem]">
              <span key={fact.wide ? 'semana' : day} className={`block ${fact.wide ? 'text-cafe-600' : 'd6-swap'}`}>
                {fact.value}
                {fact.unit ? <span className="ml-1.5 text-[0.55em] font-medium tracking-normal text-cafe-600">{fact.unit}</span> : null}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div data-beans className="mt-5 flex gap-1 sm:gap-2">
        {data.week.map((d, i) => (
          <button
            key={d.day}
            type="button"
            aria-pressed={i === day}
            aria-label={`${d.name}: ${format(d.kg)} kg`}
            onClick={() => setDay(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setDay(i)}
            className="d6-day"
          >
            <span className="d6-heap">
              {Array.from({ length: Math.round(d.kg / data.beanKg) }, (_, k) => (
                <span key={k} data-bean data-back={k % 3 === 1 || undefined} className="d6-bean">
                  <svg style={{ transform: `rotate(${((i * 53 + k * 97) % 70) - 35}deg)` }}>
                    <use href="#d6-bean" />
                  </svg>
                </span>
              ))}
            </span>
            <span className="d6-day-name">{d.day}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[0.8125rem] text-cafe-600">
        <svg aria-hidden="true" className="d6-bean-key">
          <use href="#d6-bean" />
        </svg>
        {data.beanNote}
      </p>
    </div>
  )
}

function Stock() {
  const [lit, setLit] = useState(-1)
  const light = (i) => ({ onPointerEnter: () => setLit(i), onPointerLeave: () => setLit(-1) })
  return (
    <div className="border-t border-cafe-950/10 bg-cafe-50 p-4 sm:p-6 lg:px-7 lg:py-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold">{data.stockTitle}</p>
        <p className="text-[1.25rem] font-semibold tracking-[-0.03em] tabular-nums">
          <Num value={stockTotal} /> <span className="text-[0.875rem] font-medium tracking-normal text-cafe-600">kg</span>
        </p>
      </div>
      <div aria-hidden="true" data-row className="d6-stockbar mt-3 flex h-2.5 origin-left gap-[0.1875rem] overflow-hidden rounded-full" data-lit={lit >= 0}>
        {data.stock.map((s, i) => (
          <span key={s.label} data-on={lit === i} {...light(i)} className={STOCK_COLORS[i]} style={{ flexGrow: s.kg, flexBasis: 0 }} />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-4">
        {data.stock.map((s, i) => (
          <li key={s.label} data-on={lit === i} {...light(i)} className="d6-stockkey flex items-center gap-2.5 leading-tight">
            <Grain stage={i + 1} size={34} />
            <span>
              <span className="block text-[0.8125rem] text-cafe-600">{s.label}</span>
              <span className="font-semibold tabular-nums">{format(s.kg)}</span>
              <span className="ml-1.5 text-[0.75rem] tabular-nums text-cafe-600">{Math.round((s.kg / stockTotal) * 100)} %</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** El celular que acompaña a la pantalla. Es ilustración: no se lee en voz alta. */
function Phone() {
  const { paid } = data
  return (
    <div aria-hidden="true" className="d6-phone">
      <div className="d6-phone-face">
        <Img asset={img.logo} alt="" eager className="mx-auto h-9 w-auto" />
        <div className="mt-4 rounded-[1.125rem] bg-cafe-950 p-4 text-claro">
          <p className="text-[0.8125rem] text-claro-2">{paid.label}</p>
          <p className="mt-1 text-[1.625rem] font-semibold leading-tight tracking-[-0.035em] text-pergamino-300">
            $ <Num value={paid.total} />
          </p>
          <p className="mt-3 flex items-center justify-between text-[0.8125rem]">
            <span className="text-claro-2">{paid.lot}</span>
            <span data-paid className="flex items-center gap-1.5 rounded-full bg-pergamino-300 py-1 pl-1.5 pr-2.5 font-semibold text-cafe-950">
              <Check size="0.8125rem" strokeWidth={3.2} />
              {paid.done}
            </span>
          </p>
        </div>
        <p className="mt-5 flex items-center justify-between font-semibold">
          {data.feedTitle}
          <span className="d6-pulse-dot" />
        </p>
        <Feed />
      </div>
    </div>
  )
}

/** La portada en vivo: la semana en granos, la bodega y el celular por delante. */
export default function Console() {
  return (
    <div className="cc-claro relative text-cafe-950">
      <Screen title={data.title} className="lg:mr-[9.375rem]">
        <div className="lg:pr-[9.375rem]">
          <Week />
        </div>
        <div className="bg-cafe-50 lg:pr-[9.375rem]">
          <Stock />
        </div>
      </Screen>
      <div data-hero-phone className="absolute right-0 top-[5.25rem] hidden lg:block">
        <Phone />
      </div>
    </div>
  )
}
