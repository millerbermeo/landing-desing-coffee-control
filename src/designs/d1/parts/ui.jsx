import { WhatsAppIcon } from '../../../shared/icons.jsx'

// Piezas pequeñas que comparten las dos vistas del diseño "Cosecha".

export const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Ancho máximo del contenido y márgenes laterales. */
export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Acción de WhatsApp: siempre verde, siempre con el ícono. */
export function WhatsAppLink({ href, children, small = false, className = '', ...rest }) {
  return (
    <a href={href} {...external} className={`d1-btn d1-btn-wa ${small ? 'd1-btn-sm' : ''} ${className}`} {...rest}>
      <WhatsAppIcon aria-hidden="true" className={small ? 'h-[18px] w-[18px]' : 'h-5 w-5'} />
      {children}
    </a>
  )
}

/** Título de sección en dos renglones: redonda y cursiva. */
export function SectionTitle({ top, bottom, className = '' }) {
  return (
    <h2 className={`text-cafe-950 ${className}`}>
      <span data-rise className="d1-display block text-[clamp(2.5rem,5.8vw,5.25rem)]">
        {top}
      </span>
      <span data-rise className="d1-italic mt-1 block text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[1.1] text-cafe-600">
        {bottom}
      </span>
    </h2>
  )
}

/** Marca de "incluido / no incluido" de las hojas de precio. */
export function PlanMark({ included }) {
  return (
    <>
      {included ? (
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M2.5 8.6l3.4 3.2L13.5 4.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <span aria-hidden="true" className="mx-[2px] block h-[2px] w-3 shrink-0 rounded-full bg-current" />
      )}
      <span className="sr-only">{included ? 'Incluido: ' : 'No incluido: '}</span>
    </>
  )
}
