import { ScrollTrigger, SplitText, enterBatch, gsap } from '../../motion/engine.js'
import { look } from './three/look.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Bento": físico y juguetón. Las piezas caen en su sitio de forma
// escalonada, se inclinan en 3D con el cursor y cada característica tiene una
// mini animación que corre solo mientras está a la vista.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ root, $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'
  const cleanups = []

  // ── Entrada escalonada de las piezas ───────────────────────────────────────
  const cells = $$('[data-cell]')
  gsap.set(cells, { opacity: 0, y: full ? 90 : 44, scale: 0.9, rotationX: full ? -14 : 0, transformOrigin: '50% 100%' })
  let first = true
  const placed = { opacity: 1, y: 0, scale: 1, rotationX: 0, overwrite: true, clearProps: 'transform,opacity' }
  enterBatch(cells, {
    start: 'top bottom',
    done: (batch) => gsap.set(batch, placed),
    enter: (batch) => {
      gsap.to(batch, { ...placed, duration: 0.8, ease: 'back.out(1.25)', stagger: 0.07, delay: first ? delay : 0 })
      first = false
    },
  })
  if (full) gsap.from($$('[data-rail]'), { opacity: 0, x: -60, duration: 0.7, ease: 'back.out(1.3)', stagger: 0.07, delay })

  // ── Titular: las palabras saltan a su sitio ────────────────────────────────
  $$('[data-title]').forEach((el) =>
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, { opacity: 0, y: 70, rotation: 7, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.07, delay: delay + 0.25 }),
    }),
  )

  $$('[data-drift]').forEach((el) =>
    gsap.fromTo(el, { yPercent: -4 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }),
  )

  const march = $('[data-march]')
  gsap.from(march, { x: full ? 160 : 40, ease: 'none', scrollTrigger: { trigger: march, start: 'top bottom', end: 'bottom 65%', scrub: 0.5 } })

  // Rótulos de sección: la línea se dibuja al llegar
  $$('p[data-label] > i').forEach((line) =>
    gsap.from(line, { scaleX: 0, transformOrigin: '0 50%', duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: line, start: 'top 90%', once: true } }),
  )

  // Cifra que cuenta desde cero
  $$('[data-count]').forEach((el) => {
    const goal = Number(el.dataset.count)
    const at = { n: 0 }
    gsap.to(at, {
      n: goal,
      duration: 1.4,
      ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(at.n)),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
    cleanups.push(() => (el.textContent = goal))
  })

  minis()
  if (hover && full) {
    tilt()
    magnets()
  }

  // ── Grano de la tarjeta de fique: gira con el scroll y hacia el cursor ─────
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: () => (look.scroll = window.scrollY / 260),
  })
  cleanups.push(() => Object.assign(look, { on: false, scroll: 0 }))

  const card = $('[data-bean-card]')
  if (card && hover) {
    on(window, 'pointermove', (e) => {
      const box = card.getBoundingClientRect()
      look.x = gsap.utils.clamp(-1, 1, (e.clientX - box.left - box.width / 2) / (window.innerWidth / 2))
      look.y = gsap.utils.clamp(-1, 1, (e.clientY - box.top - box.height / 2) / (window.innerHeight / 2))
      look.on = true
    })
    on(document.documentElement, 'pointerleave', () => {
      look.on = false
    })
  }

  const ring = $('[data-ring]')
  if (ring) {
    const shake = gsap.timeline({ paused: true }).to(ring, {
      keyframes: { rotation: [0, -8, 7, -6, 5, -2, 0] },
      duration: 0.7,
      ease: 'none',
    })
    ScrollTrigger.create({ trigger: ring, start: 'top 75%', once: true, onEnter: () => shake.play(0) })
    on(ring.closest('[data-cell]'), 'pointerenter', () => shake.play(0))
    on($('[data-phone]'), 'pointerenter', () => shake.play(0))
  }

  return () => cleanups.forEach((fn) => fn())

  // ── Botones magnéticos ─────────────────────────────────────────────────────
  // Se usa `translate` para no pelear con el `transform` del hover en CSS
  function magnets() {
    $$('[data-magnet]').forEach((el) => {
      on(el, 'pointermove', (e) => {
        const box = el.getBoundingClientRect()
        el.style.translate = `${(e.clientX - box.left - box.width / 2) * 0.16}px ${(e.clientY - box.top - box.height / 2) * 0.22}px`
      })
      on(el, 'pointerleave', () => (el.style.translate = ''))
      cleanups.push(() => (el.style.translate = ''))
    })
  }

  // ── Mini animaciones ───────────────────────────────────────────────────────
  function minis() {
    const build = {
      stack: (el) =>
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.6 })
          .from(el.querySelectorAll('[data-part]'), { y: -150, opacity: 0, rotation: (i) => (i % 2 ? 9 : -9), duration: 0.55, ease: 'bounce.out', stagger: 0.28 })
          .to(el.querySelectorAll('[data-part]'), { x: 46, opacity: 0, duration: 0.35, ease: 'power2.in', stagger: { each: 0.07, from: 'end' } }, '+=1.4'),

      route: (el) => {
        const path = el.querySelector('[data-path]')
        const runner = el.querySelector('[data-runner]')
        const stops = el.querySelectorAll('[data-stop]')
        const labels = el.querySelectorAll('[data-label]')
        const length = path.getTotalLength()
        const at = { p: 0 }
        const place = () => {
          const { x, y } = path.getPointAtLength(at.p * length)
          runner.setAttribute('transform', `translate(${x} ${y}) rotate(${at.p * 540})`)
        }
        const light = (upTo) => labels.forEach((label, i) => (label.dataset.on = i <= upTo))
        gsap.set(stops, { scale: 0, transformOrigin: '50% 50%' })
        place()
        light(-1)
        cleanups.push(() => light(labels.length))
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
        tl.call(light, [-1], 0.01)
        stops.forEach((stop, i) => {
          if (i) tl.to(at, { p: i / (stops.length - 1), duration: 0.75, ease: 'power2.inOut', onUpdate: place }, '+=0.15')
          tl.to(stop, { scale: 1, duration: 0.3, ease: 'back.out(3)' })
          tl.call(light, [i], '<')
        })
        return tl.to(stops, { scale: 0, duration: 0.25 }, '+=0.9')
      },

      gauge: (el) => {
        const needle = el.querySelector('[data-needle]')
        return gsap
          .timeline({ repeat: -1, repeatDelay: 1.4 })
          .set(needle, { rotation: -82, svgOrigin: '100 102' })
          .from(el.querySelectorAll('[data-tick]'), { opacity: 0.15, duration: 0.2, stagger: 0.045 }, 0)
          .to(needle, { rotation: 58, duration: 0.8, ease: 'power2.inOut' }, 0)
          .to(needle, { rotation: 22, duration: 0.45, ease: 'power2.inOut' })
          .to(needle, { rotation: 38, duration: 0.6, ease: 'back.out(3)' })
      },

      seals: (el) =>
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.8 })
          .from(el.querySelectorAll('[data-part]'), { scale: 2.4, opacity: 0, rotation: -30, duration: 0.4, ease: 'power4.in', stagger: 0.32 })
          .to(el.querySelectorAll('[data-part]'), { scale: 0, duration: 0.3, ease: 'back.in(2)', stagger: 0.07 }, '+=1.8'),

      roast: (el) => {
        const spin = el.querySelector('[data-spin]')
        const stages = [...el.querySelectorAll('[data-stage]')]
        const labels = [...el.querySelectorAll('[data-label]')]
        const light = (at) => labels.forEach((label, i) => (label.dataset.on = i === at))
        const tl = gsap.timeline({ repeat: -1 })
        stages.forEach((stage, i) => {
          const to = (i + 1) % stages.length
          tl.to(spin, { rotation: `+=${180}`, scale: 1.1, duration: 0.4, ease: 'power2.in' }, '+=0.8')
          tl.set(stage, { opacity: 0 }).set(stages[to], { opacity: 1 }, '<').call(light, [to], '<')
          tl.to(spin, { rotation: `+=${180}`, scale: 1, duration: 0.5, ease: 'back.out(2)' })
        })
        return tl
      },

      bars: (el) =>
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.2, yoyo: true })
          .from(el.querySelectorAll('[data-part]'), { scaleY: 0.12, duration: 0.6, ease: 'back.out(1.8)', stagger: 0.08 }),
    }

    $$('[data-mini]').forEach((el) => {
      const tl = build[el.dataset.mini]?.(el)
      if (!tl) return
      tl.pause(0)
      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        end: 'bottom 5%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
      if (hover) respond(el, tl)
    })

    const jeep = $('[data-jeep]')
    if (jeep) {
      gsap.fromTo(
        jeep,
        { x: () => -jeep.offsetWidth * 0.2 },
        {
          x: () => jeep.parentElement.offsetWidth - jeep.offsetWidth,
          ease: 'none',
          scrollTrigger: { trigger: jeep.parentElement, start: 'top 95%', end: 'bottom 35%', scrub: 0.6, invalidateOnRefresh: true },
        },
      )
      gsap.to(jeep.firstElementChild, { y: -5, rotation: 1, duration: 0.24, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    }

    const pulse = $('[data-pulse]')
    if (pulse) gsap.to(pulse, { scale: 1.06, duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' })
  }

  // ── Respuesta propia de cada pieza al cursor ───────────────────────────────
  function respond(el, tl) {
    const tile = el.closest('.d3-tile')
    const kind = el.dataset.mini
    if (kind === 'gauge') {
      // La aguja sigue al cursor por toda la pieza
      const needle = el.querySelector('[data-needle]')
      let to = null
      on(tile, 'pointerenter', () => {
        tl.pause()
        gsap.set(el.querySelectorAll('[data-tick]'), { opacity: 1 })
        to = gsap.quickTo(needle, 'rotation', { duration: 0.5, ease: 'back.out(2)' })
      })
      on(tile, 'pointermove', (e) => {
        const box = tile.getBoundingClientRect()
        to?.(gsap.utils.clamp(-82, 82, ((e.clientX - box.left) / box.width - 0.5) * 180))
      })
      on(tile, 'pointerleave', () => {
        to = null
        gsap.killTweensOf(needle)
        tl.restart()
      })
      return
    }
    if (kind === 'bars') {
      // Las barras cercanas al cursor se estiran
      const bars = [...el.querySelectorAll('[data-bar]')]
      on(tile, 'pointermove', (e) => {
        bars.forEach((bar) => {
          const box = bar.parentElement.getBoundingClientRect()
          const near = Math.max(0, 1 - Math.abs(e.clientX - box.left - box.width / 2) / 90)
          gsap.to(bar, { scaleY: 1 + near * 0.3, duration: 0.25, overwrite: true })
        })
      })
      on(tile, 'pointerleave', () => gsap.to(bars, { scaleY: 1, duration: 0.4, overwrite: true }))
      return
    }
    // Las demás aceleran mientras se miran
    on(tile, 'pointerenter', () => tl.timeScale(2.2))
    on(tile, 'pointerleave', () => tl.timeScale(1))
  }

  // ── Inclinación 3D con brillo ──────────────────────────────────────────────
  function tilt() {
    $$('[data-tilt]').forEach((tile) => {
      const shine = tile.querySelector('.d3-glare')
      const glare = shine.firstElementChild
      // Las piezas grandes se inclinan menos: el borde recorre la misma distancia
      const max = gsap.utils.clamp(2.2, 9, 2600 / Math.max(tile.offsetWidth, tile.offsetHeight))
      const rx = gsap.quickTo(tile, 'rotationX', { duration: 0.5 })
      const ry = gsap.quickTo(tile, 'rotationY', { duration: 0.5 })
      const gx = gsap.quickTo(glare, 'x', { duration: 0.35 })
      const gy = gsap.quickTo(glare, 'y', { duration: 0.35 })
      let box = null

      on(tile, 'pointerenter', () => {
        box = tile.parentElement.getBoundingClientRect()
        gsap.to(shine, { opacity: 1, duration: 0.3 })
        gsap.to(tile, { z: 14, duration: 0.4 })
      })
      on(tile, 'pointermove', (e) => {
        box = tile.parentElement.getBoundingClientRect()
        const px = (e.clientX - box.left) / box.width
        const py = (e.clientY - box.top) / box.height
        rx((0.5 - py) * 2 * max)
        ry((px - 0.5) * 2 * max)
        gx(px * box.width)
        gy(py * box.height)
        // Las heredan el brillo del borde, la trama de puntos y el parallax
        tile.style.setProperty('--gx', `${px * 100}%`)
        tile.style.setProperty('--gy', `${py * 100}%`)
        tile.style.setProperty('--px', (px - 0.5).toFixed(3))
        tile.style.setProperty('--py', (py - 0.5).toFixed(3))
      })
      on(tile, 'pointerleave', () => {
        rx(0)
        ry(0)
        tile.style.setProperty('--px', 0)
        tile.style.setProperty('--py', 0)
        gsap.to(tile, { z: 0, duration: 0.5 })
        gsap.to(shine, { opacity: 0, duration: 0.4 })
      })
    })
  }
}
