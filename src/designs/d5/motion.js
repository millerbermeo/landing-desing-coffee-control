import { ScrollTrigger, SplitText, gsap, revealBatch, riseLines, scrollToTarget } from '../../motion/engine.js'
import { trip } from './three/trip.js'

const clamp01 = gsap.utils.clamp(0, 1)
const mix = gsap.utils.interpolate
// Avance suave entre dos marcas
const glide = (n, a, b) => {
  const t = clamp01((n - a) / (b - a))
  return t * t * (3 - 2 * t)
}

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
  const start = { t: 0 }
  gsap
    .timeline({ delay })
    .to(start, { t: 1, duration: 0.8, ease: 'power2.inOut' }, 0.3)
    .from($('[data-hero-dots]'), { xPercent: -100, duration: 0.8, ease: 'power2.inOut' }, 0.3)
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

  // Las seis etapas se encienden al mismo paso que la cifra
  const stages = $('[data-stages]')
  if (stages) {
    const items = [...stages.children]
    const light = (p) => items.forEach((li, i) => (li.dataset.on = p * items.length > i + 0.15))
    light(0)
    ScrollTrigger.create({
      trigger: stages,
      start: full ? 'top 102%' : 'top 90%',
      end: full ? 'top 58%' : 'top 45%',
      onUpdate: (self) => light(self.progress),
      onRefresh: (self) => light(self.progress),
    })
    cleanups.push(() => items.forEach((li) => (li.dataset.on = true)))
  }

  const words = $('[data-words]')
  if (words) {
    SplitText.create(words, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, { opacity: 0, duration: 0.3, ease: 'none', stagger: { amount: 0.5 }, scrollTrigger: { trigger: words, start: 'top 92%', once: true } }),
    })
  }

  const film = $('[data-film]')
  if (film) {
    gsap.from(film, { scale: full ? 0.82 : 0.92, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: film, start: 'top 95%', end: 'top 18%', scrub: 0.4 } })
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
    onUpdate: (self) => {
      header.dataset.scrolled = self.scroll() > 8
      setHeader(self.direction === 1 && self.scroll() > 140 && header.dataset.open !== 'true')
    },
  })
  cleanups.push(() => delete header.dataset.scrolled)
  on(header, 'focusin', () => setHeader(false))

  if (full) {
    tour()
    drift()
  }
  travel()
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
    const last = panels.length - 1
    let current = -1

    const parts = panels.map((p) => ({
      img: p.querySelector('[data-panel-img]'),
      text: ['index', 'title', 'body', 'facts'].map((k) => p.querySelector(`[data-panel-${k}]`)),
    }))

    const show = (i, instant = false) => {
      if (i === current) return
      const dir = i > current ? 1 : -1
      const duration = instant ? 0 : 0.6
      parts.forEach(({ img, text }, k) => {
        if (k === i) {
          gsap.fromTo(img, { opacity: 0, scale: 0.7, rotation: dir * 24 }, { opacity: 1, scale: 1, rotation: 0, duration, overwrite: true })
          gsap.fromTo(text, { opacity: 0, x: dir * 90 }, { opacity: 1, x: 0, duration, stagger: instant ? 0 : 0.05, overwrite: true })
        } else {
          gsap.to([img, ...text], { opacity: 0, duration: k === current && !instant ? 0.2 : 0, overwrite: true })
        }
        stops[k].dataset.active = k === i
      })
      current = i
    }
    show(0, true)

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => show(Math.min(last, Math.floor(self.progress * panels.length))),
    })
    stops.forEach((stop, i) => on(stop, 'click', () => scrollToTarget(st.start + ((st.end - st.start) * (i + 0.5)) / panels.length)))
  }

  function drift() {
    $$('[data-drift]').forEach((el, i) =>
      gsap.fromTo(
        el,
        { y: () => window.innerHeight * (0.05 + (i % 2) * 0.05) },
        { y: () => window.innerHeight * -(0.05 + (i % 2) * 0.05), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } },
      ),
    )
  }

  // ── El viaje del grano ─────────────────────────────────────────────────────
  // Un solo grano: sale por la línea del titular, dobla hacia la ruta lateral,
  // baja a la línea de las características y vuelve a la ruta hasta el final.
  // Todo sale de la posición del scroll, así que ir y volver da lo mismo.
  function travel() {
    const bean = $('[data-traveler]')
    const line = $('[data-hero-route]')
    const nav = $('[data-route]')
    const margin = $('[data-margin]')
    const section = full ? $('.d5-tour') : null
    const at = {}

    const measure = () => {
      const y0 = window.scrollY
      const vh = window.innerHeight
      const hero = line.getBoundingClientRect()
      at.vh = vh
      at.hero = { from: hero.left + 18, to: hero.right - 22, y: hero.top + y0 + hero.height / 2, scale: window.innerWidth < 1024 ? 0.58 : 0.72 }
      const rail = nav?.getBoundingClientRect()
      const side = margin?.getBoundingClientRect()
      at.rail = null
      if (rail?.width) {
        // La parada cambia cuando la sección cruza el centro de la pantalla
        const tops = $$('[data-route-stop]').map((s) => $(`#${s.dataset.routeStop}`).getBoundingClientRect().top + y0 - vh / 2)
        at.rail = { x: rail.left + rail.width / 2, y: rail.top + 22, step: 44, scale: 0.56, tops }
      } else if (side?.height) {
        at.rail = { x: side.left + side.width / 2, y: side.top, length: side.height, scale: 0.32 }
      }
      at.fill = $('[data-tour-fill]')
      at.tour = null
      if (section) {
        const box = section.getBoundingClientRect()
        const row = $('[data-tour-line]').getBoundingClientRect()
        const frame = section.firstElementChild.getBoundingClientRect()
        at.tour = { top: box.top + y0, bottom: box.bottom + y0, x: row.left + 5, y: row.top - frame.top + 22, step: row.width / 6 }
      }
      last = ''
    }

    // Lugar en la ruta lateral: descansa en la parada y rueda al cambiar de sección
    const onRail = (y) => {
      const { rail, vh } = at
      if (rail.length) {
        const run = clamp01(y / Math.max(1, ScrollTrigger.maxScroll(window))) * rail.length
        return { y: rail.y + run, turns: run / 46 }
      }
      let p = 0
      for (let i = 1; i < rail.tops.length; i += 1) p += glide(y, rail.tops[i] - vh * 0.22, rail.tops[i] + vh * 0.22)
      return { y: rail.y + p * rail.step, turns: p }
    }

    let last = ''
    const place = () => {
      const y = window.scrollY
      const key = `${y}|${start.t}`
      if (key === last) return
      last = key
      const { hero, rail, tour, vh } = at
      let px = mix(hero.from, hero.to, start.t)
      let py = hero.y - y
      let { scale } = hero
      let turns = start.t * 6
      let lean = 0
      if (rail) {
        // Dobla la esquina: primero de lado, luego hacia abajo
        const out = y / Math.min(vh * 0.6, hero.y)
        const stop = onRail(y)
        px = mix(px, rail.x, glide(out, 0, 0.6))
        py = mix(py, stop.y, glide(out, 0.15, 1))
        lean = glide(out, 0.2, 0.9)
        scale = mix(scale, rail.scale, glide(out, 0, 0.8))
        turns += stop.turns + glide(out, 0, 1)
      }
      if (tour) {
        const enter = (y - (tour.top - vh)) / vh
        const leave = (y - (tour.bottom - vh)) / vh
        const on = Math.min(clamp01((enter - 0.3) / 0.7), 1 - clamp01(leave / 0.7))
        if (on > 0) {
          const p = clamp01((y - tour.top) / (tour.bottom - tour.top - vh)) * 6
          const i = Math.min(5, Math.floor(p))
          const step = i < 5 ? i + glide(p - i, 0.55, 1) : 5
          if (at.fill) at.fill.style.transform = `scaleX(${step / 5})`
          const frame = Math.max(0, tour.top - y) + Math.min(0, tour.bottom - vh - y)
          px = mix(px, tour.x + step * tour.step, glide(on, 0.3, 1))
          py = Math.min(vh - 40, mix(py, tour.y + frame, glide(on, 0, 0.55)))
          lean *= 1 - glide(on, 0.2, 0.6)
          scale = mix(scale, 0.8, glide(on, 0, 1))
          turns += step * 2 - glide(enter, 0.3, 1) * 3 + glide(leave, 0, 0.7)
        } else {
          if (at.fill) at.fill.style.transform = `scaleX(${leave >= 0.7 ? 1 : 0})`
          if (leave >= 0.7) turns += 8
        }
      }
      gsap.set(bean, { x: px, y: py, scale, visibility: 'visible' })
      at.pos = { x: px, y: py }
      trip.turns = turns
      trip.lean = lean
    }

    // El grano se asoma hacia el cursor
    if (hover) {
      on(window, 'pointermove', (e) => {
        if (!at.pos) return
        trip.lookX = gsap.utils.clamp(-1, 1, (e.clientX - at.pos.x) / 500)
        trip.lookY = gsap.utils.clamp(-1, 1, (e.clientY - at.pos.y) / 400)
      })
      cleanups.push(() => Object.assign(trip, { lookX: 0, lookY: 0 }))
    }

    measure()
    ScrollTrigger.addEventListener('refresh', measure)
    gsap.ticker.add(place)
    cleanups.push(() => {
      ScrollTrigger.removeEventListener('refresh', measure)
      gsap.ticker.remove(place)
      gsap.set(bean, { clearProps: 'all' })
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
