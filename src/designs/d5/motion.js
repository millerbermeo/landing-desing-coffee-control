import { ScrollTrigger, SplitText, gsap, revealBatch, riseLines, scrollToTarget } from '../../motion/engine.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Ruta": precisión. Nada se mueve sin razón: el grano marca dónde
// estás, las cifras cuentan, el texto se enciende al leerlo y los botones ceden
// hacia el cursor.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ root, $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'
  const cleanups = []

  // ── Entrada: el grano rueda y deja la línea de puntos ──────────────────────
  riseLines($('[data-hero-title]'), { scroll: false, delay: delay + 0.05 })
  const route = $('[data-hero-route]')
  const beanEl = $('[data-hero-bean]')
  const far = () => route.offsetWidth - beanEl.offsetWidth
  gsap
    .timeline({ delay })
    .from(beanEl, { x: () => -far(), duration: 0.8, ease: 'power2.inOut' }, 0.3)
    .from(beanEl.firstElementChild, { rotation: -720, duration: 0.8, ease: 'power2.inOut' }, 0.3)
    .from($('[data-hero-dots]'), { clipPath: 'inset(0 100% 0 0)', duration: 0.8, ease: 'power2.inOut' }, 0.3)
    .from($$('[data-hero-art]'), { opacity: 0, y: 60, scale: 0.94, duration: 0.8 }, 0.35)
    .from($$('[data-hero-fade]'), { opacity: 0, y: 24, stagger: 0.08 }, 0.5)

  // ── Revelados ──────────────────────────────────────────────────────────────
  $$('[data-rise]').forEach((el) => riseLines(el))
  revealBatch($$('[data-fade]'), { y: 28 })

  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count)
    const n = { v: 0 }
    const paint = () => {
      el.textContent = Math.round(n.v)
    }
    // La cifra ocupa su ancho final desde el principio
    gsap.set(el, { display: 'inline-block', minWidth: el.offsetWidth, textAlign: 'right' })
    paint()
    if (full && to === 100) {
      gsap.to(n, { v: to, ease: 'none', onUpdate: paint, scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 22%', scrub: 0.4 } })
    } else {
      gsap.to(n, { v: to, duration: 0.8, ease: 'power2.out', onUpdate: paint, scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
    }
    cleanups.push(() => {
      el.textContent = to
    })
  })

  const words = $('[data-words]')
  if (words) {
    SplitText.create(words, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          opacity: 0.16,
          stagger: 0.1,
          duration: 0.4,
          ease: 'none',
          scrollTrigger: { trigger: words, start: 'top 82%', end: full ? 'bottom 62%' : 'bottom 75%', scrub: 0.3 },
        }),
    })
  }

  const film = $('[data-film]')
  if (film) {
    gsap.from(film, { scale: full ? 0.62 : 0.88, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: film, start: 'top 95%', end: 'top 18%', scrub: 0.4 } })
  }
  const soft = $('[data-soft]')
  if (soft) gsap.from(soft, { x: full ? -110 : 0, y: full ? 0 : 50, opacity: 0, duration: 0.8, scrollTrigger: { trigger: soft, start: 'top 75%', once: true } })
  if (full) gsap.from($('[data-timeline]'), { x: () => window.innerWidth * 0.3, opacity: 0, ease: 'none', scrollTrigger: { trigger: $('[data-timeline]'), start: 'top bottom', end: 'top 60%', scrub: 0.5 } })

  // ── Teléfono: los dígitos caen uno tras otro ───────────────────────────────
  const phone = $('[data-phone]')
  if (phone) {
    const digits = $$('[data-digit]')
    gsap.from(digits, { yPercent: 60, opacity: 0, stagger: 0.03, duration: 0.6, scrollTrigger: { trigger: phone, start: 'top 90%', once: true } })
    if (hover) {
      const wave = gsap.timeline({ paused: true }).to(digits, { keyframes: { y: [0, -16, 0] }, duration: 0.45, ease: 'power1.inOut', stagger: 0.025 })
      on(phone, 'pointerenter', () => wave.play(0))
    }
  }

  // ── Cabecera: se aparta al bajar ───────────────────────────────────────────
  const header = $('[data-header]')
  let hidden = false
  const setHeader = (hide) => {
    if (hide === hidden) return
    hidden = hide
    gsap.to(header, { yPercent: hide ? -101 : 0, duration: 0.45, overwrite: true })
  }
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => setHeader(self.direction === 1 && self.scroll() > 140 && header.dataset.open !== 'true'),
  })
  on(header, 'focusin', () => setHeader(false))

  if (full) {
    tour()
    drift()
    routeRail()
  }
  if (full && hover) {
    magnets()
    cursor()
  }
  return () => cleanups.forEach((fn) => fn())

  // ── Características: seis paradas ──────────────────────────────────────────
  function tour() {
    const section = $('.d5-tour')
    if (!section) return
    const panels = $$('[data-panel]')
    const stops = $$('[data-stop]')
    const bean = $('[data-tour-bean]')
    const last = panels.length - 1
    let current = -1

    const parts = panels.map((p) => ({
      img: p.querySelector('[data-panel-img]'),
      text: [p.querySelector('[data-panel-title]'), p.querySelector('[data-panel-body]')],
    }))

    const show = (i, instant = false) => {
      if (i === current) return
      const dir = i > current ? 1 : -1
      const duration = instant ? 0 : 0.6
      parts.forEach(({ img, text }, k) => {
        if (k === i) {
          gsap.fromTo(img, { opacity: 0, scale: 0.7, rotation: dir * 24 }, { opacity: 1, scale: 1, rotation: 0, duration, overwrite: true })
          gsap.fromTo(text, { opacity: 0, x: dir * 90 }, { opacity: 1, x: 0, duration, stagger: instant ? 0 : 0.07, overwrite: true })
        } else {
          gsap.to([img, ...text], { opacity: 0, duration: k === current && !instant ? 0.2 : 0, overwrite: true })
        }
        stops[k].dataset.active = k === i
      })
      const x = () => stops[i].offsetWidth * i
      gsap.to(bean, { x, duration, ease: 'power3.inOut', overwrite: true })
      gsap.to(bean.firstElementChild, { rotation: i * 360, duration, ease: 'power3.inOut', overwrite: true })
      current = i
    }
    show(0, true)

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => show(Math.min(last, Math.floor(self.progress * panels.length))),
      onRefresh: () => gsap.set(bean, { x: stops[Math.max(0, current)].offsetWidth * Math.max(0, current) }),
    })
    stops.forEach((stop, i) => on(stop, 'click', () => scrollToTarget(st.start + ((st.end - st.start) * (i + 0.5)) / panels.length)))
  }

  function drift() {
    $$('[data-drift]').forEach((el, i) =>
      gsap.fromTo(
        el,
        { y: () => window.innerHeight * (0.12 + (i % 2) * 0.12) },
        { y: () => window.innerHeight * -(0.12 + (i % 2) * 0.12), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } },
      ),
    )
  }

  // ── La ruta de la derecha ──────────────────────────────────────────────────
  function routeRail() {
    const bean = $('[data-route-bean]')
    if (!bean) return
    $$('[data-route-stop]').forEach((stop, i) => {
      const go = () => {
        gsap.to(bean, { y: i * 44, duration: 0.6, ease: 'power3.inOut', overwrite: true })
        gsap.to(bean.firstElementChild, { rotation: i * 180, duration: 0.6, ease: 'power3.inOut', overwrite: true })
      }
      ScrollTrigger.create({ trigger: `#${stop.dataset.routeStop}`, start: 'top 50%', end: 'bottom 50%', onToggle: (self) => self.isActive && go() })
    })
  }

  // ── Botones magnéticos ─────────────────────────────────────────────────────
  function magnets() {
    $$('[data-magnet]').forEach((el) => {
      const label = el.querySelector('span')
      const move = [el, label].map((t) => [gsap.quickTo(t, 'x', { duration: 0.5 }), gsap.quickTo(t, 'y', { duration: 0.5 })])
      on(el, 'pointermove', (e) => {
        const b = el.getBoundingClientRect()
        const dx = e.clientX - (b.left + b.width / 2)
        const dy = e.clientY - (b.top + b.height / 2)
        move[0][0](dx * 0.28)
        move[0][1](dy * 0.4)
        move[1][0](dx * 0.1)
        move[1][1](dy * 0.16)
      })
      on(el, 'pointerleave', () => move.flat().forEach((to) => to(0)))
    })
  }

  // ── Cursor de grano ────────────────────────────────────────────────────────
  // La posición es exacta, sin retraso; solo el giro y el tamaño se suavizan.
  function cursor() {
    const el = $('[data-cursor-bean]')
    const svg = el.firstElementChild
    const setX = gsap.quickSetter(el, 'x', 'px')
    const setY = gsap.quickSetter(el, 'y', 'px')
    const turn = gsap.quickTo(svg, 'rotation', { duration: 0.5 })
    let angle = 25
    let px = 0
    let state = ''
    gsap.set(svg, { rotation: angle, transformOrigin: '50% 50%' })
    const become = (next) => {
      if (next === state) return
      state = next
      gsap.to(svg, { scale: next === 'link' ? 0.55 : next === 'off' ? 0 : 1, duration: 0.3, overwrite: 'auto' })
      root.dataset.cursor = next === 'off' ? '' : 'bean'
    }
    on(window, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse') return
      setX(e.clientX)
      setY(e.clientY)
      gsap.set(el, { visibility: 'visible' })
      angle += Math.max(-24, Math.min(24, e.clientX - px))
      px = e.clientX
      turn(angle)
      const target = e.target instanceof Element ? e.target : null
      const inside = target && root.contains(target) && !target.closest('iframe')
      become(!inside ? 'off' : target.closest('a, button, label') ? 'link' : 'free')
    })
    on(window, 'pointerdown', () => gsap.to(el, { scale: 0.75, duration: 0.2 }))
    on(window, 'pointerup', () => gsap.to(el, { scale: 1, duration: 0.3 }))
    on(document.documentElement, 'pointerleave', () => become('off'))
    cleanups.push(() => delete root.dataset.cursor)
  }
}
