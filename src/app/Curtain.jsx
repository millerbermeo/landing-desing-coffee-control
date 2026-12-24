import { forwardRef, useImperativeHandle, useRef } from 'react'
import { gsap } from '../motion/engine.js'

const PANELS = 5 // uno por diseño

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Cortina que cubre la página mientras se cambia de diseño o de vista: cinco
 * paneles que suben escalonados y salen por arriba. Va por debajo del
 * interruptor (z-1000) para que las pestañas sigan siempre a mano.
 */
const Curtain = forwardRef(function Curtain(_, ref) {
  const box = useRef(null)

  useImperativeHandle(ref, () => {
    const panels = () => [...box.current.children]
    return {
      cover(color, dir = 1) {
        const items = panels()
        gsap.killTweensOf(items)
        gsap.set(box.current, { visibility: 'visible' })
        if (calm()) {
          gsap.set(items, { backgroundColor: color, scaleY: 1 })
          return gsap.fromTo(items, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' })
        }
        gsap.set(items, { backgroundColor: color, opacity: 1, transformOrigin: '50% 100%' })
        return gsap.fromTo(
          items,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.42, ease: 'power3.inOut', stagger: { each: 0.045, from: dir > 0 ? 'end' : 'start' } },
        )
      },
      uncover(dir = 1) {
        const items = panels()
        const onComplete = () => gsap.set(box.current, { visibility: 'hidden' })
        if (calm()) return gsap.to(items, { opacity: 0, duration: 0.2, ease: 'none', onComplete })
        gsap.set(items, { transformOrigin: '50% 0%' })
        return gsap.to(items, {
          scaleY: 0,
          duration: 0.55,
          ease: 'power3.inOut',
          stagger: { each: 0.045, from: dir > 0 ? 'end' : 'start' },
          onComplete,
        })
      },
    }
  }, [])

  return (
    <div ref={box} aria-hidden="true" className="invisible fixed inset-0 z-[900] flex print:hidden">
      {Array.from({ length: PANELS }, (_, i) => (
        // -mr-px evita la línea de un píxel entre paneles
        <span key={i} className="-mr-px h-full flex-1" style={{ transform: 'scaleY(0)' }} />
      ))}
    </div>
  )
})

export default Curtain
