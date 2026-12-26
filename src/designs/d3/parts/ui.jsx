import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { contact } from '../../../data/content.js'
import { scrollToTarget } from '../../../motion/engine.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

/**
 * Lleva la vista a una pieza. Se mide con offsetTop porque, si la pieza aún no
 * ha entrado, su transform falsearía la posición.
 */
export function scrollToCell(el) {
  let top = -(parseFloat(getComputedStyle(el).scrollMarginTop) || 12)
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop
  scrollToTarget(Math.max(0, top))
}

// Cada tono tiene su fondo con luz propia en styles.css (.d3-t-*)
const TONES = {
  white: 'd3-t-white text-cafe-950',
  honey: 'd3-t-honey text-cafe-950',
  sun: 'd3-t-sun text-cafe-950',
  sand: 'd3-t-sand text-cafe-950',
  sack: 'd3-t-sack text-cafe-950',
  burlap: 'd3-t-burlap text-cafe-950',
  espresso: 'cc-oscuro d3-t-espresso text-cafe-50',
  cafe: 'cc-oscuro d3-t-cafe text-cafe-50',
  leaf: 'cc-oscuro d3-t-leaf text-claro',
  cherry: 'cc-oscuro d3-t-cherry text-claro',
}

/**
 * Pieza del mosaico. `span` son las clases de tamaño dentro de la grilla.
 * La celda (data-cell) hace la entrada; la pieza (data-tilt) se inclina.
 */
export function Tile({ as: Tag = 'div', span = '', tone = 'white', className = '', style, flat = false, children, ...rest }) {
  return (
    <Tag data-cell className={`d3-cell ${span}`} {...rest}>
      <div
        data-tilt={flat ? undefined : ''}
        className={`d3-tile d3-press ${TONES[tone]} ${className}`}
        style={{ ...(tone === 'burlap' ? { backgroundImage: 'var(--burlap)' } : null), ...style }}
      >
        {children}
        {flat ? null : (
          <span aria-hidden="true" data-light={TONES[tone].includes('cc-oscuro') ? undefined : ''} className="d3-glare">
            <i />
          </span>
        )}
      </div>
    </Tag>
  )
}

export function Arrow({ className = 'bg-cafe-950/10' }) {
  return (
    <span aria-hidden="true" className={`d3-arrow ${className}`}>
      <ArrowUpRight size="1.3125rem" strokeWidth={2.4} />
    </span>
  )
}

export function WhatsAppLink({ href, children, className = '', ...rest }) {
  return (
    <a href={href} {...external} data-magnet className={`d3-btn d3-btn-wa ${className}`} {...rest}>
      <WhatsAppIcon aria-hidden="true" className="h-5 w-5" />
      {children}
    </a>
  )
}

/** Rótulo que separa los bloques del mosaico. El título real va dentro de cada sección. */
export function Label({ n, children }) {
  return (
    <p data-label aria-hidden="true" className="d3-label">
      <span className="d3-label-n">{n}</span>
      <span>{children}</span>
      <i />
    </p>
  )
}

/** Copia el teléfono al portapapeles y lo confirma en el mismo botón. */
export function CopyPhone({ className = '' }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.phoneDisplay)
    } catch {
      return // sin permiso: el número sigue a la vista
    }
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 2200)
  }
  const Icon = done ? Check : Copy
  return (
    <button type="button" onClick={copy} className={`d3-btn relative z-10 !min-h-[2.875rem] !px-4 !text-[0.9375rem] ${className}`}>
      <Icon aria-hidden="true" size="1.0625rem" strokeWidth={2.6} />
      <span aria-live="polite">{done ? 'Número copiado' : 'Copiar número'}</span>
    </button>
  )
}
