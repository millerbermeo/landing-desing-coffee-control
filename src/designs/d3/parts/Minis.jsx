import { CoffeeBeanIcon } from '../../../shared/icons.jsx'

// Mini ilustraciones de las piezas. Son decorativas y solo usan formas y los
// colores de la paleta; el movimiento de cada una está en motion.js (data-mini).

/** Inventarios: bultos que se apilan. */
export function Stack() {
  return (
    <div data-mini="stack" aria-hidden="true" className="d3-stack flex flex-col-reverse items-center gap-1.5">
      {['w-32', 'w-28', 'w-32', 'w-24'].map((w, i) => (
        <span key={i} data-part className="block">
          <span className={`d3-sack flex h-9 ${w} items-center justify-center gap-1.5`}>
            <i className="h-full w-1 bg-cereza-500/80" />
            <i className="h-full w-1 bg-hoja-800/80" />
            <i className="h-full w-1 bg-cereza-500/80" />
          </span>
        </span>
      ))}
    </div>
  )
}

/** Trazabilidad: un grano recorre la ruta de punto a punto. */
export function Route() {
  return (
    <div data-mini="route" aria-hidden="true">
      <svg viewBox="0 0 280 120" className="h-auto w-full overflow-visible" fill="none">
        <path data-path d="M14 96C60 96 62 24 108 24s48 72 94 72 46-60 64-72" stroke="rgb(var(--pergamino-200))" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
        {[
          [14, 96],
          [108, 24],
          [202, 96],
          [266, 24],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="11" fill="rgb(var(--cafe-900))" stroke="rgb(var(--pergamino-200))" strokeWidth="3" />
            <circle data-stop r="5" fill="rgb(var(--pergamino-200))" />
          </g>
        ))}
        <g data-runner transform="translate(14 96)">
          <circle r="14" fill="rgb(var(--cereza-500))" />
          <path d="M-1 -8c-4 5 4 6 0 10s1 5 1 6" stroke="rgb(var(--pergamino-100))" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      <ul className="mt-5 grid grid-cols-4 gap-1.5">
        {['Compra', 'Calidad', 'Proceso', 'Venta'].map((s) => (
          <li key={s} data-label data-on="true" className="d3-step">
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Liquidación: una aguja que busca el factor. */
export function Gauge() {
  return (
    <svg data-mini="gauge" aria-hidden="true" viewBox="0 0 200 112" className="h-auto w-full overflow-visible" fill="none">
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI - (i / 12) * Math.PI
        const tones = ['cereza-500', 'pergamino-500', 'hoja-600']
        return (
          <line
            key={i}
            data-tick
            x1={100 + Math.cos(a) * 74}
            y1={102 - Math.sin(a) * 74}
            x2={100 + Math.cos(a) * 92}
            y2={102 - Math.sin(a) * 92}
            stroke={`rgb(var(--${tones[Math.min(2, Math.floor(i / 4.4))]}))`}
            strokeWidth="9"
            strokeLinecap="round"
          />
        )
      })}
      <g data-needle transform="rotate(38 100 102)">
        <path d="M100 102L96 40a4 4 0 0 1 8 0z" fill="rgb(var(--cafe-950))" />
      </g>
      <circle cx="100" cy="102" r="10" fill="rgb(var(--cafe-950))" />
    </svg>
  )
}

/** Caficultores: sellos que se estampan. */
export function Seals() {
  return (
    <div data-mini="seals" aria-hidden="true" className="d3-seals flex justify-center">
      {['bg-hoja-700 text-superficie-clara', 'bg-pergamino-300 text-cafe-950', 'bg-cereza-600 text-superficie-clara'].map((c, i) => (
        <span key={c} data-part className="block">
          <span className={`d3-seal ${c}`} style={{ '--k': i - 1 }}>
            <svg viewBox="0 0 24 24" width="1.75rem" height="1.75rem" fill="none">
              <path d="M5 12.6l4.6 4.4L19 7.4" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  )
}

const STAGES = [
  { label: 'Verde', tone: 'text-hoja-700' },
  { label: 'Seco', tone: 'text-fique-500' },
  { label: 'Excelso', tone: 'text-cafe-600' },
]

/** Silo y trilla: el mismo grano pasa de verde a seco y a excelso. */
export function Roast({ size = 80 }) {
  return (
    <div data-mini="roast" aria-hidden="true" className="flex shrink-0 flex-col items-center gap-3">
      <div data-spin className="relative" style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}>
        {STAGES.map((s, i) => (
          <CoffeeBeanIcon key={s.label} data-stage size="100%" className={`absolute inset-0 ${s.tone}`} style={{ opacity: i ? 0 : 1 }} />
        ))}
      </div>
      <ul className="flex gap-1">
        {STAGES.map((s, i) => (
          <li key={s.label} data-label data-on={i === 0} className="d3-step d3-step-light">
            {s.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Barras que crecen. */
export function Bars({ className = 'bg-cafe-700' }) {
  return (
    <div data-mini="bars" aria-hidden="true" className="flex h-24 items-end gap-2">
      {[38, 62, 48, 80, 66, 100].map((h, i) => (
        <span key={i} data-part className="flex h-full w-4 items-end">
          <span data-bar className={`w-full origin-bottom rounded-[0.375rem] ${i === 5 ? 'bg-pergamino-400' : className}`} style={{ height: `${h}%` }} />
        </span>
      ))}
    </div>
  )
}
