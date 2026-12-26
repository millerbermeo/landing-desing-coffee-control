import { ScrollTrigger, SplitText, gsap, revealBatch, riseLines, scrollToTarget } from '../../motion/engine.js'
import { ripeness } from './three/ripeness.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Cosecha": todo está atado al scroll. Las escenas fijas solo
// existen en modo "full"; en "lite" quedan la entrada, los revelados y un
// parallax corto. Solo se animan transform y opacity.
// ─────────────────────────────────────────────────────────────────────────────

// Pantallas donde la portada queda fija (igual que en styles.css)
const COVER = '(min-aspect-ratio: 4/5)'

export default function setup({ root, $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'

  const cover = gsap.matchMedia()
  progress()
  entrance({ $, $$, delay })
  if ($('[data-hero-art]')) {
    if (full) {
      cover.add({ fixed: COVER, free: 'not all and (min-aspect-ratio: 4/5)' }, (ctx) => {
        if (ctx.conditions.fixed) coverScene({ $ })
        ripen({ trigger: '.d1-hero', start: 'top top+=68', end: ctx.conditions.fixed ? 'bottom bottom' : 'bottom 45%' })
      })
    } else ripen({ trigger: $('[data-cherry]'), start: 0, end: 'top 40' })
  } else ripen({ trigger: root, start: 'top top', end: 'bottom bottom' })
  if (full && $('[data-wheel]')) wheelScene({ $, $$, on })
  if (hover) pointer({ root, on })

  // La cabecera gana sombra al despegarse del borde
  ScrollTrigger.create({ start: 60, end: 'max', toggleClass: { targets: $('[data-head]'), className: 'is-scrolled' } })

  // La cifra de reportes cuenta al llegar
  $$('[data-count]').forEach((el) =>
    gsap.from(el, { textContent: 0, duration: 1.4, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
  )

  // ── Revelados ──────────────────────────────────────────────────────────────
  $$('[data-rise]').forEach((el) => el.offsetParent && riseLines(el))
  revealBatch($$('[data-fade]'))
  $$('[data-pop]').forEach((el) =>
    gsap.from(el, { scale: 0, duration: 0.8, ease: 'back.out(1.4)', scrollTrigger: { trigger: el, start: 'top 80%', once: true } }),
  )

  // ── Parallax ───────────────────────────────────────────────────────────────
  $$('[data-float]').forEach((el) =>
    gsap.fromTo(el, { y: full ? 36 : 16 }, { y: full ? -36 : -16, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } }),
  )
  $$('[data-inner]').forEach((el) =>
    gsap.fromTo(el, { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } }),
  )
  if (full) {
    $$('[data-drift]').forEach((el) => {
      const pace = Number(el.dataset.drift)
      gsap.fromTo(el, { y: 90 * pace }, { y: -90 * pace, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
    })
    $$('[data-map], [data-burlap]').forEach((el) =>
      gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } }),
    )
  }

  // ── Planes: la hoja que queda debajo se aleja un poco ──────────────────────
  $$('[data-sheet]').forEach((sheet, i, all) => {
    if (!full) return
    gsap.from(sheet.querySelectorAll('[data-coverage] > span'), {
      scaleY: 0,
      duration: 0.5,
      stagger: 0.014,
      scrollTrigger: { trigger: sheet, start: 'top 60%', once: true },
    })
    const next = all[i + 1]
    if (next && window.innerHeight >= 720) {
      gsap.to(sheet, {
        scale: 1 - (all.length - 1 - i) * 0.025,
        ease: 'none',
        scrollTrigger: { trigger: next.parentElement, start: 'top bottom', end: 'top 30%', scrub: true },
      })
    }
  })

  // ── Futuro ─────────────────────────────────────────────────────────────────
  const band = $('[data-band]')
  if (band) {
    gsap.from(band, {
      scaleX: full ? 0.82 : 0.92,
      scaleY: 0.94,
      ease: 'none',
      scrollTrigger: { trigger: band.parentElement, start: 'top bottom', end: 'top 20%', scrub: true },
    })
  }
  $$('[data-words]').forEach((el) =>
    SplitText.create(el, {
      type: 'words',
      aria: 'none',
      autoSplit: true,
      onSplit: (self) =>
        // Palabra por palabra, pero de una vez: listo en 0.8 s
        gsap.from(self.words, { opacity: 0, duration: 0.3, ease: 'none', stagger: { amount: 0.5 }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
    }),
  )

  // ── Video ──────────────────────────────────────────────────────────────────
  const zoom = $('[data-zoom]')
  if (zoom) {
    gsap.from(zoom, {
      scale: full ? 0.82 : 0.92,
      y: full ? 48 : 24,
      ease: 'none',
      scrollTrigger: { trigger: zoom, start: 'top bottom', end: 'top 22%', scrub: true },
    })
  }

  // ── Teléfono: suena al llegar y al pasar el cursor ─────────────────────────
  const ring = $('[data-ring]')
  if (ring) {
    const shake = gsap
      .timeline({ paused: true })
      .to(ring, { keyframes: { rotation: [0, -7, 6, -5, 4, -2, 0] }, duration: 0.7, ease: 'none' })
    gsap.from(ring, {
      yPercent: 40,
      opacity: 0,
      scrollTrigger: { trigger: ring, start: 'top 85%', once: true },
      onComplete: () => shake.restart(),
    })
    if (hover) on($('[data-phone]'), 'pointerenter', () => shake.restart())
  }

  // ── Contacto: las dos tarjetas llegan inclinadas y se asientan ─────────────
  $$('[data-card]').forEach((card, i) => {
    if (full) {
      gsap.from(card, {
        y: 160 + i * 90,
        rotation: i ? 5 : -5,
        ease: 'none',
        scrollTrigger: { trigger: card.parentElement, start: 'top bottom', end: 'top 25%', scrub: 0.6 },
      })
    } else {
      gsap.from(card, { y: 48, opacity: 0, scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
    }
  })

  // ── Pie: el recorrido del café se descubre de izquierda a derecha ──────────
  $$('[data-walk]').forEach((walk) => {
    if (!walk.offsetParent) return
    const st = { trigger: walk, start: 'top 95%', endTrigger: root, end: 'bottom bottom', scrub: 0.4 }
    gsap.from(walk, { xPercent: -100, ease: 'none', scrollTrigger: st })
    gsap.from(walk.querySelector('[data-walk-img]'), { xPercent: 100, ease: 'none', scrollTrigger: st })
  })

  return () => cover.revert()

  // ── Funciones ──────────────────────────────────────────────────────────────

  function progress() {
    const bean = $('[data-track-bean]')
    // Arriba del todo no hay avance que mostrar: el grano aparece al empezar
    gsap.fromTo(bean, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, scrollTrigger: { start: 40, end: 'max', toggleActions: 'play none none reverse' } })
    const travel = () => bean.parentElement.offsetWidth - bean.offsetWidth
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.3, invalidateOnRefresh: true },
    })
    tl.to($('[data-track-fill]'), { scaleX: 1, duration: 1 }, 0)
    tl.to(bean, { x: travel, duration: 1 }, 0)
    tl.to(bean, { rotation: 1440, duration: 1 }, 0)
  }

  // La cereza del hero y el grano de la barra maduran a la vez. En Contacto, que
  // no tiene cereza, el grano madura a lo largo de la página.
  function ripen(range) {
    const stages = $$('[data-ripe]')
    ripeness.ripe = 0
    const names = $$('[data-gauge-stage]')
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { ...range, scrub: 0.3, invalidateOnRefresh: true },
      onUpdate: () => {
        const now = Math.min(names.length - 1, Math.floor(ripeness.ripe * names.length * 1.6))
        names.forEach((el, i) => el.classList.toggle('is-on', i === now))
      },
    })
    tl.to(ripeness, { ripe: 1, duration: 1 }, 0)
    stages.slice(1).forEach((stage, i) => tl.to(stage, { opacity: 1, duration: 0.1 }, (i + 1) / stages.length))
  }
}

/** Entrada del hero: la guirnalda cae, los renglones suben, la ilustración llega. */
function entrance({ $, $$, delay }) {
  const tl = gsap.timeline({ delay })
  tl.from($$('[data-garland-drop]'), { yPercent: -100, duration: 0.8 }, 0)
  tl.from($$('[data-hero-line]'), { yPercent: 125, duration: 0.8, ease: 'power4.out', stagger: 0.1 }, 0.15)
  const eyebrow = $('[data-hero-eyebrow]')
  // Solo opacidad: su posición la lleva la portada (coverScene) y dos
  // animaciones sobre la misma transformación la dejan a medio camino.
  if (eyebrow) tl.from(eyebrow, { opacity: 0, duration: 0.6 }, 0.3)
  const cta = $('[data-hero-cta]')
  if (cta) tl.from([...cta.children], { opacity: 0, y: 24, duration: 0.6, stagger: 0.08 }, 0.5)
  const art = $('[data-hero-art-in]')
  if (art) tl.from(art, { opacity: 0, y: 120, duration: 0.8 }, 0.4)
  const beans = $('[data-beans] > *')
  if (beans) tl.from(beans, { opacity: 0, duration: 1.2 }, 0.6)
  const cherry = $('[data-cherry-in]')
  if (cherry) tl.from(cherry, { opacity: 0, yPercent: -60, duration: 0.9, ease: 'back.out(1.3)' }, 0.5)
}

/** Con cursor: los botones se dejan atraer y las tarjetas se inclinan. */
function pointer({ root, on }) {
  let button = null
  let card = null
  const release = (el, props) => props.forEach((p) => el?.style.removeProperty(p))
  const BTN = ['--mx', '--my']
  const CARD = ['--rx', '--ry', '--px', '--py']
  const offset = (e, el) => {
    const r = el.getBoundingClientRect()
    return [(e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5]
  }
  on(root, 'pointermove', (e) => {
    const b = e.target.closest('.d1-btn')
    if (b !== button) release(button, BTN)
    button = b
    if (b) {
      const [x, y] = offset(e, b)
      b.style.setProperty('--mx', `${(x * 8).toFixed(1)}px`)
      b.style.setProperty('--my', `${(y * 6).toFixed(1)}px`)
    }
    const c = e.target.closest('[data-tilt]')
    if (c !== card) release(card, CARD)
    card = c
    if (c) {
      const [x, y] = offset(e, c)
      c.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
      c.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`)
      c.style.setProperty('--px', `${((x + 0.5) * 100).toFixed(1)}%`)
      c.style.setProperty('--py', `${((y + 0.5) * 100).toFixed(1)}%`)
    }
  })
  on(root, 'pointerleave', () => {
    release(button, BTN)
    release(card, CARD)
  })
}

// Posición de un nodo dentro del escenario sin contar transformaciones.
function place(el, stage) {
  let x = 0
  let y = 0
  for (let n = el; n && n !== stage; n = n.offsetParent) {
    x += n.offsetLeft
    y += n.offsetTop
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

/** Portada: de titular centrado a composición de dos columnas. */
function coverScene({ $ }) {
  const stage = $('[data-hero-stage]')
  const head = $('[data-hero-head]')
  const cta = $('[data-hero-cta]')
  const art = $('[data-hero-art]')
  const body = $('[data-hero-body]')

  const garland = () => $('[data-garland-drop]').offsetHeight
  const size = () => Math.min((stage.offsetWidth * 0.8) / head.offsetWidth, (stage.offsetHeight * 0.42) / head.offsetHeight)
  const top = () => garland() * 0.98
  const centerX = (el, scale = 1) => {
    const p = place(el, stage)
    return (stage.offsetWidth - p.w * scale) / 2 - p.x
  }
  const ctaTop = () => top() + head.offsetHeight * size() + 22

  const tl = gsap.timeline({
    defaults: { ease: 'power1.inOut', duration: 1, immediateRender: true },
    scrollTrigger: {
      trigger: stage.parentElement,
      start: () => `top ${stage.offsetTop + parseFloat(getComputedStyle(stage).top || 0)}`,
      end: 'bottom bottom',
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  })
  // Dentro del titular, rótulo y renglones arrancan centrados. Los renglones se
  // mueven por su máscara: el renglón ya lo anima la entrada (entrance).
  head.querySelectorAll('[data-hero-eyebrow], [data-hero-line]').forEach((el) => {
    const target = el.matches('[data-hero-line]') ? el.parentElement : el
    tl.fromTo(target, { x: () => (head.offsetWidth - el.offsetWidth) / 2 }, { x: 0, duration: 0.72 }, 0)
  })
  tl.fromTo(head, { x: () => centerX(head, size()), y: () => top() - place(head, stage).y, scale: size }, { x: 0, y: 0, scale: 1, duration: 0.72 }, 0)
  tl.fromTo(cta, { x: () => centerX(cta), y: () => ctaTop() - place(cta, stage).y }, { x: 0, y: 0, duration: 0.72 }, 0)
  tl.fromTo(
    art,
    { x: () => centerX(art), y: () => ctaTop() + 92 - place(art, stage).y, scale: 0.92 },
    { x: 0, y: 0, scale: 1, duration: 0.86 },
    0.14, // sale después del titular para no cruzarse con él
  )
  tl.fromTo(body, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.6)
  // La cereza se aparta hacia la esquina cuando llega la ilustración
  tl.fromTo($('[data-cherry]'), { x: 0, y: () => stage.offsetHeight * 0.13, scale: 1 }, { x: () => window.innerWidth * 0.02, y: () => window.innerWidth * -0.05, scale: 0.5, duration: 0.8 }, 0.1)
  tl.to($('[data-beans]'), { autoAlpha: 0, y: -120, duration: 0.45, ease: 'none', immediateRender: false }, 0.05)
  tl.to($('[data-gauge]'), { autoAlpha: 0, duration: 0.25, ease: 'none', immediateRender: false }, 0.08)
  tl.fromTo($('[data-garland]'), { yPercent: 0, scale: 1 }, { yPercent: -34, scale: 1.16 }, 0)
  tl.to({}, { duration: 0.3 }) // un respiro antes de soltar la escena
}

/** La rueda: una sexta parte de vuelta por característica. */
function wheelScene({ $, $$, on }) {
  const wheel = $('[data-wheel]')
  const photos = $$('[data-wheel-img]')
  const steps = $$('[data-step]').map((el) => ({
    title: el.querySelector('[data-step-title]'),
    body: el.querySelector('[data-step-body]'),
    num: el.querySelector('[data-step-num]'),
    el,
  }))
  const tabs = $$('[data-index]')
  const fills = $$('[data-index-fill]')
  const step = 360 / steps.length

  const rest = { scale: 0.62, opacity: 0.45 }

  gsap.set(photos.slice(1), rest)
  gsap.set(steps.slice(1).map((s) => s.title), { yPercent: 135 })
  gsap.set(steps.slice(1).map((s) => s.body), { opacity: 0, y: 24 })
  gsap.set(steps.slice(1).map((s) => s.num), { opacity: 0 })
  gsap.set(fills, { scaleX: 0 })

  const scene = wheel.closest('.d1-wheel-scene')
  gsap.from($('[data-wheel-disc]'), { scale: 0, duration: 0.8, scrollTrigger: { trigger: scene, start: 'top 55%', once: true } })

  // El scroll elige la parada y el cambio corre completo: el texto nunca se
  // queda a medio camino.
  let current = 0
  const show = (i) => {
    if (i === current) return
    const up = i > current ? 1 : -1
    current = i
    tabs.forEach((tab, k) => (k === i ? tab.setAttribute('aria-current', 'step') : tab.removeAttribute('aria-current')))
    steps.forEach((s, k) => (s.el.style.zIndex = k === i ? 1 : 0))
    steps.forEach((s, k) => gsap.to(s.num, { opacity: k === i ? 1 : 0, duration: 0.25, delay: k === i ? 0.15 : 0, overwrite: true }))
    const turn = { duration: 0.8, ease: 'power3.out', overwrite: true }
    gsap.to(wheel, { rotation: step * i, ...turn })
    photos.forEach((photo, k) => gsap.to(photo, { rotation: -step * i, ...(k === i ? { scale: 1, opacity: 1 } : rest), ...turn }))
    steps.forEach((s, k) => {
      if (k === i) {
        gsap.fromTo(s.title, { yPercent: 135 * up }, { yPercent: 0, duration: 0.5, ease: 'power3.out', delay: 0.12, overwrite: true })
        gsap.fromTo(s.body, { opacity: 0, y: 24 * up }, { opacity: 1, y: 0, duration: 0.4, delay: 0.18, overwrite: true })
      } else {
        gsap.to(s.title, { yPercent: -135 * up, duration: 0.25, ease: 'power2.in', overwrite: true })
        gsap.to(s.body, { opacity: 0, duration: 0.2, overwrite: true })
      }
    })
  }
  const st = ScrollTrigger.create({
    trigger: scene,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const at = self.progress * steps.length
      show(Math.min(steps.length - 1, Math.floor(at)))
      fills.forEach((fill, k) => gsap.set(fill, { scaleX: Math.min(1, Math.max(0, at - k)) }))
    },
  })
  // El índice salta a su parada
  tabs.forEach((tab, i) => on(tab, 'click', () => scrollToTarget(st.start + ((i + 0.5) / steps.length) * (st.end - st.start))))
}
