import { useEffect, useState } from 'react'
import { contact, officeHours } from '../../../data/content.js'

const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']
const WEEK = [1, 2, 3, 4, 5, 6, 0]
const NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Día y hora en Colombia, sin depender del reloj de quien visita
function now() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: officeHours.timeZone, weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  )
  const day = NAMES.indexOf(parts.weekday)
  return { day, open: officeHours.days.includes(day) && +parts.hour >= officeHours.from && +parts.hour < officeHours.to }
}

/** Horario de oficina con el día de hoy marcado y si ahora hay atención. */
export default function Schedule({ className = '' }) {
  const [state, setState] = useState(now)
  useEffect(() => {
    const id = setInterval(() => setState(now()), 60000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className={`flex h-full flex-col justify-between gap-5 ${className}`}>
      <p className="flex items-center gap-3 text-[0.9375rem] font-bold">
        <span aria-hidden="true" data-open={state.open} className="d3-status" />
        {state.open ? 'Estamos en horario de oficina' : 'Fuera de horario: déjanos tu mensaje'}
      </p>
      <ul aria-hidden="true" className="grid grid-cols-7 gap-1.5">
        {WEEK.map((d) => (
          <li
            key={d}
            className={`d3-day ${officeHours.days.includes(d) ? 'bg-cafe-900 text-pergamino-200' : 'bg-cafe-950/[0.07] text-cafe-700'} ${d === state.day ? 'd3-today' : ''}`}
          >
            {DAYS[d]}
          </li>
        ))}
      </ul>
      <p className="d3-type text-[1.375rem] !leading-[1.15] xl:text-[1.625rem]">{contact.hours}</p>
    </div>
  )
}
