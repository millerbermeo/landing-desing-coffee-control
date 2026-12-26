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

  // ── Galería lateral: la sección se alarga lo que sobresale la pista ────────
  // Va primero para que todo lo de abajo calcule su sitio con el alto final.
  const gallery = full ? $('[data-galeria]') : null
  const track = gallery?.querySelector('[data-pista]')
  const travel = () => {
    const box = track.parentElement
    return Math.max(0, track.scrollWidth - box.clientWidth + 2 * parseFloat(getComputedStyle(box).paddingLeft))
  }
  const stretch = () => {
    gallery.style.height = `${window.innerHeight + travel()}px`
  }
  if (gallery) {
    stretch()
    ScrollTrigger.addEventListener('refreshInit', stretch)
    const scrub = () => ({ trigger: gallery, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true })
    gsap.to(track, { x: () => -travel(), ease: 'none', scrollTrigger: scrub() })
    gsap.fromTo($('[data-pista-barra]'), { scaleX: 0.08 }, { scaleX: 1, ease: 'none', scrollTrigger: scrub() })
  }

  // ── Entrada: lo que ya está a la vista espera a la cortina ─────────────────
  const inHero = (el) => el.closest('[data-hero-title], h1')
  const heroLines = $$('[data-line]').filter(inHero)
  gsap.from(heroLines, { yPercent: 125, duration: 0.8, ease: 'power4.out', stagger: 0.11, delay })
  gsap.from($$('[data-hero-fade]'), { opacity: 0, y: 28, stagger: 0.09, delay: delay + 0.35 })
  gsap.from($('[data-head]').firstElementChild, { opacity: 0, y: -24, duration: 0.6, delay: delay + 0.2 })

  // ── Grano de la portada: gira y se tuesta con el scroll; la luz sigue al cursor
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

  // ── Botones magnéticos: se acercan un poco al cursor ───────────────────────
  if (hover && full) {
    $$('[data-iman]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5 })
      const y = gsap.quickTo(el, 'y', { duration: 0.5 })
      on(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - r.left - r.width / 2) * 0.18)
        y((e.clientY - r.top - r.height / 2) * 0.3)
      })
      on(el, 'pointerleave', () => {
        x(0)
        y(0)
      })
    })
  }

  // ── Barra de tueste ────────────────────────────────────────────────────────
  gsap.fromTo($('[data-progress]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

  // ── Cifra de reportes: cuenta al entrar ────────────────────────────────────
  const counters = $$('[data-count]').map((el) => {
    const end = Number(el.dataset.count)
    const state = { v: 0 }
    gsap.to(state, {
      v: end,
      duration: 1.4,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = Math.round(state.v)
      },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
    return () => {
      el.textContent = end
    }
  })

  // ── Video: crece hasta ocupar su ancho ─────────────────────────────────────
  const zoom = $('[data-zoom]')
  if (zoom && full) {
    gsap.fromTo(zoom, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: zoom, start: 'top bottom', end: 'center center', scrub: true } })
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
    const pace = Number(el.dataset.slide) * (full ? 3.2 : 2)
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

  // ── Precios: las cifras suben y las barras se llenan ───────────────────────
  const prices = $$('[data-price]').filter((el) => el.offsetParent)
  if (prices.length) {
    const table = prices[0].closest('table')
    gsap.from(prices, { yPercent: 125, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: table, start: 'top 92%', once: true } })
    gsap.from(table.querySelectorAll('[data-meter]'), { scaleX: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: table, start: 'top 70%', once: true } })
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

  return () => {
    delete head.dataset.away
    delete head.dataset.solid
    counters.forEach((reset) => reset())
    if (gallery) {
      ScrollTrigger.removeEventListener('refreshInit', stretch)
      gallery.style.height = ''
    }
  }
}
