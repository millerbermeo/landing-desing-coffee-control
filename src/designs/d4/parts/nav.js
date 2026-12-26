import { scrollToTarget } from '../../../motion/engine.js'

const TOP = 64 // alto de la barra superior (--top)

const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY

/** Tramo útil de una escena fija: el mismo cálculo que usa motion.js. */
function span(scene) {
  const stage = scene.querySelector('.d4-stage')
  const covered = scene.nextElementSibling?.classList.contains('d4-over')
  return Math.max(0, scene.offsetHeight - stage.offsetHeight * (covered ? 2 : 1))
}

const pinned = (scene) => scene.hasAttribute('data-pin') && !!scene.closest('[data-motion="full"]')

/** Va a una escena. `land` es el punto del recorrido (0 → 1) en que ya está armada. */
export function goToScene(id, land = 0) {
  const scene = document.getElementById(id)
  if (!scene) return
  scrollToTarget(Math.max(0, pageTop(scene) - TOP + (pinned(scene) ? land * span(scene) : 0)))
}

/** Lleva el recorrido horizontal hasta la característica `i`. */
export function goToStop(i) {
  const scene = document.getElementById('caracteristicas')
  const track = scene?.querySelector('[data-track]')
  const stop = track?.querySelectorAll('[data-stop]')[i]
  if (!stop) return
  const centre = stop.offsetLeft + stop.offsetWidth / 2
  if (pinned(scene)) {
    const max = track.scrollWidth - window.innerWidth
    const p = Math.min(1, Math.max(0, (centre - window.innerWidth / 2) / max))
    scrollToTarget(pageTop(scene) - TOP + p * span(scene))
  } else if (track.scrollWidth > track.clientWidth + 1) {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: centre - track.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' })
  } else {
    scrollToTarget(stop)
  }
}
