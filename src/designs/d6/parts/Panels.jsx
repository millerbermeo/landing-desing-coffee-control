import { useState } from 'react'
import { Plus } from 'lucide-react'
import { pricing, smart, vitrina } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { Tick, planIndex } from './ui.jsx'

/** Cuatro fotos que se abren: a lo ancho en escritorio, a lo alto en móvil. */
export default function Panels() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="d6-panels mt-12 lg:mt-14">
      {smart.items.map((item, i) => {
        const copy = vitrina.panels[item.key]
        const on = i === open
        return (
          <li key={item.key} data-reveal data-open={on} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)} className="d6-pane cc-oscuro">
            <Img asset={img.smart[item.key]} alt="" className="d6-pane-photo absolute inset-0 h-full w-full object-cover" />
            <span aria-hidden="true" className="d6-pane-shade absolute inset-0" />
            <h3 className="d6-pane-title">
              <button type="button" aria-expanded={on} aria-controls={`d6-pane-${item.key}`} onClick={() => setOpen(i)} className="flex w-full items-center justify-between gap-4 text-left after:absolute after:inset-0">
                {item.title}
                <Plus aria-hidden="true" size={22} className="d6-pane-plus shrink-0" />
              </button>
            </h3>
            <div id={`d6-pane-${item.key}`} inert={!on} className="d6-pane-body">
              <p className="text-claro">{copy.body}</p>
              <ul className="mt-4">
                {copy.rows.map((row) => (
                  <li key={row} className="flex min-h-[42px] items-center gap-3 border-t border-claro/20 py-2 leading-snug">
                    <Tick />
                    <span className="flex-1">{row}</span>
                    <span className="shrink-0 text-[0.875rem] text-claro-2">Desde {pricing.plans[planIndex(row)].name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
