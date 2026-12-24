import { useEffect, useRef, useState } from 'react'
import { lockSmoothScroll } from '../motion/engine.js'

// Utilidades de movimiento sin dependencias. Todas respetan
// "prefers-reduced-motion": si la persona pidió menos movimiento, el contenido
// aparece en su estado final y los valores de progreso no animan nada.

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return undefined
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])
  return reduced
}

/**
 * const [ref, inView] = useInView({ once: true, margin: '0px 0px -12% 0px' })
 * `inView` pasa a true cuando el elemento entra en pantalla.
 */
export function useInView({ once = true, margin = '0px 0px -12% 0px', threshold = 0 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin: margin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, margin, threshold])

  return [ref, inView]
}

/**
 * <Reveal> anima la entrada de su contenido la primera vez que aparece en
 * pantalla. Úsalo con moderación (un titular, una imagen protagonista): si todo
 * entra animado, nada destaca.
 *
 *   <Reveal>…</Reveal>
 *   <Reveal as="li" delay={120} y={32}>…</Reveal>
 *   <Reveal x={-40} y={0} scale={0.96}>…</Reveal>
 */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  duration = 700,
  y = 24,
  x = 0,
  scale = 1,
  once = true,
  className,
  style,
  children,
  ...rest
}) {
  const reduced = usePrefersReducedMotion()
  const [ref, inView] = useInView({ once })
  const shown = reduced || inView

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        transition: reduced
          ? 'none'
          : `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: shown ? 'auto' : 'opacity, transform',
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * const { y, progress } = usePageScroll()
 * y → píxeles desplazados · progress → 0 a 1 a lo largo de toda la página.
 * Se actualiza como mucho una vez por cuadro.
 */
export function usePageScroll() {
  const [state, setState] = useState({ y: 0, progress: 0 })

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      setState({ y, progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0 })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return state
}

/**
 * const [ref, progress] = useElementProgress()
 * progress → 0 cuando el borde superior del elemento entra por abajo de la
 * pantalla, 1 cuando su borde inferior sale por arriba. Útil para parallax,
 * barras de avance y líneas que se dibujan con el scroll.
 * Con "prefers-reduced-motion" devuelve siempre 1 (estado final).
 */
export function useElementProgress() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reduced) {
      setProgress(1)
      return undefined
    }
    let raf = 0
    const read = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height + window.innerHeight
      const p = total > 0 ? (window.innerHeight - rect.top) / total : 0
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return [ref, progress]
}

/** Bloquea el scroll del <body> mientras `locked` sea true (menús móviles). */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const unlock = lockSmoothScroll()
    return () => {
      unlock()
      document.body.style.overflow = previous
    }
  }, [locked])
}

/** Ejecuta `handler` al pulsar Escape mientras `active` sea true. */
export function useEscape(active, handler) {
  useEffect(() => {
    if (!active) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') handler(e)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, handler])
}
