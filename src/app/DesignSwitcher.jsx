import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, Palette } from 'lucide-react'
import { useApp } from './AppContext.jsx'
import { DESIGNS } from '../designs/registry.js'

// ─────────────────────────────────────────────────────────────────────────────
// INTERRUPTOR DE DISEÑOS
// Control flotante (abajo a la izquierda) para alternar entre las 5 propuestas.
// También responde a las teclas 1–5.
//
// Cuando elijas un diseño definitivo puedes quitar este componente de App.jsx
// y dejar fijo el diseño en AppContext (ver README).
// ─────────────────────────────────────────────────────────────────────────────

const SYSTEM_FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

export default function DesignSwitcher() {
  const { design, setDesign } = useApp()
  const [collapsed, setCollapsed] = useState(false)
  const [toast, setToast] = useState(true)
  const timer = useRef(null)
  const active = DESIGNS.find((d) => d.id === design) ?? DESIGNS[0]

  // Muestra un momento el nombre del diseño activo (clave en móvil, donde el
  // rótulo no cabe dentro de la píldora).
  useEffect(() => {
    setToast(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(false), 2600)
    return () => clearTimeout(timer.current)
  }, [design])

  // Teclas 1–5
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return
      const n = Number(e.key)
      if (Number.isInteger(n) && n >= 1 && n <= DESIGNS.length) setDesign(n)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setDesign])

  if (collapsed) {
    return (
      <div data-design-switcher className="fixed bottom-4 left-4 z-[1000] print:hidden" style={{ fontFamily: SYSTEM_FONT }}>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label={`Mostrar el interruptor de diseños. Activo: ${active.id} de ${DESIGNS.length}, ${active.name}`}
          className="flex h-11 items-center gap-2 rounded-full bg-[rgb(var(--selector))] pl-3 pr-3.5 text-[13px] font-semibold text-pergamino-200 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition hover:bg-[rgb(var(--selector-hover))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pergamino-200"
        >
          <Palette size={16} aria-hidden="true" />
          <span className="tabular-nums">
            {active.id}/{DESIGNS.length}
          </span>
        </button>
      </div>
    )
  }

  return (
    <div data-design-switcher className="fixed bottom-4 left-4 z-[1000] print:hidden" style={{ fontFamily: SYSTEM_FONT }}>
      {/* Nombre del diseño activo: aparece al cambiar (solo en pantallas pequeñas) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-full left-0 mb-2 w-max max-w-[calc(100vw-2rem)] rounded-xl bg-[rgb(var(--selector))] px-3 py-2 text-[12px] leading-tight text-white/75 shadow-lg ring-1 ring-white/15 transition duration-300 md:hidden ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        }`}
      >
        <span className="block text-[13px] font-semibold text-pergamino-200">
          {active.id}. {active.name}
        </span>
        {active.tagline}
      </div>

      <div className="flex items-center gap-1 rounded-full bg-[rgb(var(--selector))] p-1.5 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/15">
        <div className="hidden min-w-[9.5rem] flex-col justify-center pl-3 pr-2 leading-tight md:flex">
          <span className="text-[10.5px] font-medium text-white/55">
            Diseño {active.id} de {DESIGNS.length}
          </span>
          <span className="text-[13px] font-semibold text-pergamino-200">{active.name}</span>
        </div>

        <div role="radiogroup" aria-label="Elegir diseño" className="flex items-center gap-1">
          {DESIGNS.map((d) => {
            const selected = d.id === design
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`Diseño ${d.id}: ${d.name}. ${d.tagline}`}
                title={`${d.name} · ${d.tagline}`}
                onClick={() => setDesign(d.id)}
                className={`grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold min-[380px]:h-9 min-[380px]:w-9 tabular-nums transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pergamino-200 ${
                  selected
                    ? 'bg-pergamino-200 text-cafe-950 shadow-inner'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {d.id}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Ocultar el interruptor de diseños"
          title="Ocultar"
          className="grid h-8 w-7 place-items-center rounded-full text-white/45 min-[380px]:h-9 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pergamino-200"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        Diseño activo: {active.id}, {active.name}
      </span>
    </div>
  )
}
