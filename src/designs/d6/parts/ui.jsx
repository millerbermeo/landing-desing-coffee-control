import { ArrowRight, Check } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { pricing, vitrina } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

/** 48250 → "48.250" · 92.4 → "92,4" */
export const format = (n, decimals = 0) => n.toLocaleString('es-CO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: 'always' })

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Botón. `tone`: cafe (principal) · linea (secundario) · wa (contacto). */
export function Button({ tone = 'cafe', icon: Icon, page, section, href, className = '', children, ...rest }) {
  const Lead = tone === 'wa' ? WhatsAppIcon : Icon
  const cls = `d6-btn d6-btn-${tone} ${className}`
  const inner = (
    <>
      {Lead ? <Lead aria-hidden="true" className="h-[18px] w-[18px] shrink-0" /> : null}
      <span>{children}</span>
      {Lead ? null : (
        <span aria-hidden="true" className="d6-arrow">
          <ArrowRight size={18} strokeWidth={2.2} />
          <ArrowRight size={18} strokeWidth={2.2} />
        </span>
      )}
    </>
  )
  return page ? (
    <PageLink page={page} section={section} className={cls} {...rest}>
      {inner}
    </PageLink>
  ) : (
    <a href={href} {...external} className={cls} {...rest}>
      {inner}
    </a>
  )
}

export function Tick({ className = 'bg-pergamino-400 text-cafe-950' }) {
  return (
    <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${className}`}>
      <Check size={12} strokeWidth={3.4} />
    </span>
  )
}

/** Cifra que cuenta al aparecer (motion.js). El HTML ya trae el valor final. */
export function Num({ value, decimals = 0, className }) {
  return (
    <span data-num={value} data-decimals={decimals} className={className}>
      {format(value, decimals)}
    </span>
  )
}

/** Marco de las pantallas del sistema: el mismo en la portada y en el recorrido. */
export function Screen({ title, children, className = '', ...rest }) {
  return (
    <div className={`d6-screen ${className}`} {...rest}>
      <div className="flex h-12 items-center justify-between gap-4 border-b border-cafe-950/10 px-4 text-[0.875rem] sm:px-5">
        <span className="truncate font-semibold">{title}</span>
        <span className="shrink-0 text-cafe-600">{vitrina.example}</span>
      </div>
      {children}
    </div>
  )
}

/** El café en una etapa, recortado de la tira de etapas: 0 cereza … 4 oscuro. */
const CENTERS = [0.16, 0.325, 0.484, 0.645, 0.811]
const ZOOM = 6.9 // ancho de la tira / diámetro de un círculo
export function Grain({ stage, size = 28 }) {
  const width = size * ZOOM
  const height = (width * img.coffeeStages.h) / img.coffeeStages.w
  return (
    <span
      aria-hidden="true"
      className="block shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        clipPath: 'circle(42%)', // deja fuera el aro blanco de la imagen
        backgroundImage: bg(img.coffeeStages),
        backgroundSize: `${width}px auto`,
        backgroundPosition: `${size / 2 - width * CENTERS[stage]}px ${(size - height) / 2}px`,
      }}
    />
  )
}

/** Primer plan que incluye una fila de la tabla de precios (0, 1, 2). */
export const planIndex = (label) => pricing.comparison.find((row) => row.label === label)?.values.findIndex((v) => v !== false) ?? 0
