import { Component, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { can3D, onReducedChange } from './can3d.js'

// ─────────────────────────────────────────────────────────────────────────────
// ESCENA 3D DECORATIVA
//
//   const Cherry = lazy(() => import('./three/CherryScene.jsx'))
//   <Scene3D scene={Cherry} poster={cherryPoster} className="absolute …" />
//
// Muestra el póster (imagen estática) y, si el equipo puede, descarga la escena
// y la pone encima cuando ya pintó su primer cuadro. Si algo falla, se queda el
// póster. Este archivo no importa three, así que se puede usar desde cualquier
// diseño sin arrastrarlo al paquete inicial.
//
// La escena recibe `active` (en pantalla) y `onReady`, y los pasa a <Stage>.
// ─────────────────────────────────────────────────────────────────────────────

class Fallback extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFail()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function Scene3D({ scene: Scene, poster, posterClassName = '', className = '', margin = '120px', ...rest }) {
  const ref = useRef(null)
  const enabled = useSyncExternalStore(onReducedChange, can3D)
  const [near, setNear] = useState(false) // ya se acercó una vez: se puede descargar
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setReady(false)
      return undefined
    }
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
        if (entry.isIntersecting) setNear(true)
      },
      { rootMargin: margin },
    )
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [enabled, margin])

  const onReady = useCallback(() => setReady(true), [])
  const onFail = useCallback(() => setReady(false), [])

  return (
    <div ref={ref} aria-hidden="true" data-3d={ready ? 'on' : 'poster'} className={`pointer-events-none ${className}`}>
      {poster ? (
        <img
          src={poster}
          alt=""
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${ready ? 'opacity-0' : ''} ${posterClassName}`}
        />
      ) : null}
      {enabled && near ? (
        <Fallback onFail={onFail}>
          <Suspense fallback={null}>
            <div className={`absolute inset-0 transition-opacity duration-300 ${ready ? '' : 'opacity-0'}`}>
              <Scene active={active} onReady={onReady} {...rest} />
            </div>
          </Suspense>
        </Fallback>
      ) : null}
    </div>
  )
}
