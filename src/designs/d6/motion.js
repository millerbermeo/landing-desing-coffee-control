import { ScrollTrigger, enterBatch, gsap, riseLines, scrollToTarget } from '../../motion/engine.js'
import { format } from './parts/ui.jsx'
import { stack } from './three/stack.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Vitrina": el de un sistema que trabaja. Las cifras cuentan, los
// granos caen y llenan la gráfica. La escena fija es una sola:
// el recorrido del lote. Lo que depende de elegir (módulos, paneles, planes) son
// transiciones CSS en styles.css.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ $, $$, mode, delay, hover, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'
  const finals = new Map() // cifra → texto final, para dejarla como estaba

  const count = (el, vars = {}) => {
    const to = Number(el.dataset.num)
    const decimals = Number(el.dataset.decimals)
    if (!finals.has(el)) finals.set(el, el.textContent)
    const n = { v: 0 }
    return gsap.to(n, {
      v: to,
      duration: 1.1,
      ease: 'power3.out',
      ...vars,
      onStart: () => (el.textContent = format(0, decimals)),
      onUpdate: () => (el.textContent = format(n.v, decimals)),
    })
  }
  const inside = (box, selector) => [...box.querySelectorAll(selector)]

  // ── Cabecera ───────────────────────────────────────────────────────────────
  const header = $('[data-header]')
  const paint = (self) => (header.dataset.solid = self.scroll() > 24)
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: paint })
  gsap.fromTo($('[data-progress]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

  // ── Puntero ────────────────────────────────────────────────────────────────
  // La luz de botones y fichas sigue al cursor (styles.css la pinta)
  if (hover) {
    on(header.parentElement, 'pointermove', (e) => {
      for (let el = e.target.closest?.('[data-glow], .d6-btn'); el; el = el.parentElement?.closest('[data-glow]')) {
        const box = el.getBoundingClientRect()
        el.style.setProperty('--x', `${e.clientX - box.left}px`)
        el.style.setProperty('--y', `${e.clientY - box.top}px`)
      }
    })
    if (full) {
      $$('[data-magnet]').forEach((el) => {
        const x = gsap.quickTo(el, 'x', { duration: 0.4 })
        const y = gsap.quickTo(el, 'y', { duration: 0.4 })
        on(el, 'pointermove', (e) => {
          const box = el.getBoundingClientRect()
          x((e.clientX - box.left - box.width / 2) * 0.14)
          y((e.clientY - box.top - box.height / 2) * 0.24)
        })
        on(el, 'pointerleave', () => {
          x(0)
          y(0)
        })
      })
    }
  }

  // ── Entrada ────────────────────────────────────────────────────────────────
  riseLines($('[data-hero-title]'), { scroll: false, delay: delay + 0.05 })
  gsap.from($$('[data-hero]'), { opacity: 0, y: 24, stagger: 0.08, delay: delay + 0.25 })
  const art = $('[data-hero-art]')
  if (art) gsap.from(art, { yPercent: 100, duration: 0.9, delay: delay + 0.4 })

  const win = $('[data-hero-window]')
  if (win) {
    const at = delay + 0.6
    gsap.from(win, { opacity: 0, y: full ? 120 : 50, duration: 1, delay: delay + 0.35 })
    inside(win, '[data-num]').forEach((el) => count(el, { delay: at }))
    gsap.from(inside(win, '[data-row]'), { scaleX: 0, duration: 1, delay: at + 0.3 })
    gsap.from(inside(win, '[data-paid]'), { scale: 0, ease: 'back.out(2)', duration: 0.5, delay: at + 1.3 })

    // Los granos caen y llenan la semana, columna por columna
    const heaps = inside(win, '.d6-heap').map((heap) => inside(heap, '[data-bean]'))
    // La pantalla llega inclinada, como una maqueta, y se endereza al bajar
    if (full)
      gsap.fromTo(win.firstElementChild, { rotationX: 9, transformPerspective: 1600, transformOrigin: '50% 0%' }, { rotationX: 0, ease: 'none', scrollTrigger: { start: 0, end: 380, scrub: 0.4 } })

    const chart = $('[data-beans]')
    gsap.set(heaps.flat(), { opacity: 0 })
    ScrollTrigger.create({
      trigger: chart,
      start: 'top bottom',
      once: true,
      onEnter: (self) => {
        const wait = self.scroll() < 40 ? at : 0
        // Recortada mientras caen, para que no pasen por encima de las cifras
        gsap.set(chart, { clipPath: 'inset(-14px -8px 0px)' })
        gsap.set(chart, { clearProps: 'clipPath', delay: wait + 2.4 })
        heaps.forEach((beans, i) => {
          const drop = { delay: wait + i * 0.09, stagger: 0.022 }
          gsap.set(beans, { opacity: 1, ...drop })
          gsap.fromTo(beans, { y: -260, rotation: (k) => (k % 2 ? 160 : -160) }, { y: 0, rotation: 0, duration: 0.55, ease: 'power2.in', ...drop, clearProps: 'transform' })
        })
      },
    })

    gsap.to($('[data-hero-bean]'), { rotation: 14, yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.d6-hero', start: 'top top', end: 'bottom top', scrub: 0.6 } })

    // El celular va por delante: sube más rápido y sigue un poco al puntero
    const phone = $('[data-hero-phone]')
    if (full && phone) {
      gsap.fromTo(phone, { opacity: 0, x: 80, rotation: 8 }, { opacity: 1, x: 0, rotation: 0, duration: 1.1, delay: at })
      gsap.fromTo(phone, { y: 70 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.d6-hero', start: 'top top', end: 'bottom 60%', scrub: 0.5 } })
      if (hover) {
        const body = phone.firstElementChild
        const x = gsap.quickTo(body, 'x', { duration: 0.8 })
        const y = gsap.quickTo(body, 'y', { duration: 0.8 })
        on($('.d6-hero'), 'pointermove', (e) => {
          x((e.clientX / window.innerWidth - 0.5) * -22)
          y((e.clientY / window.innerHeight - 0.5) * -16)
        })
      }
    }
  }

  // ── Revelados ──────────────────────────────────────────────────────────────
  $$('[data-rise]').forEach((el) => riseLines(el))

  // Solo opacidad (revealBatch usa visibility): así se llega con el teclado a lo
  // que aún no se ha revelado.
  const reveals = $$('[data-reveal]')
  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 36 })
    const shown = { opacity: 1, y: 0, overwrite: true, clearProps: 'transform,opacity' }
    enterBatch(reveals, {
      start: 'top 90%',
      done: (batch) => gsap.set(batch, shown),
      enter: (batch) => gsap.to(batch, { stagger: 0.09, ...shown }),
    })
  }

  const stat = $('#futuro [data-num]')
  if (stat) count(stat, { scrollTrigger: { trigger: stat, start: 'top 90%', once: true } })

  const pop = $('[data-pop]')
  if (pop) gsap.from(pop, { yPercent: 105, duration: 0.9, ease: 'back.out(1.2)', scrollTrigger: { trigger: pop.parentElement, start: 'top 80%', once: true } })

  const film = $('[data-film]')
  if (film) gsap.fromTo(film, { clipPath: 'inset(14% 12% 14% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: film, start: 'top 90%', end: 'top 35%', scrub: 0.4 } })

  // El camión llega vacío y frena. Después empieza la carga (useDemo, en Sale.jsx)
  const truck = $('[data-truck]')
  if (truck) {
    const arrive = { duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.d6-load-road', start: 'top 75%', once: true } }
    gsap.from(truck, { x: -560, ...arrive })
    gsap.from(inside(truck, '[data-wheel]'), { rotation: -1180, transformOrigin: '50% 50%', ...arrive })
  }

  const drift = $('[data-drift]')
  if (drift) gsap.fromTo(drift, { y: full ? 90 : 24 }, { y: full ? -50 : -12, ease: 'none', scrollTrigger: { trigger: drift.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })

  const timeline = $('[data-timeline]')
  if (timeline) gsap.fromTo(timeline, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: timeline, start: 'top 92%', once: true } })

  // ── El recorrido del lote ──────────────────────────────────────────────────
  const steps = $$('[data-lot-step]')
  const play = (step) => {
    // El peso sube a la par de las tulas que van cayendo
    inside(step, '[data-num]').forEach((el) => count(el, { overwrite: true, duration: step.querySelector('[data-scale]') ? 1.9 : 1.1 }))
    const from = (selector, a, b) => {
      const targets = inside(step, selector)
      if (targets.length) gsap.fromTo(targets, a, { ...b, overwrite: true })
    }
    if (step.querySelector('[data-scale]')) stack.play()
    from('[data-row]', { scaleX: 0 }, { scaleX: 1, stagger: 0.07, duration: 0.8 })
    from('[data-arc]', { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.1 })
  }

  if (full && steps.length) {
    let current = -1
    const show = (i) => {
      if (i === current) return
      steps.forEach((s, k) => {
        s.dataset.active = k === i
        s.dataset.done = k < i
      })
      current = i
      play(steps[i])
    }
    gsap.fromTo($$('[data-lot-fill]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1, stagger: 1, scrollTrigger: { trigger: '.d6-lot', start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
    // El paso sale siempre de la posición real: al llegar saltando, onEnter y
    // onUpdate se disparan juntos y deben coincidir.
    const locate = () => {
      const box = $('.d6-lot').getBoundingClientRect()
      const progress = -box.top / (box.height - window.innerHeight)
      show(gsap.utils.clamp(0, steps.length - 1, Math.floor(progress * steps.length)))
    }
    $$('[data-lot-go]').forEach((button) =>
      on(button, 'click', () => {
        const box = $('.d6-lot').getBoundingClientRect()
        const step = (Number(button.dataset.lotGo) + 0.5) / steps.length
        scrollToTarget(window.scrollY + box.top + step * (box.height - window.innerHeight))
      }),
    )
    ScrollTrigger.create({
      trigger: '.d6-lot',
      start: 'top 40%',
      end: 'bottom bottom',
      onEnter: locate,
      onUpdate: locate,
      onRefresh: (self) => self.progress > 0 && locate(),
    })
  } else {
    steps.forEach((step) => ScrollTrigger.create({ trigger: step.querySelector('.d6-lot-screen'), start: 'top 75%', once: true, onEnter: () => play(step) }))
  }

  return () => {
    finals.forEach((text, el) => (el.textContent = text))
    steps.forEach((s, k) => {
      s.dataset.active = k === 0
      delete s.dataset.done
    })
    delete header.dataset.solid
  }
}
