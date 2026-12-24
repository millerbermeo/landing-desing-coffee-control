import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../../shared/motion.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const cx = (...parts) => parts.filter(Boolean).join(' ')

// ── Botones ──────────────────────────────────────────────────────────────────
// Verde = WhatsApp (texto oscuro: el blanco sobre #2ECC71 no alcanza contraste).
// Dorado = navegar dentro de la página. Cristal = acciones secundarias.
export const BTN =
  'inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-bold leading-none transition duration-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100'
export const BTN_GREEN =
  'bg-hoja-500 text-[#07190E] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_36px_-14px_rgba(46,204,113,0.65)] hover:bg-hoja-400'
export const BTN_GOLD =
  'bg-pergamino-200 text-cafe-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_16px_36px_-14px_rgba(250,233,153,0.55)] hover:bg-pergamino-100'
export const BTN_WA_GLASS =
  'border border-hoja-500/50 bg-hoja-500/[0.09] text-hoja-300 hover:bg-hoja-500/[0.18]'
export const BTN_GLASS = 'border border-white/15 bg-white/[0.06] text-cafe-50 hover:bg-white/[0.12]'

export const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

export function WhatsAppButton({ href, children, variant = 'solid', className, srSuffix }) {
  return (
    <a href={href} {...EXTERNAL} className={cx(BTN, variant === 'solid' ? BTN_GREEN : BTN_WA_GLASS, className)}>
      <WhatsAppIcon size={20} aria-hidden="true" className="shrink-0" />
      <span>
        {children}
        {srSuffix ? <span className="sr-only"> {srSuffix}</span> : null}
      </span>
    </a>
  )
}

export function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cx('mx-auto w-full max-w-[1320px] px-5 sm:px-8', className)} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Agrupa paneles de cristal: mientras el cursor se mueve dentro, cada
 * [data-glass] recibe la posición del puntero (--mx / --my) y su filo y su luz
 * interior lo siguen. En pantallas táctiles o con movimiento reducido no hace
 * nada: los paneles conservan su brillo fijo.
 */
export function Spotlight({ as: Tag = 'div', className, children, ...rest }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (!root || reduced) return undefined
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return undefined

    let raf = 0
    let point = null
    const panels = () => root.querySelectorAll('[data-glass]')
    const apply = () => {
      raf = 0
      if (!point) return
      panels().forEach((el) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${Math.round(point.x - r.left)}px`)
        el.style.setProperty('--my', `${Math.round(point.y - r.top)}px`)
      })
    }
    const onMove = (e) => {
      point = { x: e.clientX, y: e.clientY }
      root.dataset.spot = 'on'
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onLeave = () => {
      point = null
      delete root.dataset.spot
      panels().forEach((el) => {
        el.style.removeProperty('--mx')
        el.style.removeProperty('--my')
      })
    }
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

export function Glass({ as: Tag = 'div', gold = false, className, children, ...rest }) {
  return (
    <Tag data-glass="" className={cx('d2-glass', gold && 'd2-glass--gold', className)} {...rest}>
      {children}
    </Tag>
  )
}

/** Resplandor radial (sin filtros: un degradado que se apaga en el borde). */
export function Glow({ className, color = '250,233,153', strength = 0.2, pulse = false }) {
  return (
    <span
      aria-hidden="true"
      className={cx('pointer-events-none absolute rounded-full', pulse && 'd2-pulse', className)}
      style={{
        background: `radial-gradient(closest-side, rgba(${color},${strength}) 0%, rgba(${color},${strength * 0.45}) 42%, rgba(${color},0) 100%)`,
      }}
    />
  )
}

/**
 * Título de sección en dos niveles: una línea ligera arriba y la línea
 * protagonista debajo, en dorado. La jerarquía la dan tamaño y peso.
 */
export function SectionTitle({ top, bottom, id, align = 'left', className }) {
  return (
    <h2 id={id} className={cx('d2-display', align === 'center' && 'text-center', className)}>
      {top ? (
        <span className="block text-[clamp(1rem,1.5vw,1.3rem)] font-normal leading-snug tracking-[-0.01em] text-cafe-100/90">
          {top}
        </span>
      ) : null}
      <span
        className={cx(
          'd2-gold-text block text-[clamp(1.7rem,3.3vw,3rem)] font-semibold leading-[1.1]',
          top && 'mt-2 sm:mt-3',
        )}
      >
        {bottom}
      </span>
    </h2>
  )
}
