import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AppProvider, useApp } from './app/AppContext.jsx'
import Curtain from './app/Curtain.jsx'
import DesignSwitcher from './app/DesignSwitcher.jsx'
import { DESIGNS } from './designs/registry.js'
import { ScrollTrigger, intro, lockSmoothScroll, scrollToTarget } from './motion/engine.js'

// Un componente "lazy" por diseño: cada uno es un paquete aparte.
const LAZY = Object.fromEntries(DESIGNS.map((d) => [d.id, lazy(d.load)]))

class DesignBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('[Coffee Control] No se pudo mostrar el diseño:', error)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center bg-cafe-50 p-8 text-center text-cafe-900">
        <div className="max-w-md">
          <p className="text-xl font-bold">Este diseño no se pudo cargar.</p>
          <p className="mt-2 text-cafe-700">
            Elige otro con el interruptor de abajo a la izquierda o recarga la página.
          </p>
        </div>
      </div>
    )
  }
}

function Loading({ color }) {
  return (
    <div className="grid min-h-screen place-items-center" style={{ backgroundColor: color }} role="status">
      <span className="sr-only">Cargando diseño…</span>
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-cafe-400/30 border-t-cafe-500 motion-reduce:animate-none" />
    </div>
  )
}

const metaOf = (id) => DESIGNS.find((d) => d.id === id) ?? DESIGNS[0]
const same = (a, b) => a.design === b.design && a.page === b.page

// Avisa cuando el diseño que tiene al lado ya se montó: sus efectos corren
// antes que este, así que las animaciones nuevas ya existen.
function Ready({ onReady }) {
  useEffect(() => onReady(), [onReady])
  return null
}

function Stage() {
  const { design, page, takeSection } = useApp()
  // `wanted` es lo que pide el selector; `shown`, lo que está en pantalla.
  // Entre uno y otro pasa la cortina.
  const wanted = useRef(null)
  wanted.current = { design, page }
  const [shown, setShown] = useState({ design, page })
  const curtain = useRef(null)
  const busy = useRef(false)
  const mounted = useRef(null)
  const [turn, setTurn] = useState(0)

  const meta = metaOf(shown.design)
  const Design = LAZY[meta.id]
  const onReady = useCallback(() => mounted.current?.(), [])

  useEffect(() => {
    if (busy.current || same(shown, wanted.current)) return
    busy.current = true
    const from = shown

    const run = async () => {
      const unlock = lockSmoothScroll()
      let dir = 1
      try {
        const first = wanted.current
        dir = first.design === from.design ? 1 : Math.sign(first.design - from.design)
        await Promise.all([
          curtain.current.cover(metaOf(first.design).curtain, dir),
          metaOf(first.design).load().catch(() => null), // el error lo muestra DesignBoundary
        ])

        // Si mientras tanto se pidió otra pestaña, vale la última.
        const next = wanted.current
        if (!same(next, from)) {
          intro.delay = 0.3
          const ready = new Promise((resolve) => {
            mounted.current = resolve
            setTimeout(resolve, 4000) // nunca dejar la cortina puesta
          })
          setShown(next)
          await ready
          mounted.current = null
        }

        // La página nueva siempre arranca arriba, o en la sección pedida.
        scrollToTarget(0, { immediate: true })
        ScrollTrigger.refresh()
        const section = document.getElementById(takeSection() ?? '')
        if (section) scrollToTarget(section, { immediate: true })
      } finally {
        unlock()
        intro.delay = 0.1
      }
      await curtain.current?.uncover(dir)
      // Vuelve a mirar por si se pidió otra pestaña durante la transición.
      busy.current = false
      setTurn((n) => n + 1)
    }
    run()
  }, [design, page, shown, turn, takeSection])

  // Fondo del <body> y color de la barra del navegador acordes al diseño activo
  useEffect(() => {
    document.body.style.backgroundColor = meta.bg
    document.documentElement.dataset.design = String(meta.id)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.body).backgroundColor)
  }, [meta])

  // Título de la pestaña según la vista
  useEffect(() => {
    document.title =
      shown.page === 'contacto'
        ? 'Contacto · Coffee Control'
        : 'Coffee Control · Software para comercializadoras, trilladoras y cooperativas de café'
  }, [shown.page])

  return (
    <>
      <DesignBoundary key={meta.id}>
        <Suspense fallback={<Loading color={meta.bg} />}>
          <div key={`${meta.id}-${shown.page}`}>
            <Design page={shown.page} />
            <Ready onReady={onReady} />
          </div>
        </Suspense>
      </DesignBoundary>
      <Curtain ref={curtain} />
    </>
  )
}

// Marca <html data-arriba> mientras se ve la primera pantalla. Ahí ya hay botones
// de contacto, así que el flotante de WhatsApp espera (ver .cc-fab en index.css).
function useAtTop() {
  useEffect(() => {
    const root = document.documentElement
    const update = () => root.toggleAttribute('data-arriba', window.scrollY < window.innerHeight * 0.35)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
}

export default function App() {
  useAtTop()
  return (
    <AppProvider>
      <Stage />
      <DesignSwitcher />
    </AppProvider>
  )
}
