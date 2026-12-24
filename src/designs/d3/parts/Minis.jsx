import { CoffeeBeanIcon } from '../../../shared/icons.jsx'

// Mini ilustraciones de las piezas. Son decorativas y solo usan formas y los
// colores de la paleta; el movimiento de cada una está en motion.js (data-mini).

/** Inventarios: bultos que se apilan. */
export function Stack() {
  return (
    <div data-mini="stack" className="flex flex-col-reverse items-center gap-1.5">
      {['w-32', 'w-28', 'w-32', 'w-24'].map((w, i) => (
        <span key={i} data-part className={`flex h-9 ${w} items-center justify-center gap-1.5 rounded-[14px] bg-fique-300`}>
          <i className="h-full w-1 bg-cereza-500/80" />
          <i className="h-full w-1 bg-hoja-800/80" />
          <i className="h-full w-1 bg-cereza-500/80" />
        </span>
      ))}
    </div>
  )
}

/** Trazabilidad: un grano recorre la ruta de punto a punto. */
export function Route() {
  return (
    <svg data-mini="route" viewBox="0 0 280 120" className="h-auto w-full overflow-visible" fill="none">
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
  )
}

/** Liquidación: una aguja que busca el factor. */
export function Gauge() {
  return (
    <svg data-mini="gauge" viewBox="0 0 200 112" className="h-auto w-full overflow-visible" fill="none">
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI - (i / 12) * Math.PI
        const tones = ['cereza-500', 'pergamino-400', 'hoja-600']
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

/** Cafeteros: sellos que se estampan. */
export function Seals() {
  return (
    <div data-mini="seals" className="flex gap-2.5">
      {['bg-hoja-700 text-superficie-clara', 'bg-pergamino-300 text-cafe-950', 'bg-cereza-600 text-superficie-clara'].map((c) => (
        <span key={c} data-part className={`grid h-14 w-14 place-items-center rounded-full ${c}`}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path d="M5 12.6l4.6 4.4L19 7.4" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ))}
    </div>
  )
}

const ROASTS = ['text-cereza-500', 'text-hoja-600', 'text-fique-300', 'text-cafe-400', 'text-cafe-950']

/** Transformación: el mismo grano pasa por cada etapa. */
export function Roast({ size = 92 }) {
  return (
    <div data-mini="roast" className="relative shrink-0" style={{ width: size, height: size }}>
      {ROASTS.map((tone, i) => (
        <CoffeeBeanIcon key={tone} data-stage size={size} className={`absolute inset-0 ${tone}`} style={{ opacity: i ? 0 : 1 }} />
      ))}
    </div>
  )
}

/** Barras que crecen. */
export function Bars({ className = 'bg-cafe-700' }) {
  return (
    <div data-mini="bars" className="flex h-20 items-end gap-2">
      {[38, 62, 48, 80, 66, 100].map((h, i) => (
        <span key={i} data-part className={`w-4 origin-bottom rounded-[6px] ${className}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}
