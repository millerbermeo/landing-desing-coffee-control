import { CoffeeBeanIcon, WhatsAppIcon } from '../../../shared/icons.jsx'

// Piezas pequeñas que comparten las dos vistas del diseño "Cosecha".

/** Ancho máximo del contenido y márgenes laterales. */
export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Acción de WhatsApp: siempre verde, siempre con el ícono. */
export function WhatsAppLink({ href, children, small = false, className = '', ...rest }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`d1-btn d1-btn-wa ${small ? 'd1-btn-sm' : ''} ${className}`}
      {...rest}
    >
      <WhatsAppIcon aria-hidden="true" className={small ? 'h-[18px] w-[18px]' : 'h-5 w-5'} />
      {children}
    </a>
  )
}

/**
 * Título de sección en dos renglones: el primero en redonda, el segundo en
 * cursiva (son los dos campos titleTop / titleBottom del contenido).
 */
export function SectionTitle({ top, bottom, className = '' }) {
  return (
    <h2 className={`text-cafe-950 ${className}`}>
      <span className="d1-display block text-[clamp(2.375rem,5.6vw,4.75rem)]">{top}</span>
      {bottom ? (
        <span className="d1-italic mt-1 block text-[clamp(1.875rem,4.4vw,3.75rem)] leading-[1.08] text-cafe-600">
          {bottom}
        </span>
      ) : null}
    </h2>
  )
}

/**
 * El único adorno del diseño: la ruta punteada del sitio original, con un grano
 * al inicio y una cereza al final. Es decorativa (aria-hidden).
 */
export function RouteLine({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 460 124"
      fill="none"
      aria-hidden="true"
      className={`text-cafe-800 ${className}`}
      style={{ transform: flip ? 'scaleY(-1)' : undefined, '--bean-crease': '#FFFDF7' }}
    >
      <path
        d="M34 96 C 78 18, 158 4, 226 52 S 352 116, 418 66"
        stroke="#B98D63"
        strokeWidth="1.5"
        strokeDasharray="7 8"
        strokeLinecap="round"
      />
      <CoffeeBeanIcon x="6" y="84" size={30} />
      <circle cx="430" cy="58" r="16" stroke="#E5CFB6" strokeWidth="1" />
      <circle cx="430" cy="58" r="7.5" fill="#A3161A" />
    </svg>
  )
}

/** Marca de "incluido / no incluido / valor" de la tabla de precios. */
export function PlanMark({ value, onTint = false }) {
  if (value === true) {
    return (
      <>
        <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-cafe-900 text-[#FFFDF7]">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
            <path d="M3 8.4l3.2 3.1L13 4.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="sr-only">Incluido</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span
          aria-hidden="true"
          className={`mx-[5px] block h-[2px] w-3.5 rounded-full ${onTint ? 'bg-cafe-500/70' : 'bg-cafe-300'}`}
        />
        <span className="sr-only">No incluido</span>
      </>
    )
  }
  return <span className="d1-display text-[1.375rem] !font-semibold lining-nums text-cafe-950">{value}</span>
}
