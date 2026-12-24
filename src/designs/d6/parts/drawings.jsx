// Dibujos de "Del pago al despacho". Son planos, como los granos de la portada, y
// toman los colores de src/colors.css. Ninguno se lee en voz alta: los datos están
// en el texto que los acompaña.

const ink = (alpha = 1) => `rgb(var(--cafe-950) / ${alpha})`
const color = (name, alpha = 1) => `rgb(var(--${name}) / ${alpha})`

const NECK = 'M36 29C25 21 21 8 30 4c5-2 8 3 12 2 4-2 5-5 9-5s5 4 8 5c4 1 7-4 11-1 8 5 4 17-6 24Z'
const BELLY = 'M25 34C11 48 5 73 8 97c1 12 8 17 20 17h44c12 0 19-5 20-17 3-24-3-49-17-63-7-7-43-7-50 0Z'

/** Costal de pie. Toma el color del texto; `children` es el rótulo. */
export function Sack({ children }) {
  return (
    <span className="d6-sack">
      <svg viewBox="0 0 100 116" aria-hidden="true">
        <path d={NECK} fill="currentColor" />
        <path d={NECK} fill={ink(0.16)} />
        <path d={BELLY} fill="currentColor" />
        <path d="M75 34c14 14 20 39 17 63-1 12-8 17-20 17H58c17-4 25-13 26-30 1-19-4-37-17-52 3 0 6 1 8 2Z" fill={ink(0.13)} />
        <path d="M41 34c-1 6-4 11-8 15M58 34c1 7 4 12 8 16" fill="none" stroke={ink(0.28)} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="31" y="24" width="38" height="9" rx="4.5" fill={color('cereza-600')} />
      </svg>
      {children ? <span className="d6-sack-name">{children}</span> : null}
    </span>
  )
}

/** El puesto de un costal que ya salió o que no ha llegado. */
export function SackGap() {
  return (
    <span className="d6-sack">
      <svg viewBox="0 0 100 116" aria-hidden="true">
        <g fill={ink(0.06)} stroke={ink(0.5)} strokeWidth="1.6" strokeDasharray="5 4.5">
          <path d={NECK} />
          <path d={BELLY} />
        </g>
      </svg>
    </span>
  )
}

/** Los granos del lote, a tamaño fijo: se ve más café, no granos más grandes. Las
    hileras van trabadas, así que en las impares el primer grano y el último son el
    mismo, partido por el borde del mosaico. `id` distingue los mosaicos de la página. */
const TILE = { cols: 7, rows: 4, w: 25, h: 18 }
export function Beans({ id }) {
  const { cols, rows, w, h } = TILE
  const grains = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols + (row % 2) }, (_, i) => ({
      x: (i + (row % 2 ? 0 : 0.5)) * w,
      y: (row + 0.5) * h,
      turn: (((row * 5 + (i % cols) * 3) * 41) % 110) - 55,
    })),
  ).flat()
  return (
    <svg aria-hidden="true" className="h-full w-full">
      <defs>
        <pattern id={id} width={cols * w} height={rows * h} patternUnits="userSpaceOnUse">
          {grains.map(({ x, y, turn }) => (
            <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
              <ellipse rx="10.4" ry="7.4" fill={color('pergamino-500')} />
              <path d="M-9.4 1.3C-4.7 3.6-2.8-2.3.9-1.3s4.7 2.8 8.5.2" fill="none" stroke={color('cafe-800')} strokeWidth="1.7" strokeLinecap="round" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

const COLS = 6
const BAG = { w: 44, h: 22.5, x: 31, floor: 148 }
const PILLOW = 'M6 2C14 0 30 0 38 2c3-1 6-2 6 1 0 3-1.5 4-1.5 8.5S44 17 44 20c0 3-3 2-6 1-8 2-24 2-32 0-3 1-6 2-6-1 0-3 1.5-4 1.5-8.5S0 6 0 3c0-3 3-2 6-1Z'

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 188)`}>
      <circle r="27" fill={ink()} />
      <g data-wheel>
        <g className="d6-wheel">
          <circle r="15" fill={color('fique-200')} />
          {Array.from({ length: 5 }, (_, i) => (
            <circle key={i} r="2.6" cx={Math.cos((i * 2 * Math.PI) / 5) * 9.6} cy={Math.sin((i * 2 * Math.PI) / 5) * 9.6} fill={ink()} />
          ))}
          <circle r="4" fill={ink()} />
        </g>
      </g>
    </g>
  )
}

/** Camión de estacas por la cordillera. `order` y `loaded` son costales: los que
    faltan por cargar quedan en silueta. */
export function Truck({ order, loaded }) {
  return (
    <svg viewBox="0 0 480 230" aria-hidden="true" className="d6-truck" data-full={loaded === order}>
      <circle cx="392" cy="20" r="46" fill={color('pergamino-100')} />
      <path d="M-300 230V120c40-20 74-58 112-58 40 0 58 44 96 40 44-4 66-74 118-74 50 0 70 58 112 62 46 4 70-46 116-46 48 0 70 52 112 56 40 4 66-34 114-34 46 0 62 50 106 52 46 2 74-62 124-62 40 0 60 30 90 34v140Z" fill={color('pergamino-500', 0.45)} />
      <path d="M-300 230v-52c52-6 88-44 150-40 60 4 84 34 142 30 66-4 98-46 166-42 62 4 92 40 152 38 64-2 96-34 160-30 50 3 80 26 110 26v70Z" fill={color('pergamino-500', 0.75)} />
      <path d="M-300 215H780" stroke={ink()} strokeWidth="3" />

      <g data-truck>
        <g className="d6-truck-body">
          <path className="d6-truck-light" d="M452 119 620 78v112L452 133Z" fill={color('pergamino-50', 0.75)} />

          {/* Carga */}
          {Array.from({ length: order }, (_, i) => {
            const row = Math.floor(i / COLS)
            const x = BAG.x + (i % COLS) * 46 + (row % 2 ? 1.5 : -1.5)
            return (
              <g key={i} transform={`translate(${x} ${BAG.floor - (row + 1) * BAG.h})`}>
                <path className="d6-bag-gap" d={PILLOW} fill={ink(0.07)} stroke={ink(0.55)} strokeWidth="1.3" strokeDasharray="4 3.5" />
                <g className="d6-bag" data-on={i < loaded}>
                  <path d={PILLOW} fill={color('fique-100')} />
                  <path d="M6 21c8 2 24 2 32 0 3 1 6 2 6-1 0-2-.7-3.3-1.1-5.2C34 17.5 14 18 1.2 15.4.8 17 0 18 0 20c0 3 3 2 6 1Z" fill={ink(0.12)} />
                  <path d="M12.5 1.2c1 6.5 1 14 0 20.7" fill="none" stroke={color('cereza-600')} strokeWidth="2" />
                  <path d="M16.5 1c1 6.5 1 14.2 0 21" fill="none" stroke={color('hoja-700')} strokeWidth="2" />
                </g>
              </g>
            )
          })}

          {/* Estacas y plataforma */}
          {[22, 119, 216, 313].map((x) => (
            <rect key={x} x={x} y="66" width="6" height="86" rx="2" fill={color('cafe-800')} />
          ))}
          <rect x="20" y="98" width="301" height="5" rx="2" fill={color('cafe-800')} />
          <rect x="20" y="148" width="301" height="13" rx="3" fill={color('cafe-800')} />
          <rect x="28" y="160" width="424" height="11" rx="3" fill={ink()} />

          {/* Cabina */}
          <path d="M328 160V76c0-9 5-14 14-14h35c9 0 14 4 17 12l10 30 33 5c10 2 15 7 15 17v34Z" fill={color('cereza-600')} />
          <path d="M328 138h124v22H328Z" fill={color('cereza-700')} />
          <path d="M340 80c0-3 2-5 5-5h29c4 0 6 2 7 5l8 24h-49Z" fill={color('pergamino-100')} />
          <path d="m352 75-10 29h9l10-29Z" fill={color('superficie-clara')} />
          <path d="M338 111h55v44" fill="none" stroke={color('cereza-800')} strokeWidth="2" />
          <rect x="344" y="117" width="15" height="4.5" rx="2.2" fill={color('pergamino-200')} />
          <rect x="374" y="56" width="29" height="7" rx="3.5" fill={color('cereza-800')} />
          <rect x="402" y="78" width="7" height="19" rx="3.5" fill={ink()} />
          <circle cx="445" cy="126" r="7.5" fill={color('pergamino-50')} stroke={ink()} strokeWidth="2.5" />
          <rect x="434" y="150" width="30" height="12" rx="6" fill={ink()} />
          <path d="M349 171a35 35 0 0 1 70 0Z" fill={ink()} />

          <Wheel x={86} />
          <Wheel x={146} />
          <Wheel x={384} />
        </g>
      </g>
    </svg>
  )
}
