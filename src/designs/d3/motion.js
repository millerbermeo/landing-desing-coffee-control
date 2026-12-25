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

  minis()
  if (hover && full) tilt()

  // ── Grano de la tarjeta de fique: gira hacia el cursor ─────────────────────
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

  return undefined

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
        const length = path.getTotalLength()
        const at = { p: 0 }
        const place = () => {
          const { x, y } = path.getPointAtLength(at.p * length)
          runner.setAttribute('transform', `translate(${x} ${y}) rotate(${at.p * 540})`)
        }
        gsap.set(stops, { scale: 0, transformOrigin: '50% 50%' })
        place()
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
        stops.forEach((stop, i) => {
          if (i) tl.to(at, { p: i / (stops.length - 1), duration: 0.75, ease: 'power2.inOut', onUpdate: place }, '+=0.15')
          tl.to(stop, { scale: 1, duration: 0.3, ease: 'back.out(3)' })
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
        const stages = [...el.querySelectorAll('[data-stage]')]
        const tl = gsap.timeline({ repeat: -1 })
        stages.forEach((stage, i) => {
          const next = stages[(i + 1) % stages.length]
          tl.to(el, { rotation: `+=${72}`, scale: 1.08, duration: 0.35, ease: 'power2.in' }, '+=0.55')
          tl.set(stage, { opacity: 0 }).set(next, { opacity: 1 }, '<')
          tl.to(el, { rotation: `+=${72}`, scale: 1, duration: 0.45, ease: 'back.out(2)' })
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
    if (pulse) gsap.to(pulse.parentElement, { scale: 1.06, duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' })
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
        shine.style.setProperty('--gx', `${px * 100}%`)
        shine.style.setProperty('--gy', `${py * 100}%`)
      })
      on(tile, 'pointerleave', () => {
        rx(0)
        ry(0)
        gsap.to(tile, { z: 0, duration: 0.5 })
        gsap.to(shine, { opacity: 0, duration: 0.4 })
      })
    })
  }
}
