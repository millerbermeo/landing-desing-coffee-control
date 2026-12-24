import { ArrowUpRight } from 'lucide-react'
import { links } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'

// ─────────────────────────────────────────────────────────────────────────────
// Piezas base del diseño 3 · Bento
// Todo el sitio es un mosaico de baldosas (<Tile>) con distintos "materiales".
// ─────────────────────────────────────────────────────────────────────────────

export const cx = (...parts) => parts.filter(Boolean).join(' ')

// Contenedor de página y retícula de 12 columnas (2 en móvil, 6 en tableta)
export const WRAP = 'mx-auto w-full max-w-[1360px] px-3 sm:px-6 lg:px-10'
export const GRID = 'grid grid-cols-2 gap-3 md:grid-cols-6 lg:grid-cols-12 lg:gap-4'

// Enlaces externos: siempre en pestaña nueva
export const EXT = { target: '_blank', rel: 'noopener noreferrer' }

// Materiales de las baldosas
export const MATERIAL = {
  white: 'bg-white text-cafe-950',
  espresso: 'd3-dark bg-cafe-900 text-cafe-50',
  pergamino: 'bg-pergamino-200 text-cafe-950',
  hoja: 'd3-dark bg-hoja-700 text-white',
  lima: 'bg-hoja-500 text-cafe-950',
  cereza: 'd3-dark bg-cereza-500 text-white',
  burlap: 'd3-burlap text-cafe-950',
  none: '',
}

/**
 * Baldosa del mosaico.
 *   material → clave de MATERIAL
 *   clip     → false deja que una ilustración se salga del borde
 *   as       → etiqueta ('a' para baldosas que son un enlace completo)
 */
export function Tile({ as: Tag = 'div', material = 'white', clip = true, className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'd3-tile relative rounded-[24px] lg:rounded-[32px]',
        clip && 'overflow-hidden',
        MATERIAL[material],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Flecha redonda de las baldosas-enlace (se mueve un poco al pasar el cursor)
export function ArrowChip({ icon: Icon = ArrowUpRight, className = 'bg-cafe-900/[0.07]', size = 20 }) {
  return (
    <span aria-hidden="true" className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-full', className)}>
      <Icon size={size} strokeWidth={2.25} className="d3-nudge" />
    </span>
  )
}

// Botón en forma de píldora
const PILL_TONE = {
  dark: 'bg-cafe-900 text-cafe-50 hover:bg-cafe-950',
  cream: 'bg-pergamino-200 text-cafe-950 hover:bg-pergamino-300',
  whatsapp: 'bg-hoja-500 text-cafe-950 hover:bg-hoja-400',
  white: 'bg-white text-cafe-950 hover:bg-cafe-50',
}
export const pill = (tone = 'dark', extra = '') =>
  cx(
    'inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[16px] font-bold leading-none transition-colors',
    PILL_TONE[tone],
    extra,
  )

// Título de sección a dos líneas (la primera más pequeña, como en el sitio original)
export function SectionTitle({ id, top, bottom, className }) {
  return (
    <h2 id={id} className={cx('font-gabarito', className)}>
      <span className="block font-figtree text-[18px] font-semibold text-cafe-600 lg:text-[20px]">{top}</span>{' '}
      <span className="mt-1.5 block text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.025em] text-cafe-950">
        {bottom}
      </span>
    </h2>
  )
}

// Rótulo oscuro que va sobre las imágenes de fondo blanco (guirnalda, mapa)
export function Chip({ icon: Icon, children, className }) {
  return (
    <span
      className={cx(
        'inline-flex max-w-full items-center gap-2 rounded-full bg-cafe-900 px-3.5 py-2 text-[15px] font-semibold leading-tight text-cafe-50',
        className,
      )}
    >
      {Icon ? <Icon size={16} aria-hidden="true" className="shrink-0 text-pergamino-300" /> : null}
      <span>{children}</span>
    </span>
  )
}

/**
 * La guirnalda de cafeto (img.foliage) recortada a su franja de hojas y cerezas.
 * La imagen original tiene fondo blanco: va siempre sobre una baldosa blanca.
 *   zoom → alto de la imagen respecto a la baldosa (455 % = toda la guirnalda)
 */
export function Garland({ className, zoom = 430, position = 'center top' }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundColor: '#fff',
        backgroundImage: bg(img.foliage),
        backgroundSize: `auto ${zoom}%`,
        backgroundPosition: position,
        backgroundRepeat: 'repeat-x',
      }}
    />
  )
}

/**
 * El mapa de Colombia hecho con granos (esquina superior derecha de
 * img.colombiaMap), ampliado. Dale un ancho; el alto sale de la proporción.
 */
export function ColombiaMap({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cx('aspect-[5/6]', className)}
      style={{
        backgroundImage: bg(img.colombiaMap),
        backgroundSize: '540% auto',
        backgroundPosition: '100% 1%',
        backgroundRepeat: 'no-repeat',
      }}
    />
  )
}

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

export function SocialLinks({ className, itemClassName, size = 18 }) {
  return (
    <ul className={cx('flex items-center', className)}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} {...EXT} aria-label={`${label} de Coffee Control`} className={cx('grid place-items-center rounded-full transition-colors', itemClassName)}>
            <Icon size={size} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
