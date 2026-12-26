import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CoffeeBeanIcon, WhatsAppIcon } from '../../../shared/icons.jsx'

// Piezas pequeñas que comparten las dos vistas del diseño "Cosecha".

export const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Ancho máximo del contenido y márgenes laterales. */
export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[87.5rem] px-6 sm:px-8 lg:px-12 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Acción de WhatsApp: siempre verde, siempre con el ícono. */
export function WhatsAppLink({ href, children, small = false, className = '', ...rest }) {
  return (
    <a href={href} {...external} className={`d1-btn d1-btn-wa ${small ? 'd1-btn-sm' : ''} ${className}`} {...rest}>
      <WhatsAppIcon aria-hidden="true" className={small ? 'h-[1.125rem] w-[1.125rem]' : 'h-5 w-5'} />
      {children}
    </a>
  )
}

/** Rótulo de capítulo: la página se lee como una historia. */
export function Chapter({ n, children, className = '' }) {
  return (
    <p className={`d1-chapter ${className}`}>
      <CoffeeBeanIcon size="1.125rem" className="shrink-0" />
      <span>Capítulo {n}</span>
      <span aria-hidden="true" className="d1-chapter-rule" />
      <span>{children}</span>
    </p>
  )
}

/** Título de sección en dos renglones: redonda y cursiva. */
export function SectionTitle({ top, bottom, className = '' }) {
  return (
    <h2 className={`text-cafe-950 ${className}`}>
      <span data-rise className="d1-display block text-[clamp(2.5rem,5vw,4.75rem)]">
        {top}
      </span>
      <span data-rise className="d1-italic mt-1 block text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.15] text-cafe-600">
        {bottom}
      </span>
    </h2>
  )
}

/** Copia un dato al portapapeles y lo confirma. */
export function CopyButton({ value, label, className = '' }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return // sin permiso de portapapeles: el dato sigue a la vista
    }
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 2200)
  }

  return (
    <button type="button" onClick={copy} className={`d1-copy ${done ? 'is-done' : ''} ${className}`}>
      {done ? <Check aria-hidden="true" size="1rem" /> : <Copy aria-hidden="true" size="1rem" />}
      <span aria-live="polite">{done ? 'Copiado' : label}</span>
    </button>
  )
}

/** Marca de "incluido / no incluido" de las hojas de precio. */
export function PlanMark({ included }) {
  return (
    <>
      {included ? (
        <svg viewBox="0 0 16 16" width="1rem" height="1rem" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M2.5 8.6l3.4 3.2L13.5 4.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <span aria-hidden="true" className="mx-[0.125rem] block h-[0.125rem] w-3 shrink-0 rounded-full bg-current" />
      )}
      <span className="sr-only">{included ? 'Incluido: ' : 'No incluido: '}</span>
    </>
  )
}
