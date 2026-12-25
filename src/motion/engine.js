import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// ─────────────────────────────────────────────────────────────────────────────
// MOTOR DE MOVIMIENTO
// Un solo ciclo de vida para los 6 diseños. Al montar un diseño se crean su
// scroll suave y sus animaciones; al desmontarlo (cambio de pestaña o de vista)
// se eliminan tweens, ScrollTriggers, SplitText, listeners y Lenis.
// ─────────────────────────────────────────────────────────────────────────────

gsap.registerPlugin(ScrollTrigger, SplitText)
gsap.defaults({ duration: 0.7, ease: 'power3.out' })
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText }

const DESKTOP = '(min-width: 1024px) and (min-height: 640px)'
const QUERIES = {
  full: `${DESKTOP} and (prefers-reduced-motion: no-preference)`,
  lite: '(prefers-reduced-motion: no-preference)',
  off: '(prefers-reduced-motion: reduce)',
}

// ── Scroll suave ─────────────────────────────────────────────────────────────
let lenis = null
let locks = 0

function startLenis() {
  const instance = new Lenis({ lerp: 0.11 })
  const raf = (time) => instance.raf(time * 1000)
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  if (locks > 0) instance.stop()
  lenis = instance
  return () => {
    gsap.ticker.remove(raf)
    instance.destroy()
    if (lenis === instance) lenis = null
  }
}

/** Va a un elemento o a una posición en píxeles. Usa Lenis si está activo. */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true, duration: 1.1, easing: (t) => 1 - (1 - t) ** 4 })
    return
  }
  const smooth = !immediate && !window.matchMedia(QUERIES.off).matches
  const behavior = smooth ? 'smooth' : 'instant'
  if (typeof target === 'number') window.scrollTo({ top: target, behavior })
  else target.scrollIntoView({ behavior, block: 'start' })
}

/** Detiene el scroll suave mientras haya un menú o una transición encima. */
export function lockSmoothScroll() {
  locks += 1
  lenis?.stop()
  return () => {
    locks = Math.max(0, locks - 1)
    if (locks === 0) lenis?.start()
  }
}

// ── Ciclo de vida ────────────────────────────────────────────────────────────

// Segundos que espera la entrada del hero. La transición entre pestañas lo sube
// para que el hero no se anime debajo de la cortina.
export const intro = { delay: 0.1 }

/**
 * const root = useDesignMotion(setup)
 *
 * `setup` recibe:
 *   root     nodo raíz del diseño
 *   $ / $$   selectores limitados a ese nodo
 *   mode     'full' (escritorio) · 'lite' (móvil y tableta) · 'off' (menos movimiento)
 *   hover    true si hay un puntero fino
 *   delay    segundos de espera para la entrada del hero
 *   on       addEventListener que se limpia solo
 * y puede devolver una función de limpieza adicional.
 *
 * El modo queda en data-motion para que el CSS active las escenas fijas solo
 * cuando corresponde.
 */
export function useDesignMotion(setup) {
  const ref = useRef(null)
  const latest = useRef(setup)
  latest.current = setup

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const mm = gsap.matchMedia()
    mm.add(QUERIES, (ctx) => {
      const { full, off } = ctx.conditions
      const mode = off ? 'off' : full ? 'full' : 'lite'
      root.dataset.motion = mode

      const offs = []
      const on = (target, type, handler, options) => {
        if (!target) return
        target.addEventListener(type, handler, options)
        offs.push(() => target.removeEventListener(type, handler, options))
      }

      if (!off) offs.push(startLenis())

      const extra = latest.current({
        root,
        $: (s) => root.querySelector(s),
        $$: (s) => [...root.querySelectorAll(s)],
        mode,
        hover: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
        delay: intro.delay,
        on,
      })

      return () => {
        extra?.()
        offs.forEach((off) => off())
        delete root.dataset.motion
      }
    })

    // Las fuentes cambian el alto de los textos: recalcular al terminar.
    let alive = true
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh())

    return () => {
      alive = false
      mm.revert()
    }
  }, [])

  return ref
}

// ── Recetas compartidas ──────────────────────────────────────────────────────

/**
 * Parte un titular en renglones con máscara y los hace subir. Si el texto se
 * vuelve a partir (fuentes, cambio de ancho), la animación se rehace sola.
 */
export function riseLines(el, { trigger = el, start = 'top 85%', delay = 0, stagger = 0.09, duration = 0.8, scroll = true, ...vars } = {}) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'cc-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 125,
        duration,
        stagger,
        delay,
        ease: 'power4.out',
        ...vars,
        scrollTrigger: scroll ? { trigger, start, once: true } : undefined,
      }),
  })
}

/**
 * ScrollTrigger.batch que no se atasca al llegar saltando (ancla, recarga a mitad
 * de página). Un salto mete en un solo grupo todo lo que quedó atrás: eso va
 * directo a su estado final (`done`) y solo se anima lo que se ve (`enter`).
 */
export function enterBatch(targets, { enter, done, start = 'top 88%' }) {
  ScrollTrigger.batch(targets, {
    start,
    once: true,
    onEnter: (batch) => {
      const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0)
      const visible = batch.filter((el) => !passed.includes(el))
      if (passed.length) done(passed)
      if (visible.length) enter(visible)
    },
  })
}

/** Revelado sencillo al entrar en pantalla, por grupos. */
export function revealBatch(targets, { y = 36, stagger = 0.08, start = 'top 88%', ...vars } = {}) {
  if (!targets.length) return
  gsap.set(targets, { autoAlpha: 0, y })
  const shown = { autoAlpha: 1, y: 0, overwrite: true, ...vars }
  enterBatch(targets, {
    start,
    done: (batch) => gsap.set(batch, shown),
    enter: (batch) => gsap.to(batch, { stagger, duration: 0.7, ...shown }),
  })
}
