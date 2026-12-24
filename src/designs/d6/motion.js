import { ScrollTrigger, gsap } from '../../motion/engine.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Vitrina": alegre y corto. La mascota sale del disco de miel, el
// globo salta, los letreros se cuelgan torcidos y la brocha subraya. Nada fija
// la pantalla: quien viene a comparar planes baja a su ritmo.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'
  const cleanups = []

  // ── Entrada ────────────────────────────────────────────────────────────────
  const intro = gsap.timeline({ delay })
  intro
    .from($$('[data-hero]'), { opacity: 0, y: 26, stagger: 0.07 }, 0)
    .from($$('[data-hero-disc]'), { scale: 0, duration: 0.8, ease: 'back.out(1.4)' }, 0.1)
    .from($$('[data-hero-art]'), { opacity: 0, yPercent: 14, duration: 0.8 }, 0.25)
  const points = $$('[data-hero-point]')
  if (points.length) intro.from(points, { opacity: 0, y: 18, stagger: 0.06, duration: 0.5 }, 0.3)
  const bubble = $('[data-hero-bubble]')
  if (bubble) intro.from(bubble, { scale: 0, transformOrigin: '38% 115%', duration: 0.55, ease: 'back.out(1.8)' }, 0.75)

  // ── Revelados ──────────────────────────────────────────────────────────────
  // Solo opacidad (revealBatch usa visibility): así se llega con el teclado a lo
  // que aún no se ha revelado.
  const reveals = $$('[data-reveal]')
  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 34 })
    ScrollTrigger.batch(reveals, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.08, overwrite: true, clearProps: 'transform' }),
    })
  }

  $$('[data-stroke]').forEach((el) =>
    gsap.fromTo(
      el,
      { '--trazo': 0 },
      {
        '--trazo': 1,
        duration: 0.7,
        ease: 'power2.inOut',
        delay: el.closest('[data-hero]') ? delay + 0.5 : 0.35,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    ),
  )

  $$('[data-sign]').forEach((el) =>
    gsap.from(el, { rotation: -14, scale: 0.8, duration: 0.7, delay: 0.15, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
  )

  $$('[data-pop]').forEach((el) =>
    gsap.from(el, { opacity: 0, y: full ? 90 : 40, scale: 0.92, transformOrigin: '50% 100%', duration: 0.8, scrollTrigger: { trigger: el, start: 'top 85%', once: true } }),
  )

  $$('[data-bar]').forEach((el) =>
    gsap.from(el, { scaleX: 0, duration: 0.9, delay: 0.25, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }),
  )

  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count)
    const n = { v: 0 }
    const paint = () => {
      el.textContent = Math.round(n.v)
    }
    gsap.to(n, { v: to, duration: 1, ease: 'power2.out', onUpdate: paint, scrollTrigger: { trigger: el, start: 'top 95%', once: true, onEnter: paint } })
    cleanups.push(() => {
      el.textContent = to
    })
  })

  if (full) {
    $$('[data-waves]').forEach((el) =>
      gsap.fromTo(el, { xPercent: -3 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }),
    )
  }

  // ── La mascota y su globo siguen un poco al cursor ─────────────────────────
  const layers = $$('[data-depth]')
  if (full && hover && layers.length) {
    const moves = layers.map((el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, 'x', { duration: 0.8 }),
      rot: gsap.quickTo(el, 'rotation', { duration: 0.8 }),
    }))
    on($('#inicio'), 'pointermove', (e) => {
      const k = e.clientX / window.innerWidth - 0.5
      moves.forEach(({ depth, x, rot }) => {
        x(k * -depth * 2)
        rot(k * depth * 0.12)
      })
    })
  }

  return () => cleanups.forEach((fn) => fn())
}
