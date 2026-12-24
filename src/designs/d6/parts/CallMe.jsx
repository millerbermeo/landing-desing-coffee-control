import { useId, useState } from 'react'
import { Headset } from 'lucide-react'
import { vitrina, whatsappWith } from '../../../data/content.js'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

const { callMe } = vitrina

// Deja los 10 dígitos de un número colombiano, con o sin el +57.
const clean = (value) => value.replace(/\D/g, '').replace(/^57(?=\d{10}$)/, '')

/** "¿Te llamamos?": no hay servidor, así que la solicitud sale por WhatsApp. */
export default function CallMe() {
  const id = useId()
  const [phone, setPhone] = useState('')
  const [slot, setSlot] = useState(callMe.slots[0])
  const [error, setError] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const digits = clean(phone)
    if (digits.length !== 10) {
      setError(true)
      document.getElementById(`${id}-tel`)?.focus()
      return
    }
    window.open(whatsappWith(callMe.message(digits, slot)), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="grid items-start gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
      <div className="flex gap-4">
        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-pergamino-400 text-cafe-950">
          <Headset size={24} strokeWidth={2.2} />
        </span>
        <div>
          <h2 className="text-[1.375rem] font-semibold leading-tight">{callMe.title}</h2>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-claro-2">{callMe.body}</p>
        </div>
      </div>
      <form onSubmit={submit} noValidate>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-0">
          <label htmlFor={`${id}-tel`} className="sr-only">
            {callMe.field}
          </label>
          <input
            id={`${id}-tel`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={callMe.field}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              setError(false)
            }}
            aria-invalid={error}
            aria-describedby={`${id}-msg`}
            className="h-[54px] w-full min-w-0 rounded-[12px] border-0 bg-superficie-clara px-5 text-[1.0625rem] text-cafe-950 placeholder:text-cafe-600 sm:flex-1 sm:rounded-r-none"
          />
          <button type="submit" className="d6-btn d6-btn-wa !min-h-[54px] sm:!rounded-l-none">
            <WhatsAppIcon aria-hidden="true" className="h-[18px] w-[18px]" />
            <span>{callMe.cta}</span>
          </button>
        </div>
        <fieldset className="mt-3">
          <legend className="sr-only">{callMe.slotsLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {callMe.slots.map((s) => (
              <label key={s} className="d6-slot">
                <input type="radio" name={`${id}-slot`} value={s} checked={s === slot} onChange={() => setSlot(s)} className="sr-only" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <p id={`${id}-msg`} role={error ? 'alert' : undefined} className={`mt-3 text-[0.875rem] ${error ? 'font-medium text-cereza-300' : 'text-claro-2'}`}>
          {error ? callMe.error : callMe.hint}
        </p>
      </form>
    </div>
  )
}
