import { useEffect } from 'react'
import { lockSmoothScroll } from '../motion/engine.js'

// Ayudas para menús y capas. Las animaciones viven en src/motion/engine.js y en
// el motion.js de cada diseño.

/** Bloquea el scroll del <body> mientras `locked` sea true (menús móviles). */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const unlock = lockSmoothScroll()
    return () => {
      unlock()
      document.body.style.overflow = previous
    }
  }, [locked])
}

/** Ejecuta `handler` al pulsar Escape mientras `active` sea true. */
export function useEscape(active, handler) {
  useEffect(() => {
    if (!active) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') handler(e)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, handler])
}
