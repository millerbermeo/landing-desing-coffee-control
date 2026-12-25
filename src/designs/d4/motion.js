import { ScrollTrigger, gsap, revealBatch } from '../../motion/engine.js'
import { cargo } from './three/cargo.js'

// ─────────────────────────────────────────────────────────────────────────────
// Movimiento de "Fique": cámara. Cada escena se recorre con el scroll (acercar,
// recorrer de lado, abrir el telón) y la siguiente sube por encima mientras la
// anterior se aleja y se oscurece. Las capas responden al cursor.
// ─────────────────────────────────────────────────────────────────────────────

export default function setup({ root, $, $$, mode, hover, delay, on }) {
  if (mode === 'off') return undefined
  const full = mode === 'full'
  const cleanups = []

  // ── Entrada ────────────────────────────────────────────────────────────────
  const intro = gsap.timeline({ delay })
  if (full) {
    intro.from($$('[data-bar="top"]'), { yPercent: -100, duration: 0.6 }, 0)
    intro.from($$('[data-bar="bottom"]'), { yPercent: 100, duration: 0.6 }, 0)
  }
  intro.from($$('[data-leaves]'), { yPercent: -100, rotation: -2, duration: 0.8 }, 0.1)
  const inHero = (el) => el.closest('h1')
  intro.from($$('[data-stamp]').filter(inHero), { scale: 1.7, opacity: 0, transformOrigin: '20% 50%', duration: 0.5, ease: 'power4.in', stagger: 0.16 }, 0.15)
  intro.from($$('[data-hero-in]'), { opacity: 0, y: 70, duration: 0.7, stagger: 0.08, clearProps: 'all' }, 0.6)

  // ── Titulares estampados al llegar ─────────────────────────────────────────
  $$('[data-stamp]')
    .filter((el) => !inHero(el) && el.offsetParent)
    .forEach((el, i) =>
      gsap.from(el, {
        scale: 1.25,
        opacity: 0,
        transformOrigin: '30% 50%',
        duration: 0.45,
        ease: 'power4.in',
        delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
    )
  revealBatch($$('[data-fade]'))

  // ── Bultos: llegan desde el fondo ──────────────────────────────────────────
  $$('[data-sack]').forEach((el, i, all) => {
    const side = i - (all.length - 1) / 2
    if (full) {
      gsap.from(el, {
        z: -700,
        y: 160,
        rotationY: side * -34,
        opacity: 0,
        ease: 'power1.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 98%', end: 'top 38%', scrub: 0.6 },
      })
    } else {
      gsap.from(el, { y: 60, opacity: 0, delay: i * 0.08, scrollTrigger: { trigger: el.parentElement, start: 'top 85%', once: true } })
    }
  })

  const drift = $('[data-slide-x]')
  gsap.fromTo(drift, { x: 0 }, { x: () => window.innerWidth * -0.1, ease: 'none', scrollTrigger: { trigger: drift, scrub: true } })
  const caravan = $('[data-caravan]')
  gsap.from(caravan, {
    x: () => (full ? window.innerWidth * -0.5 : -60),
    ease: 'none',
    scrollTrigger: { trigger: caravan, start: 'top bottom', endTrigger: root, end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true },
  })

  // ── Avance en la barra inferior ────────────────────────────────────────────
  gsap.to($('[data-reel]'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.2 } })

  // ── Teléfono ───────────────────────────────────────────────────────────────
  const ring = $('[data-ring]')
  if (ring) {
    const shake = gsap.timeline({ paused: true }).to(ring, { keyframes: { rotation: [0, -8, 7, -6, 5, -2, 0] }, duration: 0.7, ease: 'none' })
    ScrollTrigger.create({ trigger: ring, start: 'top 75%', once: true, onEnter: () => shake.play(0) })
    on($('[data-phone]'), 'pointerenter', () => shake.play(0))
  }

  // ── Costal de la portada: da una vuelta con el scroll ──────────────────────
  cargo.turn = 0
  const sack = $('.d4-hero-sack')
  if (sack && !full) {
    gsap.fromTo(cargo, { turn: -0.5 }, { turn: 0.5, ease: 'none', scrollTrigger: { trigger: sack, start: 'top bottom', end: 'bottom top', scrub: true } })
  }

  if (full) scenes()
  if (full && hover) {
    depth()
    hang()
  }
  return () => cleanups.forEach((fn) => fn())

  // ── Escenas fijas ──────────────────────────────────────────────────────────
  function scenes() {
    const topBar = () => $('[data-bar="top"]').offsetHeight
    const stageOf = (scene) => scene.querySelector('.d4-stage')
    // Tramo útil de la escena, sin contar el momento en que la tapa la siguiente
    const span = (scene) => scene.offsetHeight - stageOf(scene).offsetHeight - (covered(scene) ? stageOf(scene).offsetHeight : 0)
    const covered = (scene) => !!scene.nextElementSibling?.classList.contains('d4-over')
    const scrubbed = (scene) =>
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scene,
          start: () => `top ${topBar()}`,
          end: () => `+=${span(scene)}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })

    const films = {
      // La cámara avanza: el titular la atraviesa y los equipos ocupan el cuadro
      hero(tl) {
        tl.to($('[data-hero-title]'), { scale: 2.5, opacity: 0, yPercent: -40, transformOrigin: '30% 60%', duration: 0.55, ease: 'power1.in' }, 0)
        tl.to($('[data-hero-copy]'), { x: -140, y: 200, opacity: 0, duration: 0.4, ease: 'power1.in' }, 0)
        tl.to($('[data-leaves]'), { yPercent: -75, scale: 1.35, duration: 0.7 }, 0)
        tl.to(cargo, { turn: 1, duration: 1 }, 0)
        tl.to($('[data-hero-back]'), { scale: 1.3, duration: 1 }, 0)
        tl.to(
          $('[data-hero-art]'),
          {
            // del rincón al centro del cuadro
            x: () => -((window.innerWidth - $('[data-hero-art]').offsetWidth) / 2 - 24),
            y: () => (stageOf($('#inicio')).offsetHeight - $('.d4-hero-art').offsetHeight) / 2 - $('.d4-hero-art').offsetTop,
            scale: () => Math.min(1.22, (stageOf($('#inicio')).offsetHeight - 48) / $('[data-hero-art]').offsetHeight),
            duration: 0.85,
            ease: 'power2.inOut',
          },
          0.08,
        )
      },

      journey(tl, scene) {
        const track = $('[data-track]')
        const run = tl.to(track, { x: () => -(track.scrollWidth - window.innerWidth), duration: 1 }, 0)
        tl.to($('[data-canopy]'), { x: () => -window.innerWidth * 0.9, duration: 1 }, 0)
        // Cada panel tiene tres planos que se separan al pasar
        const travel = scene.querySelectorAll('[data-plane]')
        travel.forEach((plane) => {
          const speed = Number(plane.dataset.plane)
          gsap.fromTo(
            plane,
            { x: () => speed * window.innerWidth * 0.085 },
            {
              x: () => -speed * window.innerWidth * 0.085,
              ease: 'none',
              scrollTrigger: { trigger: plane.closest('[data-stop]'), containerAnimation: run, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      },

      future(tl) {
        tl.from($('[data-future-title]'), { scale: 0.86, transformOrigin: '20% 50%', duration: 0.5, ease: 'power1.out' }, 0)
        tl.from($('[data-future-art]'), { yPercent: 40, scale: 1.15, duration: 0.5, ease: 'power2.out' }, 0)
        tl.from($('[data-future-copy]'), { y: 90, opacity: 0, duration: 0.2, ease: 'power2.out' }, 0.05)
        tl.to({}, { duration: 0.15 })
      },

      cinema(tl) {
        const open = { duration: 0.6, ease: 'power2.inOut' }
        tl.to($('[data-curtain="left"]'), { xPercent: -130, skewX: 5, ...open }, 0.04)
        tl.to($('[data-curtain="right"]'), { xPercent: 130, skewX: -5, ...open }, 0.04)
        tl.from($('[data-screen]'), { scale: 0.55, z: -300, rotationX: 24, duration: 0.7, ease: 'power2.out' }, 0.08)
        tl.from($('[data-cinema-copy]'), { x: -80, opacity: 0, duration: 0.2, ease: 'power2.out' }, 0.3)
        tl.to({}, { duration: 0.15 })
      },

      wall(tl) {
        const title = $('[data-wall-title]')
        const centre = () => (window.innerWidth - title.offsetWidth) / 2 - title.getBoundingClientRect().left + Number(gsap.getProperty(title, 'x'))
        tl.fromTo(title, { x: centre, scale: 1.5 }, { x: 0, scale: 1, duration: 0.3, ease: 'power2.inOut' }, 0)
        $$('[data-photo]').forEach((photo, i) => {
          tl.from(
            photo,
            { z: 1000, x: i % 2 ? 260 : -260, y: i < 2 ? -160 : 160, rotationZ: i % 2 ? 16 : -16, duration: 0.24, ease: 'power2.in' },
            0.2 + i * 0.16,
          )
          tl.from(photo, { opacity: 0, duration: 0.08 }, 0.2 + i * 0.16)
        })
        tl.to({}, { duration: 0.12 })
      },
    }

    $$('[data-pin]').forEach((scene) => {
      films[scene.dataset.pin](scrubbed(scene), scene)
      const next = scene.nextElementSibling
      if (!covered(scene)) return
      const stage = stageOf(scene)
      const st = { trigger: next, start: 'top bottom', end: () => `top ${topBar()}`, scrub: true }
      gsap.to(stage, { scale: 0.86, transformOrigin: '50% 30%', ease: 'none', scrollTrigger: st })
      gsap.to(scene.querySelector('.d4-shade'), { opacity: 0.78, ease: 'none', scrollTrigger: st })
    })
  }

  // ── Profundidad con el cursor ──────────────────────────────────────────────
  function depth() {
    const layers = $$('[data-depth]').map((el) => ({
      el,
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power2.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power2.out' }),
      live: false,
    }))
    // Solo se mueven las capas que están en pantalla
    const seen = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        layers.find((l) => l.el === e.target).live = e.isIntersecting
      }),
    )
    layers.forEach((l) => seen.observe(l.el))
    on(window, 'pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      layers.forEach((l) => {
        if (!l.live) return
        l.x(-nx * 62 * l.depth)
        l.y(-ny * 40 * l.depth)
      })
    })
    cleanups.push(() => seen.disconnect())
  }

  // ── Piezas colgadas: giran hacia el cursor ─────────────────────────────────
  function hang() {
    $$('[data-hang]').forEach((el) => {
      gsap.set(el, { transformPerspective: 1200 })
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6 })
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6 })
      on(el, 'pointermove', (e) => {
        const b = el.getBoundingClientRect()
        ry(((e.clientX - b.left) / b.width - 0.5) * 9)
        rx(((e.clientY - b.top) / b.height - 0.5) * -6)
      })
      on(el, 'pointerleave', () => {
        rx(0)
        ry(0)
      })
    })
  }
}
