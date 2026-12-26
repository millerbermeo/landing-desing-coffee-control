import { lazy } from 'react'
import { vitrina } from '../../../data/content.js'
import Scene3D from '../../../shared/three/Scene3D.jsx'
import scalePoster from '../three/bascula.webp'
import { Container, Num, Screen, SectionHead, Tick, format } from './ui.jsx'

const ScaleScene = lazy(() => import('../three/ScaleScene.jsx'))
const { lot } = vitrina

function Line({ label, children, strong = false }) {
  return (
    <p className={`flex items-baseline justify-between gap-4 border-t border-cafe-950/10 py-3 ${strong ? 'font-semibold' : ''}`}>
      <span className={strong ? '' : 'text-cafe-700'}>{label}</span>
      <span className="tabular-nums">{children}</span>
    </p>
  )
}

function Big({ label, children }) {
  return (
    <div>
      <p className="text-cafe-700">{label}</p>
      <p className="mt-1 text-[2.75rem] font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-[3.5rem]">{children}</p>
    </div>
  )
}

function Ingreso() {
  const { bags, gross, tare, net } = lot.ingreso
  return (
    <>
      <div data-scale className="d6-bascula">
        <Scene3D scene={ScaleScene} count={bags} poster={scalePoster} margin="600px" className="relative h-full w-full" />
        <span className="d6-bascula-tag">{bags} tulas en báscula</span>
      </div>
      <div className="mt-4">
        <Line label="Peso bruto">
          <Num value={gross} /> kg
        </Line>
        <Line label={`Destare de ${bags} tulas`}>− {tare} kg</Line>
      </div>
      <div className="mt-auto border-t border-cafe-950/10 pt-5">
        <Big label="Peso neto">
          <Num value={net} /> <span className="text-[1.5rem] tracking-normal">kg</span>
        </Big>
      </div>
    </>
  )
}

const ARC = 'M20 110A90 90 0 0 1 200 110'
function Factor() {
  const { sample, good, value, base, min, max } = lot.factor
  const at = (n) => (n - min) / (max - min)
  const angle = Math.PI * (1 - at(base))
  const mark = (r) => [110 + Math.cos(angle) * r, 110 - Math.sin(angle) * r]
  const [[x1, y1], [x2, y2]] = [mark(76), mark(104)]
  return (
    <>
      <div className="relative mx-auto w-full max-w-[20.625rem]">
        <svg viewBox="0 0 220 120" className="w-full" fill="none" strokeWidth="16">
          <path d={ARC} stroke="rgb(var(--cafe-950) / 0.1)" strokeLinecap="round" />
          <path data-arc d={ARC} pathLength="100" stroke="rgb(var(--pergamino-400))" strokeLinecap="round" strokeDasharray={`${at(value) * 100} 200`} />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgb(var(--cafe-950))" strokeWidth="2.5" />
        </svg>
        <p className="absolute inset-x-0 bottom-0 text-center text-[3.25rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
          <Num value={value} decimals={1} />
        </p>
      </div>
      <div className="mt-auto pt-6">
        <Line label="Muestra">{sample}</Line>
        <Line label="Almendra sana">{good}</Line>
        <Line label="Factor base">{base}</Line>
        <p className="mt-2 flex items-center gap-2.5 rounded-[0.75rem] bg-pergamino-200 px-4 py-3 font-semibold">
          <Tick className="bg-cafe-950 text-pergamino-200" />
          Rinde mejor que la base: sube el precio
        </p>
      </div>
    </>
  )
}

function Taza() {
  const { score, notes } = lot.taza
  return (
    <>
      <Big label="Puntaje">
        <Num value={score} decimals={1} />
      </Big>
      <ul className="mt-auto grid auto-cols-fr grid-flow-col grid-rows-5 gap-x-5 gap-y-4 pt-8 sm:gap-x-9">
        {notes.map((n) => (
          <li key={n.label} className="min-w-0">
            <p className="flex justify-between gap-2 text-[0.8125rem] sm:text-[1rem]">
              <span className="text-cafe-700">{n.label}</span>
              <span className="font-semibold tabular-nums">{n.value.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</span>
            </p>
            <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-cafe-950/10">
              <span data-row className="block h-full origin-left rounded-full bg-cereza-600" style={{ width: `${n.value * 10}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

function Liquidacion() {
  const { net, price, bonus, final, total } = lot.liquidacion
  return (
    <>
      <div>
        <Line label="Peso neto">{net}</Line>
        <Line label="Precio base por kilo">{price}</Line>
        <Line label="Sobreprecio por factor">{bonus}</Line>
        <Line label="Precio final por kilo" strong>
          {final}
        </Line>
      </div>
      <div className="mt-auto rounded-[1.125rem] bg-cafe-950 p-6 text-claro">
        <p className="text-claro-2">Total a pagar</p>
        <p className="mt-2 whitespace-nowrap text-[clamp(1.75rem,4.5vw,3rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-pergamino-400">
          $ <Num value={total} />
        </p>
      </div>
    </>
  )
}

// A cada paso se le suma un dato al mismo ingreso.
const RECORD = [
  { key: 'ingreso', label: 'Peso neto', value: `${format(lot.ingreso.net)} kg` },
  { key: 'factor', label: 'Factor', value: format(lot.factor.value, 1) },
  { key: 'taza', label: 'Taza', value: format(lot.taza.score, 1) },
  { key: 'liquidacion', label: 'Pago', value: `$ ${format(lot.liquidacion.total)}` },
]
const STATUS = ['Pesado', 'Analizado', 'Catado', 'Liquidado']

/** La ficha del lote: lo que ya se sabe de él al llegar a cada paso. */
function Record({ step }) {
  return (
    <ul className="d6-record">
      {RECORD.map((item, i) => (
        <li key={item.key} data-state={i < step ? 'done' : i === step ? 'now' : 'next'}>
          <span>{item.label}</span>
          <strong>{i <= step ? item.value : '—'}</strong>
        </li>
      ))}
    </ul>
  )
}

const SCREENS = { ingreso: Ingreso, factor: Factor, taza: Taza, liquidacion: Liquidacion }

/** Un lote recorre el sistema. En escritorio la escena queda fija y el scroll
    pasa las pantallas (motion.js); en lo demás, cada paso trae la suya. */
export default function Lot() {
  return (
    <section id="recorrido" className="d6-lot bg-cafe-50">
      <div className="d6-lot-stage">
        <Container className="py-20 lg:py-24">
          <div className="d6-lot-body relative">
            <SectionHead className="d6-lot-head" kicker="El recorrido" title={lot.title} lead={lot.intro} />
            <ol className="d6-lot-steps mt-10 space-y-14">
              {lot.steps.map((step, i) => {
                const Body = SCREENS[step.key]
                // La primera pantalla es el ingreso mismo: no repite la palabra. En el
                // celular el paso se lee justo encima, así que basta con el número.
                const title = (
                  <>
                    {lot.name}
                    {i ? <span className="max-lg:hidden">: {step.title}</span> : null}
                  </>
                )
                return (
                  <li key={step.key} data-lot-step data-active={i === 0} className="d6-lot-step">
                    <div className="d6-lot-text">
                      <span aria-hidden="true" className="d6-lot-rail">
                        <span data-lot-fill />
                      </span>
                      <h3 className="flex items-center gap-3 text-[1.375rem] font-semibold leading-tight tracking-[-0.02em]">
                        <span aria-hidden="true" className="d6-lot-num">
                          {i + 1}
                        </span>
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-[26rem] pl-[2.625rem] text-cafe-700">{step.body}</p>
                      {/* Solo con la escena fija (styles.css): lleva el scroll a este paso */}
                      <button type="button" data-lot-go={i} className="d6-lot-go" aria-label={`Ver el paso ${i + 1}: ${step.title}`} />
                    </div>
                    <Screen title={title} status={STATUS[i]} aria-hidden="true" className="d6-lot-screen flex flex-col">
                      <div className="d6-lot-view flex min-h-[23.75rem] flex-1 flex-col p-5 sm:p-7">
                        <Body />
                      </div>
                      <Record step={i} />
                    </Screen>
                  </li>
                )
              })}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  )
}
