import { Component, Suspense, lazy, useEffect } from 'react'
import { AppProvider, useApp } from './app/AppContext.jsx'
import DesignSwitcher from './app/DesignSwitcher.jsx'
import { DESIGNS } from './designs/registry.js'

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

function Stage() {
  const { design, page } = useApp()
  const meta = DESIGNS.find((d) => d.id === design) ?? DESIGNS[0]
  const Design = LAZY[meta.id]

  // Fondo del <body> y color de la barra del navegador acordes al diseño activo
  useEffect(() => {
    document.body.style.backgroundColor = meta.bg
    document.documentElement.dataset.design = String(meta.id)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.bg)
  }, [meta])

  // Título de la pestaña según la vista
  useEffect(() => {
    document.title =
      page === 'contacto'
        ? 'Contacto · Coffee Control'
        : 'Coffee Control · Software para comercializadoras, trilladoras y cooperativas de café'
  }, [page])

  return (
    <DesignBoundary key={meta.id}>
      <Suspense fallback={<Loading color={meta.bg} />}>
        <div key={`${meta.id}-${page}`} className="cc-fade-in">
          <Design page={page} />
        </div>
      </Suspense>
    </DesignBoundary>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Stage />
      <DesignSwitcher />
    </AppProvider>
  )
}
