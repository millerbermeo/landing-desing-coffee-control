import { useEffect, useLayoutEffect, useRef } from 'react'
import { Check, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { useInView } from '../../../shared/motion.jsx'
import { CoffeeBeanIcon } from '../../../shared/icons.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { img, bg } from '../../../data/assets.js'

// Ancho máximo del contenido. Los fondos y bandas van a sangre.
export const WRAP = 'mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10'

// Tamaños de texto que se repiten
export const BODY = 'text-[1.0625rem] leading-[1.62] sm:text-[1.125rem]'
export const H2 = 'd4-stencil d4-display text-[clamp(3rem,6.2vw,5.75rem)] leading-[0.88]'

/** Parte un titular en dos renglones de largo parecido (por palabras). */
export function splitBalanced(text) {
  const words = text.trim().split(/\s+/)
  if (words.length < 2) return [text]
  let best = 1
  let bestDiff = Infinity
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length)
    if (diff < bestDiff) {
      bestDiff = diff
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Un renglón que ocupa exactamente el ancho de su contenedor (como la marca
 * estampada de un costal). Mide el texto y ajusta el tamaño de la letra; se
 * recalcula al cambiar el ancho y cuando termina de cargar la fuente.
 * El tamaño de partida (antes de medir) lo da la clase de texto del padre.
 */
export function FitLine({ children, max = 640, fitKey, className = '' }) {
  const outer = useRef(null)
  const inner = useRef(null)

  useIsoLayoutEffect(() => {
    const box = outer.current
    const text = inner.current
    if (!box || !text) return undefined
    let lastWidth = -1
    let frame = 0

    const fit = (force) => {
      const width = box.clientWidth
      if (!width || (!force && width === lastWidth)) return
      lastWidth = width
      // offsetWidth no se ve afectado por transformaciones (animación de entrada)
      box.style.fontSize = '200px'
      const natural = text.offsetWidth
      if (!natural) {
        box.style.fontSize = ''
        return
      }
      const size = Math.min(max, (width / natural) * 200 * 0.996)
      box.style.fontSize = `${Math.floor(size * 10) / 10}px`
    }

    fit(true)
    const refit = () => fit(true)
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => fit(false))
          })
    observer?.observe(box)
    document.fonts?.ready?.then(refit).catch(() => {})
    document.fonts?.addEventListener?.('loadingdone', refit)
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(frame)
      document.fonts?.removeEventListener?.('loadingdone', refit)
    }
  }, [max, typeof children === 'string' ? children : fitKey])

  return (
    <span ref={outer} className={`block ${className}`}>
      <span ref={inner} className="inline-block whitespace-nowrap">
        {children}
      </span>
    </span>
  )
}

const TONES = {
  yellow: 'bg-pergamino-300 text-cafe-950',
  green: 'bg-hoja-500 text-cafe-950',
  paper: 'bg-[#FFF9EA] text-cafe-950',
  ink: 'bg-cafe-950 text-pergamino-200',
}

const SIZES = {
  sm: 'min-h-[46px] px-3 py-2 text-[1.1875rem]',
  md: 'min-h-[50px] px-5 py-2.5 text-[1.3125rem]',
  lg: 'min-h-[58px] px-5 py-3 text-[1.375rem] sm:min-h-[60px] sm:px-7 sm:text-[1.625rem]',
}

/**
 * Botón grueso: borde de 3px y una sombra dura en la que la cara se hunde al
 * pasar el cursor o pulsar.
 *   <Btn page="inicio" section="precios">Precios</Btn>      enlace interno
 *   <Btn href="https://wa.me/…" tone="green">Contactar</Btn> enlace externo (pestaña nueva)
 *   <Btn onClick={…}>…</Btn>                                 botón
 */
export function Btn({ href, page, section, tone = 'yellow', size = 'md', icon, children, className = '', ...rest }) {
  const face = (
    <span className={`d4-btn__face d4-stencil ${TONES[tone]} ${SIZES[size]}`}>
      {icon}
      <span>{children}</span>
    </span>
  )
  const cls = `d4-btn ${className}`
  if (page) {
    return (
      <PageLink page={page} section={section} className={cls} {...rest}>
        {face}
      </PageLink>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {face}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {face}
    </button>
  )
}

/**
 * Sello de tinta girado. Solo para datos que están en el contenido
 * (100% digital, Licencia 1 año, Pitalito…). Es decorativo: va con aria-hidden.
 * `ink` lo funde con el fondo (para fondos claros o fique).
 */
export function Stamp({ top, bottom, rotate = -6, ink = true, className = 'text-[1.125rem] text-cereza-600' }) {
  const [ref, inView] = useInView({ margin: '0px 0px -8% 0px' })
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-in={inView ? 'true' : 'false'}
      className={`d4-stamp d4-stencil ${ink ? 'd4-ink-sm' : ''} ${className}`}
      style={{ '--d4-rot': `${rotate}deg` }}
    >
      <span className="d4-display text-[2.1em] leading-[0.82]">{top}</span>
      {bottom ? <span className="mt-[0.3em] tracking-[0.1em]">{bottom}</span> : null}
    </span>
  )
}

/**
 * Fondo de fique para bloques grandes. Va como primer hijo de un contenedor
 * `relative isolate` (así la tinta de los titulares se funde con el tejido).
 */
export function Burlap({ tiles = 8 }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#D9B981]">
      <div className="absolute left-1/2 top-0 w-[max(100%,1280px)] -translate-x-1/2">
        {Array.from({ length: tiles }, (_, i) => (
          <div key={i} className="d4-burlap-tile" />
        ))}
      </div>
      <div className="d4-weave absolute inset-0" />
    </div>
  )
}

/** Texto en mayúsculas con los signos de apertura (¿ ¡) a la altura de las letras. */
export function Caps({ children }) {
  return String(children)
    .split(/([¿¡])/)
    .map((piece, i) =>
      piece === '¿' || piece === '¡' ? (
        <span key={i} className="d4-raise">
          {piece}
        </span>
      ) : (
        piece
      ),
    )
}

/** La guirnalda de cafeto colgando del borde superior de un bloque claro. */
export function Garland({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[max(10.7vw,100px)] bg-no-repeat mix-blend-multiply ${className}`}
      style={{ backgroundImage: bg(img.foliage), backgroundSize: 'auto 443%', backgroundPosition: 'top center' }}
    />
  )
}

/** Cinta en movimiento con palabras en esténcil separadas por granos de café. */
export function Ribbon({
  items,
  duration = 38,
  reverse = false,
  className = 'bg-cafe-950 text-pergamino-200',
  crease = '#241815',
  bean = 'text-cereza-400',
}) {
  return (
    <Marquee
      aria-hidden="true"
      duration={duration}
      reverse={reverse}
      repeat={3}
      className={`border-y-[3px] border-cafe-950 py-2.5 ${className}`}
      style={{ '--bean-crease': crease }}
    >
      {items.map((label) => (
        <span key={label} className="flex items-center">
          <span className="d4-stencil whitespace-nowrap px-5 text-[clamp(1.5rem,2.5vw,2.125rem)] sm:px-7">{label}</span>
          <CoffeeBeanIcon size={24} className={`shrink-0 ${bean}`} />
        </span>
      ))}
    </Marquee>
  )
}

/** Casilla cuadrada: ✓ incluido · ✗ no incluido · o el valor ("1", "3"). */
export function Mark({ value }) {
  const box = 'grid h-[26px] w-[26px] shrink-0 place-items-center border-[3px]'
  if (typeof value === 'string') {
    return <span className={`${box} d4-stencil border-cafe-950 bg-[#FFF9EA] text-[1.125rem] leading-none`}>{value}</span>
  }
  if (value) {
    return (
      <span className={`${box} border-cafe-950 bg-hoja-500`}>
        <Check size={16} strokeWidth={4} aria-hidden="true" />
        <span className="sr-only">Incluido</span>
      </span>
    )
  }
  return (
    <span className={`${box} border-cafe-950/40 text-cereza-600`}>
      <X size={15} strokeWidth={3.5} aria-hidden="true" />
      <span className="sr-only">No incluido</span>
    </span>
  )
}
