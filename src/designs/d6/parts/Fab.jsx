import { useEffect, useState } from 'react'
import { links, officeHours, vitrina, whatsappFab } from '../../../data/content.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { external } from './ui.jsx'

// ¿Hay alguien atendiendo? Siempre con la hora de Colombia, no la del visitante.
function isOpen(now = new Date()) {
  const { days, from, to, timeZone } = officeHours
  const local = new Date(now.toLocaleString('en-US', { timeZone }))
  return days.includes(local.getDay()) && local.getHours() >= from && local.getHours() < to
}

/** Botón de WhatsApp. El rótulo sale al apuntar o enfocar. */
export default function Fab() {
  const [open, setOpen] = useState(isOpen)
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpen()), 60_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <a href={links.whatsappVentas} {...external} aria-label={whatsappFab.label} className="d6-fab cc-fab fixed bottom-3 right-3 z-40 lg:bottom-6 lg:right-6">
      <span className="d6-fab-label">
        <span className="block text-[0.875rem] text-cafe-600">{open ? vitrina.fab.open : vitrina.fab.closed}</span>
        <span className="block font-semibold">{vitrina.fab.cta}</span>
      </span>
      <span className="relative grid h-[56px] w-[56px] place-items-center rounded-[18px] bg-wa text-wa-texto transition-colors lg:h-[60px] lg:w-[60px]">
        <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
        {open ? <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-fondo-vitrina bg-hoja-500" /> : null}
      </span>
    </a>
  )
}
