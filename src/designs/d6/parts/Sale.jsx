import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Check, Clock, Equal } from 'lucide-react'
import { vitrina } from '../../../data/content.js'
import { gsap } from '../../../motion/engine.js'
import { Beans, Sack, SackGap, Truck } from './drawings.jsx'
import { Container, format } from './ui.jsx'

const { blend, load, log, ...copy } = vitrina.sale

const kilos = (n) => `${format(n)} kg`
const sum = (list, of) => list.reduce((total, item) => total + of(item), 0)
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** La primera vez que el dibujo entra en pantalla se mueve solo, para enseñar cómo
    se usa. `scene` va en el dibujo; `frame` cuenta de 0 a `total` y termina en null,
    que es "manda la persona"; `stop` lo corta si alguien lo toca antes. */
function useDemo({ total, every, wait }) {
  const scene = useRef(null)
  const timer = useRef(0)
  const [frame, setFrame] = useState(() => (calm() ? null : 0))
  const stop = useCallback(() => {
    clearTimeout(timer.current)
    setFrame(null)
  }, [])

  useEffect(() => {
    if (calm()) return undefined
    const next = (n) => {
      if (n > total) return stop()
      setFrame(n)
      timer.current = setTimeout(next, every, n + 1)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        timer.current = setTimeout(next, wait, 1)
      },
      { rootMargin: '0px 0px -25%' }, // la misma altura a la que llega el camión, en motion.js
    )
    io.observe(scene.current)
    return () => {
      io.disconnect()
      clearTimeout(timer.current)
    }
  }, [total, every, wait, stop])

  return { scene, frame, stop }
}

/** Cifra que pasa de un valor al siguiente contando. */
function Live({ value, decimals = 0 }) {
  const el = useRef(null)
  const shown = useRef(value)
  useLayoutEffect(() => {
    const paint = (n) => {
      shown.current = n
      el.current.textContent = format(n, decimals)
    }
    if (shown.current === value || calm()) return paint(value)
    const n = { v: shown.current }
    const tween = gsap.to(n, { v: value, duration: 0.45, onUpdate: () => paint(n.v) })
    return () => tween.kill()
  }, [value, decimals])
  return <span ref={el} />
}

function Piece({ title, aside, body, className = '', children }) {
  return (
    <article data-reveal className={`d6-piece ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">{title}</h3>
        {aside}
      </div>
      <p className="d6-piece-body mt-2 max-w-[25rem]">{body}</p>
      {children}
    </article>
  )
}

// ── La mezcla ────────────────────────────────────────────────────────────────

const at = (factor) => ((factor - blend.from) / (blend.to - blend.from)) * 100
const BIGGEST = Math.max(...blend.lots.map((lot) => lot.kg))
const TICKS = Array.from({ length: blend.to - blend.from - 1 }, (_, i) => blend.from + 1 + i)

/** Una balanza: cada costal se para en su factor y pesa lo que pesan sus kilos. El
    punto donde el brazo se equilibra es, justamente, el promedio ponderado. */
function Blend({ scene, mix, onToggle, playing }) {
  const arm = useRef(null)
  const kg = sum(mix, (lot) => lot.kg)
  const factor = sum(mix, (lot) => lot.kg * lot.factor) / kg
  const price = sum(mix, (lot) => lot.kg * lot.price) / kg

  // El brazo cabecea hacia el lado que gana peso y se vuelve a nivelar
  const last = useRef(factor)
  useEffect(() => {
    const change = factor - last.current
    last.current = factor
    if (!change || calm()) return
    const tilt = Math.max(-3, Math.min(3, change * 6))
    arm.current.animate(
      [0, tilt, tilt * -0.45, tilt * 0.18, 0].map((deg) => ({ transform: `rotate(${deg}deg)` })),
      { duration: 1200, delay: 240, easing: 'ease-in-out' },
    )
  }, [factor])

  return (
    <Piece title={blend.title} body={blend.body} aside={<p className="d6-piece-body text-[0.875rem]">{vitrina.example}</p>} className="d6-blend cc-oscuro">
      <div ref={scene} aria-hidden="true" className="d6-scale">
        <div ref={arm} className="d6-scale-arm" style={{ transformOrigin: `${at(factor)}% 100%` }}>
          {blend.lots.map((lot) => (
            <div key={lot.id} className="d6-scale-lot" style={{ left: `${at(lot.factor)}%`, '--k': Math.sqrt(lot.kg / BIGGEST) }}>
              <div data-on={mix.includes(lot)} data-own={lot.own} className="d6-scale-drop">
                <span className="d6-scale-factor">{format(lot.factor, 1)}</span>
                <Sack>{lot.id}</Sack>
              </div>
            </div>
          ))}
          <div className="d6-scale-ruler">
            {TICKS.map((n) => (
              <span key={n} style={{ left: `${at(n)}%` }}>
                {n}
              </span>
            ))}
          </div>
        </div>
        <div className="d6-scale-pivot" style={{ transform: `translateX(${at(factor)}%)` }}>
          <svg viewBox="0 0 60 44" width="52">
            <path d="M25.5 4.5a5.5 5.5 0 0 1 9 0l21 31c2.5 3.7 0 8.5-4.5 8.5H9c-4.5 0-7-4.8-4.5-8.5Z" fill="currentColor" />
          </svg>
          <p>
            <span className="block text-[3.25rem] font-semibold leading-none tracking-[-0.045em] text-pergamino-400">
              <Live value={factor} decimals={1} />
            </span>
            <span className="mt-1 block whitespace-nowrap text-claro-2">{blend.factor}</span>
          </p>
        </div>
        <dl className="d6-blend-sums">
          <div>
            <dt>{blend.total}</dt>
            <dd>
              <Live value={kg} /> <small>kg</small>
            </dd>
          </div>
          <div>
            <dt>{blend.price}</dt>
            <dd>
              $ <Live value={price} /> <small>{blend.perKg}</small>
            </dd>
          </div>
        </dl>
      </div>
      <p aria-live={playing ? 'off' : 'polite'} className="sr-only">
        {`${blend.factor} ${format(factor, 1)}. ${blend.price} $ ${format(price)} ${blend.perKg}. ${blend.total} ${kilos(kg)}.`}
      </p>

      <ul className="d6-lots">
        {blend.lots.map((lot) => {
          const on = mix.includes(lot)
          const Tag = lot.own ? 'div' : 'button'
          return (
            <li key={lot.id} data-own={lot.own}>
              <Tag {...(lot.own ? {} : { type: 'button', 'aria-pressed': on, onClick: () => onToggle(lot) })} data-on={on} className="d6-lot-chip">
                <span aria-hidden="true" className="d6-lot-check">
                  <Check size={13} strokeWidth={3.4} />
                </span>
                <span className="font-semibold">
                  <span className="sr-only">Lote </span>
                  {lot.id}
                </span>
                <span className="sr-only">, factor {format(lot.factor, 1)}, </span>
                <span className="d6-lot-data">
                  <span>
                    {kilos(lot.kg)}
                    <span className="sr-only">, </span>
                  </span>
                  <span>
                    $ {format(lot.price)}
                    <span className="sr-only"> {blend.perKg}</span>
                  </span>
                </span>
              </Tag>
            </li>
          )
        })}
      </ul>
    </Piece>
  )
}

// ── El despacho ──────────────────────────────────────────────────────────────

function Load({ scene, order, loaded, onLoad }) {
  const left = order - loaded
  const State = left ? Clock : Check
  return (
    <Piece
      title={load.title}
      body={load.body}
      aside={
        <p data-full={!left} className="d6-load-state">
          <State aria-hidden="true" size={15} strokeWidth={2.6} />
          {left ? load.pending : load.complete}
        </p>
      }
      className="d6-load"
    >
      <div ref={scene} className="d6-load-road">
        <Truck order={order / load.bagKg} loaded={loaded / load.bagKg} />
      </div>
      <div className="d6-load-panel">
        <div aria-hidden="true" className="flex justify-between gap-4">
          <p>
            <span className="block text-cafe-900">{load.done}</span>
            <span className="d6-load-kg">
              <Live value={loaded} /> <small>kg</small>
            </span>
          </p>
          <p className="text-right">
            <span className="block text-cafe-900">{load.left}</span>
            <span className="d6-load-kg">
              <Live value={left} /> <small>kg</small>
            </span>
          </p>
        </div>
        <input
          type="range"
          min={0}
          max={order}
          step={load.bagKg}
          value={loaded}
          onChange={(e) => onLoad(Number(e.target.value))}
          aria-label={load.slider}
          aria-valuetext={`${load.done} ${kilos(loaded)}. ${load.left} ${kilos(left)}.`}
          className="d6-range"
          style={{ '--p': loaded / order }}
        />
        <p className="flex flex-wrap justify-between gap-x-2 whitespace-nowrap text-[0.875rem] text-cafe-900">
          <span>{load.bagNote}</span>
          <span>
            {load.order}: {kilos(order)}
          </span>
        </p>
      </div>
    </Piece>
  )
}

// ── La historia del lote ─────────────────────────────────────────────────────

const effect = ({ before, after }) => (after > before ? `+ ${kilos(after - before)}` : after < before ? `− ${kilos(before - after)}` : log.same)

function Log() {
  const { records } = log
  const [step, setStep] = useState(records.length - 1)
  const { scene, frame, stop } = useDemo({ total: records.length - 1, every: 640, wait: 500 })
  const now = frame ?? step
  const { before, after } = records[now]
  const Sign = after > before ? ArrowUp : after < before ? ArrowDown : Equal

  return (
    <Piece title={log.title} body={log.body} className="d6-log">
      <div aria-hidden="true" className="d6-log-stock">
        <p className="text-cafe-700">{log.stock}</p>
        <div className="flex items-end gap-3">
          <p className="d6-log-kg text-cafe-600">
            <span>{log.before}</span>
            <Live value={before} />
          </p>
          <Sign size={26} strokeWidth={2.4} className="d6-log-sign" data-sign={Math.sign(after - before)} />
          <p className="d6-log-kg">
            <span>{log.after}</span>
            <Live value={after} /> <small>kg</small>
          </p>
        </div>
      </div>
      <div ref={scene} className="d6-log-track" style={{ '--n': records.length, '--i': now }}>
        <div aria-hidden="true" className="d6-log-stage" data-end={{ 0: 'in', [records.length - 1]: 'out' }[now]}>
          <div className="d6-log-gaps">
            <SackGap />
            <SackGap />
          </div>
          <div className="d6-log-band d6-log-ghost">
            <Beans id="d6-granos-tenues" />
          </div>
          <div className="d6-log-band">
            <Beans id="d6-granos" />
          </div>
          <div className="d6-log-walker">
            <Sack key={now} />
          </div>
        </div>
        <ol className="d6-log-steps">
          {records.map((record, i) => (
            <li key={record.name}>
              <button
                type="button"
                aria-current={i === now ? 'step' : undefined}
                onClick={() => {
                  stop()
                  setStep(i)
                }}
                className="d6-log-step"
              >
                <span className="font-semibold leading-snug xl:text-[1.0625rem]">{record.name}</span>{' '}
                <span className="d6-log-effect" data-sign={Math.sign(record.after - record.before)}>
                  {effect(record)}
                </span>{' '}
                <span className="d6-log-when">{record.when}</span> <span className="d6-log-when">{record.by}</span>
                <span className="sr-only">
                  {log.stock}: {log.before.toLowerCase()} {kilos(record.before)}, {log.after.toLowerCase()} {kilos(record.after)}.
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Piece>
  )
}

// ── La sección ───────────────────────────────────────────────────────────────

const OWN = blend.lots.filter((lot) => lot.own)
const FIRST = blend.lots.filter((lot) => lot.on && !lot.own)

/** Lo que pasa después del pago. Las tres piezas son una sola cuenta: los kilos de
    la mezcla son el pedido que se despacha. */
export default function Sale() {
  const [chosen, setChosen] = useState([...OWN, ...FIRST])
  const [loaded, setLoaded] = useState(load.start)
  const drop = useDemo({ total: FIRST.length, every: 620, wait: 350 })
  const bags = useDemo({ total: load.start / load.bagKg, every: 75, wait: 1100 })

  const mix = drop.frame === null ? chosen : [...OWN, ...FIRST.slice(0, drop.frame)]
  const order = sum(mix, (lot) => lot.kg)

  return (
    <section id="despacho" className="overflow-x-clip pt-20 lg:pt-32">
      <Container>
        <div className="grid items-end gap-x-14 gap-y-4 lg:grid-cols-[1.35fr_1fr]">
          <h2 data-rise className="d6-title text-[2.25rem] sm:text-[3.25rem]">
            {copy.title}
          </h2>
          <p data-reveal className="text-cafe-700 [text-wrap:pretty] lg:text-[1.0625rem]">
            {copy.intro}
          </p>
        </div>
        <div className="mt-10 grid gap-3 lg:mt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-4">
          <Blend
            scene={drop.scene}
            playing={drop.frame !== null}
            mix={mix}
            onToggle={(lot) => {
              drop.stop()
              setChosen(mix.includes(lot) ? mix.filter((other) => other !== lot) : [...mix, lot])
            }}
          />
          <Load
            scene={bags.scene}
            order={order}
            loaded={Math.min(order, bags.frame === null ? loaded : bags.frame * load.bagKg)}
            onLoad={(kg) => {
              bags.stop()
              setLoaded(kg)
            }}
          />
          <div className="lg:col-span-2">
            <Log />
          </div>
        </div>
      </Container>
    </section>
  )
}
