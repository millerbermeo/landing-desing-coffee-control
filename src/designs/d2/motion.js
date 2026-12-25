import { ScrollTrigger, enterBatch, gsap, revealBatch, riseLines } from '../../motion/engine.js'
import { roast } from './three/roast.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Tueste oscuro": la tipografía es la protagonista. Los titulares
// suben renglón por renglón y luego se deslizan en sentidos opuestos; las cintas
// aceleran con el scroll y las imágenes se descubren con máscara.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ root, $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'

  // ── Entrada: lo que ya está a la vista espera a la cortina ─────────────────
  const inHero = (el) => el.closest('[data-hero-title], h1')
  const heroLines = $$('[data-line]').filter(inHero)
  gsap.from(heroLines, { yPercent: 125, duration: 0.8, ease: 'power4.out', stagger: 0.11, delay })
  gsap.from($$('[data-hero-fade]'), { opacity: 0, y: 28, stagger: 0.09, delay: delay + 0.35 })
  gsap.from($('[data-head]').firstElementChild, { opacity: 0, y: -24, duration: 0.6, delay: delay + 0.2 })

  // ── Grano de la portada: gira con el scroll y la luz sigue al cursor ───────
  const grain = $('[data-roast]')
  if (grain) {
    gsap.from(grain, { opacity: 0, scale: 0.86, duration: 1.4, ease: 'power3.out', delay })
    gsap.fromTo(
      roast,
      { scroll: 0 },
      { scroll: 1, ease: 'none', scrollTrigger: { trigger: grain, start: 0, end: 'bottom top', scrub: true } },
    )
    if (hover) {
      on(window, 'pointermove', (e) => {
        roast.x = (e.clientX / window.innerWidth) * 2 - 1
        roast.y = (e.clientY / window.innerHeight) * 2 - 1
      })
    }
  }

  // ── Titulares: suben al entrar ─────────────────────────────────────────────
  const lineOf = (masks) => masks.map((m) => m.querySelector('[data-line]'))
  enterBatch(
    $$('[data-line]').filter((el) => !inHero(el) && el.offsetParent).map((el) => {
      gsap.set(el, { yPercent: 125 })
      return el.closest('.cc-line-mask')
    }),
    {
      start: 'top 90%',
      done: (masks) => gsap.set(lineOf(masks), { yPercent: 0 }),
      enter: (masks) => gsap.to(lineOf(masks), { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.1 }),
    },
  )
  // …y se deslizan hacia lados opuestos mientras cruzan la pantalla
  $$('[data-slide]').forEach((el) => {
    const pace = Number(el.dataset.slide) * (full ? 5 : 2)
    if (!pace) return
    const first = !!el.closest('[data-hero-title]')
    gsap.fromTo(
      el,
      { x: () => (first ? 0 : -pace * 0.01 * window.innerWidth) },
      {
        x: () => pace * 0.01 * window.innerWidth * (first ? 1.6 : 1),
        ease: 'none',
        scrollTrigger: { trigger: el, start: first ? 0 : 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      },
    )
  })
  $$('[data-lines]').forEach((el) => riseLines(el, { stagger: 0.06 }))
  revealBatch($$('[data-fade]'))

  // ── Imágenes con máscara ───────────────────────────────────────────────────
  $$('[data-mask]').forEach((el) => {
    if (!el.offsetParent) return
    const st = { trigger: el.parentElement, start: 'top 82%', once: true }
    const vars = { duration: 0.8, ease: 'power3.inOut', scrollTrigger: st }
    gsap.from(el, { yPercent: 100, ...vars })
    gsap.from(el.querySelector('[data-mask-in]'), { yPercent: -100, ...vars })
    const pic = el.querySelector('[data-mask-img]')
    if (pic) gsap.from(pic, { scale: 1.18, duration: 0.8, ease: 'power2.out', delay: 0.2, scrollTrigger: st })
  })

  $$('[data-rule]').forEach((el) =>
    gsap.from(el, { scaleX: 0, duration: 0.8, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }),
  )

  // ── Cintas ─────────────────────────────────────────────────────────────────
  const belts = $$('[data-belt]').map((el) => {
    const forward = Number(el.dataset.belt) > 0
    return gsap.fromTo(el, { xPercent: forward ? 0 : -50 }, { xPercent: forward ? -50 : 0, duration: full ? 34 : 24, ease: 'none', repeat: -1 })
  })
  if (belts.length) {
    const box = $('[data-kinetic]')
    const skew = gsap.quickTo(box, 'skewX', { duration: 0.5, ease: 'power3.out' })
    const rate = { v: 1 }
    const settle = gsap.quickTo(rate, 'v', { duration: 0.8, onUpdate: () => belts.forEach((b) => b.timeScale(rate.v)) })
    const calm = gsap.delayedCall(0.12, () => {
      skew(0)
      settle(1)
    })
    calm.pause()
    ScrollTrigger.create({
      trigger: box,
      onToggle: (self) => belts.forEach((b) => b.paused(!self.isActive)),
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-3000, 3000, self.getVelocity())
        if (full) skew(v / -260)
        settle(1 + Math.abs(v) / 420)
        calm.restart(true)
      },
    })
  }

  // ── Precios ────────────────────────────────────────────────────────────────
  const rows = $$('[data-row]')
  if (rows[0]?.offsetParent) {
    revealBatch(rows, { y: 24, stagger: 0.03, start: 'top 95%', clearProps: 'transform' })
    gsap.from($$('[data-price]'), {
      yPercent: 125,
      stagger: 0.1,
      ease: 'power4.out',
      scrollTrigger: { trigger: rows[0].closest('table'), start: 'top 75%', once: true },
    })
  }

  // ── Teléfono: los dígitos entran y hacen una ola al pasar el cursor ────────
  const digits = $$('[data-digit]')
  if (digits.length) {
    gsap.from(digits, {
      yPercent: 125,
      stagger: 0.025,
      ease: 'power4.out',
      scrollTrigger: { trigger: $('[data-phone]'), start: 'top 90%', once: true },
    })
    if (hover) {
      on($('[data-phone]'), 'pointerenter', () =>
        gsap
          .timeline({ overwrite: true })
          .to(digits, { yPercent: -118, duration: 0.28, ease: 'power2.in', stagger: 0.018 })
          .set(digits, { yPercent: 118 }, '>')
          .to(digits, { yPercent: 0, duration: 0.4, ease: 'power3.out', stagger: 0.018 }),
      )
    }
  }

  // ── Pie ────────────────────────────────────────────────────────────────────
  const name = $('[data-foot-name]')
  gsap.from(name, {
    yPercent: 110,
    ease: 'none',
    scrollTrigger: { trigger: name.parentElement, start: 'top bottom', endTrigger: root, end: 'bottom bottom', scrub: 0.3 },
  })

  // ── Cabecera: se retira al bajar ───────────────────────────────────────────
  const head = $('[data-head]')
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      head.dataset.away = String(self.direction === 1 && self.scroll() > 160)
      head.dataset.solid = String(self.scroll() > 160)
    },
  })

  if (hover && full) peek()
  return () => {
    delete head.dataset.away
    delete head.dataset.solid
  }

  // Foto del índice: sigue al cursor, se descubre con máscara y se inclina con
  // la velocidad del movimiento.
  function peek() {
    const box = $('[data-peek]')
    if (!box) return
    const mask = $('[data-peek-mask]')
    const inner = $('[data-peek-in]')
    const pics = $$('[data-peek-img]')
    const list = $('.d2-index')
    gsap.set(mask, { yPercent: 100 })
    gsap.set(inner, { yPercent: -100 })
    gsap.set(box, { autoAlpha: 0 })
    const x = gsap.quickTo(box, 'x', { duration: 0.6 })
    const y = gsap.quickTo(box, 'y', { duration: 0.6 })
    const tilt = gsap.quickTo(box, 'rotation', { duration: 0.5 })
    // La foto nunca tapa la columna de texto.
    const besideText = (e) => Math.min(e.clientX + 36, window.innerWidth * 0.65 - 314)
    let current = -1
    let shown = false

    const move = (e) => {
      x(besideText(e))
      y(e.clientY - 145)
      tilt(gsap.utils.clamp(-10, 10, e.movementX * 0.7))
    }
    const reveal = (open) => {
      if (open === shown) return
      shown = open
      if (open) gsap.set(box, { autoAlpha: 1 })
      gsap.to(mask, { yPercent: open ? 0 : 100, duration: 0.5, ease: 'power3.out', overwrite: true })
      gsap.to(inner, { yPercent: open ? 0 : -100, duration: 0.5, ease: 'power3.out', overwrite: true })
    }
    on(list, 'pointerenter', (e) => {
      gsap.set(box, { x: besideText(e), y: e.clientY - 145 })
      x(besideText(e))
      y(e.clientY - 145)
    })
    on(list, 'pointermove', move)
    on(list, 'pointerover', (e) => {
      const row = e.target.closest('[data-index]')
      if (!row) return
      const i = Number(row.dataset.index)
      if (i !== current) {
        current = i
        pics.forEach((p, k) =>
          gsap.to(p, { opacity: k === i ? 1 : 0, scale: k === i ? 1 : 0.8, duration: 0.35, overwrite: true }),
        )
      }
      reveal(true)
    })
    on(list, 'pointerleave', () => reveal(false))
  }
}
