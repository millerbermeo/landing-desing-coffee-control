import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { bg, img } from '../../../data/assets.js'

// Piezas pequeñas que comparten las dos vistas del diseño "Ruta".

export const EXT = { target: '_blank', rel: 'noopener noreferrer' }

/** Caja de contenido centrada. Su interior es el origen de los marcadores de la ruta. */
export function Wrap({ className = '', children, ...rest }) {
  return (
    <div className={`d5-wrap ${className}`} {...rest}>
      <div className="d5-in">{children}</div>
    </div>
  )
}

/**
 * Marcador de parada sobre la línea de la ruta (solo escritorio).
 * `cap` lo centra con la primera línea del titular que lo contiene.
 */
export function Pin({ cap = false, className = '' }) {
  return <span aria-hidden="true" data-route-pin className={`d5-pin ${cap ? 'd5-pin--cap' : ''} ${className}`} />
}

/** Tramo corto de la línea sobre un título (solo móvil y tableta). */
export function MobileStop() {
  return <span aria-hidden="true" className="d5-mstop" />
}

const BTN_BASE =
  'd5-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[1.0625rem] font-semibold leading-none'

const BTN_KIND = {
  primary: 'bg-cereza-600 text-white hover:bg-cereza-700',
  whatsapp: 'bg-hoja-500 text-cafe-950 hover:bg-hoja-400',
  dark: 'bg-cafe-950 text-white hover:bg-cafe-800',
  line: 'bg-white text-cafe-950 ring-1 ring-inset ring-cafe-950/25 hover:bg-cafe-50',
}

export const btn = (kind = 'primary', extra = '') => `${BTN_BASE} ${BTN_KIND[kind]} ${extra}`

/** Botón de WhatsApp: siempre verde y con el ícono, abre en otra pestaña. */
export function WhatsAppButton({ href, children, className = '', ...rest }) {
  return (
    <a href={href} {...EXT} className={btn('whatsapp', className)} {...rest}>
      <WhatsAppIcon aria-hidden="true" className="shrink-0 text-[1.35em]" />
      <span>{children}</span>
    </a>
  )
}

/** Correo que, si no cabe en una línea, se parte después de la arroba. */
export function EmailText({ value }) {
  const at = value.indexOf('@')
  if (at === -1) return value
  return (
    <span className="[overflow-wrap:anywhere]">
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </span>
  )
}

/** Título de dos líneas: la primera liviana y ancha, la segunda pesada y angosta. */
export function Title({ top, bottom, as: Tag = 'h2', className = '', children }) {
  return (
    <Tag
      className={`d5-display relative text-[clamp(2.5rem,11vw,3.75rem)] lg:text-[clamp(3.25rem,5.2vw,5rem)] ${className}`}
    >
      {children}
      {top && <span className="d5-thin block">{top} </span>}
      <span className="block">{bottom}</span>
    </Tag>
  )
}

/**
 * El mapa de Colombia hecho con café. Es un recorte de `img.colombiaMap`
 * (fondo blanco): úsalo solo sobre blanco.
 */
export function ColombiaMap({ className = '' }) {
  return (
    <div
      role="img"
      aria-label="Mapa de Colombia formado con cerezas y granos de café"
      className={`aspect-[8/11] ${className}`}
      style={{
        backgroundImage: bg(img.colombiaMap),
        backgroundRepeat: 'no-repeat',
        backgroundSize: '666.7% auto',
        backgroundPosition: '97.65% 3.57%',
      }}
    />
  )
}
