import { useEffect, useState } from 'react'
import { officeHours, vitrina, links, whatsappFab } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { external } from './ui.jsx'

// ¿Hay alguien atendiendo? Siempre con la hora de Colombia, no la del visitante.
function isOpen(now = new Date()) {
  const { days, from, to, timeZone } = officeHours
  const local = new Date(now.toLocaleString('en-US', { timeZone }))
  return days.includes(local.getDay()) && local.getHours() >= from && local.getHours() < to
}

/** Botón de WhatsApp con la mascota asomada. El rótulo queda abierto solo si cabe
    en el margen de la página; si no, sale al apuntar o enfocar. */
export default function Fab() {
  const [open, setOpen] = useState(isOpen)
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpen()), 60_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <a href={links.whatsappVentas} {...external} aria-label={whatsappFab.label} className="d6-fab cc-fab group fixed bottom-3 right-3 z-40 flex items-center lg:bottom-6 lg:right-6">
      <span className="d6-fab-label mr-[-30px] hidden rounded-l-full bg-superficie-clara py-2 pl-6 pr-11 leading-tight text-cafe-950 shadow-[0_12px_30px_-10px_rgb(var(--cafe-950)/0.5)] ring-1 ring-cafe-200 lg:block">
        <span className="flex items-center gap-1.5 text-[0.8125rem] text-cafe-600">
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-hoja-600' : 'bg-cafe-300'}`} />
          {open ? vitrina.fab.open : vitrina.fab.closed}
        </span>
        <span className="block font-semibold">{vitrina.fab.cta}</span>
      </span>
      <span className="relative">
        <Img asset={img.mascotFace} alt="" className="absolute -top-[34px] left-1/2 hidden h-auto w-[50px] max-w-none -translate-x-1/2 transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none lg:block" />
        <span className="relative grid h-[54px] w-[54px] place-items-center rounded-full bg-wa text-wa-texto ring-[3px] ring-superficie-clara transition-colors group-hover:bg-wa-hover lg:h-[60px] lg:w-[60px]">
          <WhatsAppIcon aria-hidden="true" className="h-7 w-7" />
        </span>
      </span>
    </a>
  )
}
