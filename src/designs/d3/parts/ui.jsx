import { ArrowUpRight } from 'lucide-react'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

const TONES = {
  white: 'bg-superficie-clara text-cafe-950',
  espresso: 'cc-oscuro bg-cafe-900 text-cafe-50',
  cafe: 'cc-oscuro bg-cafe-700 text-cafe-50',
  sun: 'bg-pergamino-200 text-cafe-950',
  sand: 'bg-cafe-200 text-cafe-950',
  leaf: 'cc-oscuro bg-hoja-900 text-claro',
  cherry: 'cc-oscuro bg-cereza-700 text-claro',
  burlap: 'bg-fique-400 bg-cover bg-center text-cafe-950',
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
      <ArrowUpRight size={21} strokeWidth={2.4} />
    </span>
  )
}

export function WhatsAppLink({ href, children, className = '', ...rest }) {
  return (
    <a href={href} {...external} className={`d3-btn d3-btn-wa ${className}`} {...rest}>
      <WhatsAppIcon aria-hidden="true" className="h-5 w-5" />
      {children}
    </a>
  )
}
