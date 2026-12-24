import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { DESIGNS } from '../designs/registry.js'

// ─────────────────────────────────────────────────────────────────────────────
// Estado global mínimo, sin librerías:
//   · design → cuál de los 5 diseños está activo (1–5)
//   · page   → 'inicio' | 'contacto'
//
// La vista vive en el hash (#/ y #/contacto) para que el sitio funcione en
// cualquier hosting estático sin configurar redirecciones. El diseño elegido se
// guarda en localStorage y también se puede forzar con ?d=3 en la URL.
// ─────────────────────────────────────────────────────────────────────────────

const AppContext = createContext(null)
const STORAGE_KEY = 'coffee-control:design'

const clampDesign = (n) => (Number.isInteger(n) && n >= 1 && n <= DESIGNS.length ? n : null)

function readInitialDesign() {
  try {
    const fromUrl = clampDesign(Number(new URLSearchParams(window.location.search).get('d')))
    if (fromUrl) return fromUrl
    const stored = clampDesign(Number(window.localStorage.getItem(STORAGE_KEY)))
    if (stored) return stored
  } catch {
    /* localStorage puede no estar disponible */
  }
  return 1
}

const pageFromHash = () => (window.location.hash.replace(/^#\/?/, '').startsWith('contacto') ? 'contacto' : 'inicio')
const hashForPage = (page) => (page === 'contacto' ? '#/contacto' : '#/')

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  return true
}

export function AppProvider({ children }) {
  const [design, setDesignState] = useState(readInitialDesign)
  const [page, setPage] = useState(pageFromHash)
  const pendingSection = useRef(null)

  // El hash es la fuente de verdad de la vista
  useEffect(() => {
    const onHash = () => setPage(pageFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Al cambiar de vista: ir a la sección pedida o al inicio de la página
  useEffect(() => {
    const section = pendingSection.current
    pendingSection.current = null
    const raf = requestAnimationFrame(() => {
      if (section && scrollToSection(section)) return
      window.scrollTo({ top: 0, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(raf)
  }, [page])

  const go = useCallback(
    (nextPage = 'inicio', section) => {
      if (nextPage === page) {
        if (section) scrollToSection(section)
        else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
        return
      }
      pendingSection.current = section ?? null
      window.location.hash = hashForPage(nextPage)
    },
    [page],
  )

  const setDesign = useCallback((n) => {
    const next = clampDesign(Number(n))
    if (!next) return
    setDesignState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next))
    } catch {
      /* sin persistencia */
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const value = useMemo(() => ({ design, setDesign, page, go }), [design, setDesign, page, go])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>')
  return ctx
}

/**
 * Enlace interno entre las dos vistas del proyecto.
 *   <PageLink page="contacto">Contacto</PageLink>
 *   <PageLink page="inicio" section="precios">Precios</PageLink>
 * `section` es el id de una sección de la vista destino (hace scroll suave).
 * Pone aria-current="page" cuando apunta a la vista actual (sin `section`).
 */
export function PageLink({ page: target = 'inicio', section, onClick, children, ...rest }) {
  const { page, go } = useApp()
  const isCurrent = !section && target === page
  return (
    <a
      href={hashForPage(target)}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        go(target, section)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
