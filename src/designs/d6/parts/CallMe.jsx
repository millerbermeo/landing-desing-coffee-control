import { useId, useState } from 'react'
import { Check } from 'lucide-react'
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
    <div>
      <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{callMe.title}</h2>
      <p className="mb-5 mt-1.5 text-claro-2">{callMe.body}</p>
      <form onSubmit={submit} noValidate>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor={`${id}-tel`} className="sr-only">
            {callMe.field}
          </label>
          <div className="relative min-w-0 sm:flex-1">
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
            className="h-[3.375rem] w-full min-w-0 rounded-[0.875rem] border-0 bg-superficie-clara pl-5 pr-12 text-[1.0625rem] text-cafe-950 placeholder:text-cafe-600"
          />
            {clean(phone).length === 10 ? (
              <span aria-hidden="true" className="d6-ok">
                <Check size="0.875rem" strokeWidth={3.4} />
              </span>
            ) : null}
          </div>
          <button type="submit" className="d6-btn d6-btn-wa !min-h-[3.375rem]">
            <WhatsAppIcon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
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
