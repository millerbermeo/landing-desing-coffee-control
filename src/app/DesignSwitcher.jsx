import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, Palette } from 'lucide-react'
import { useApp } from './AppContext.jsx'
import { DESIGNS } from '../designs/registry.js'

// ─────────────────────────────────────────────────────────────────────────────
// INTERRUPTOR DE DISEÑOS
// Control flotante (abajo a la izquierda) para alternar entre las 6 propuestas.
// Arranca plegado para no tapar el contenido; se abre al pulsarlo y se pliega
// con la flecha, con Escape o al pulsar fuera. También responde a las teclas 1–6.
// En móvil y tableta, plegado es una pestaña fina que cabe en el margen lateral.
//
// Cuando elijas un diseño definitivo puedes quitar este componente de App.jsx
// y dejar fijo el diseño en AppContext (ver README).
// ─────────────────────────────────────────────────────────────────────────────

const SYSTEM_FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

const RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pergamino-200'

export default function DesignSwitcher() {
  const { design, setDesign } = useApp()
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(false)
  // Diseño descrito en el globo; `on` mientras se apunta o enfoca su número.
  const [hint, setHint] = useState({ id: design, on: false })
  const box = useRef(null)
  const last = useRef(design)
  const active = DESIGNS.find((d) => d.id === design) ?? DESIGNS[0]
  const hinted = DESIGNS.find((d) => d.id === hint.id) ?? active
  const hideHint = () => setHint((h) => ({ ...h, on: false }))

  // Al cambiar de diseño muestra un momento su nombre.
  useEffect(() => {
    if (last.current === design) return undefined
    last.current = design
    setHint((h) => ({ ...h, id: design }))
    setToast(true)
    const timer = setTimeout(() => setToast(false), 2600)
    return () => clearTimeout(timer)
  }, [design])

  // Teclas 1–6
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

  // El foco pasa al control que reemplaza al que se acaba de pulsar
  const toggle = (next) => {
    setOpen(next)
    requestAnimationFrame(() => box.current?.querySelector(next ? '[aria-checked="true"]' : 'button')?.focus({ preventScroll: true }))
  }

  useEffect(() => {
    if (!open) {
      setHint((h) => ({ ...h, on: false }))
      return undefined
    }
    const onDown = (e) => !box.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={box} data-design-switcher className={`fixed bottom-3 z-[1000] print:hidden xl:left-3 ${open ? 'left-3' : 'left-0'}`} style={{ fontFamily: SYSTEM_FONT }}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-full mb-2 w-max xl:left-0 ${open ? 'left-0' : 'left-3'} max-w-[calc(100vw-1.5rem)] rounded-xl bg-[rgb(var(--selector))] px-3 py-2 text-[12px] leading-tight text-claro/80 shadow-[0_10px_30px_-8px_rgb(var(--cafe-950)/0.55)] ring-1 ring-claro/15 transition duration-300 motion-reduce:transition-none ${
          toast || hint.on ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        }`}
      >
        <span className="block text-[13px] font-semibold text-pergamino-200">
          {hinted.id}. {hinted.name}
        </span>
        {hinted.tagline}
      </div>

      {open ? (
        <div className="cc-switcher-in flex items-center gap-0.5 rounded-full bg-[rgb(var(--selector))] p-1 text-claro shadow-[0_10px_30px_-8px_rgb(var(--cafe-950)/0.55)] ring-1 ring-claro/15">
          <div role="radiogroup" aria-label="Elegir diseño" className="flex items-center gap-0.5">
            {DESIGNS.map((d) => {
              const selected = d.id === design
              return (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`Diseño ${d.id}: ${d.name}. ${d.tagline}`}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHint({ id: d.id, on: true })}
                  onPointerLeave={hideHint}
                  onFocus={(e) => e.target.matches(':focus-visible') && setHint({ id: d.id, on: true })}
                  onBlur={hideHint}
                  onClick={() => setDesign(d.id)}
                  className={`grid h-10 w-10 place-items-center rounded-full text-[13px] font-bold tabular-nums transition active:scale-90 ${RING} ${
                    selected ? 'bg-pergamino-200 text-cafe-950' : 'text-claro/80 hover:bg-claro/10 hover:text-claro'
                  }`}
                >
                  {d.id}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => toggle(false)}
            aria-label="Ocultar el interruptor de diseños"
            title="Ocultar"
            className={`grid h-10 w-8 place-items-center rounded-full text-claro/70 transition hover:bg-claro/10 hover:text-claro active:scale-90 ${RING}`}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => toggle(true)}
          aria-expanded="false"
          aria-label={`Cambiar de diseño. Activo: ${active.id} de ${DESIGNS.length}, ${active.name}`}
          title="Cambiar de diseño"
          className={`flex h-14 w-5 origin-left flex-col items-center justify-center gap-1 rounded-r-lg bg-[rgb(var(--selector))] text-[10px] font-semibold text-pergamino-200 shadow-[0_10px_30px_-8px_rgb(var(--cafe-950)/0.55)] ring-1 ring-claro/15 transition hover:bg-[rgb(var(--selector-hover))] active:scale-95 xl:h-11 xl:w-auto xl:origin-center xl:flex-row xl:gap-1.5 xl:rounded-full xl:px-3 xl:text-[13px] ${RING}`}
        >
          <Palette aria-hidden="true" className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
          <span className="tabular-nums">
            {active.id}/{DESIGNS.length}
          </span>
        </button>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        Diseño activo: {active.id}, {active.name}
      </span>
    </div>
  )
}
