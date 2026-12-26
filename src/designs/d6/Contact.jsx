import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import CallMe from './parts/CallMe.jsx'
import { Button, Container, external, isOpen } from './parts/ui.jsx'

/** La hora de la oficina, al minuto, y si hay alguien atendiendo. */
function Live() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(timer)
  }, [])
  const open = isOpen(now)
  const time = now.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' })
  return (
    <p className="d6-live" data-open={open}>
      <span aria-hidden="true" />
      <strong>{open ? 'Estamos atendiendo' : 'Fuera del horario de oficina'}</strong>
      <span className="tabular-nums text-claro-2">En Pitalito son las {time}</span>
    </p>
  )
}

function CopyButton({ value, label }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return undefined
    const timer = setTimeout(() => setDone(false), 1800)
    return () => clearTimeout(timer)
  }, [done])
  const Icon = done ? Check : Copy
  return (
    <button type="button" onClick={() => navigator.clipboard?.writeText(value).then(() => setDone(true))} aria-label={`Copiar ${label}`} data-done={done} className="d6-copy">
      <Icon aria-hidden="true" size="1.0625rem" />
      <span role="status" className="sr-only">
        {done ? 'Copiado' : ''}
      </span>
    </button>
  )
}

function Row({ icon: Icon, href, out = false, copy, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="flex items-center gap-2 border-t border-cafe-950/10">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className={`flex min-h-[4.25rem] min-w-0 flex-1 items-center gap-4 text-[1.0625rem] ${href ? 'd6-row' : ''}`}>
        <span aria-hidden="true" className="d6-row-icon">
          <Icon size="1.125rem" strokeWidth={2} />
        </span>
        <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
        {href && !copy ? <ArrowUpRight aria-hidden="true" size="1.125rem" className="d6-row-go ml-auto shrink-0" /> : null}
      </Tag>
      {copy ? <CopyButton {...copy} /> : null}
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="d6-contact-hero cc-oscuro overflow-clip bg-cafe-950 text-claro">
        <Container className="grid items-end gap-x-16 gap-y-10 pt-14 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
          <div className="lg:pb-24">
            <h1 data-hero-title className="d6-title text-[clamp(3rem,14.5vw,5rem)] !leading-[0.98] !tracking-[-0.05em] lg:text-[clamp(5rem,7.6vw,7.25rem)]">
              {contactPage.title}
            </h1>
            <p data-hero className="mt-6 max-w-[28rem] text-[1.25rem] leading-snug text-claro-2">
              {contactPage.subtitle}
            </p>
            <div data-hero className="mt-7">
              <Live />
              <p className="mt-3 text-[0.9375rem] text-claro-2">{contact.hours}</p>
            </div>
          </div>
          <div>
            <div data-hero-art className="mx-auto -mb-4 w-[11.875rem] lg:ml-0 lg:mr-auto lg:w-[13.125rem]">
              <Img asset={img.mascotPhone} eager className="h-auto w-full" />
            </div>
            <div className="relative -mx-5 bg-superficie-oscura p-6 pb-12 sm:mx-0 sm:rounded-t-[1.75rem] sm:p-8">
              <CallMe />
            </div>
          </div>
        </Container>
      </section>
      <section className="d6-sec">
        <Container>
          <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {contactPage.cards.map((card) => (
              <li key={card.key} data-reveal data-glow className="d6-card flex flex-col rounded-[1.75rem] bg-cafe-50 p-6 sm:p-10">
                <h2 className="d6-title text-[2rem] sm:text-[2.5rem]">{card.title}</h2>
                <ul className="mt-8 flex-1">
                  <Row icon={MapPin}>{card.location}</Row>
                  <Row icon={Phone} href={card.phoneHref} copy={{ value: card.phoneDisplay, label: 'el teléfono' }}>
                    {card.phoneDisplay}
                  </Row>
                  <Row icon={Mail} href={card.emailHref} copy={{ value: card.email, label: 'el correo' }}>
                    {card.email.split('@')[0]}@<wbr />
                    {card.email.split('@')[1]}
                  </Row>
                  <Row icon={FileDown} href={card.download.href} out>
                    {card.download.label}
                  </Row>
                </ul>
                <Button tone="wa" href={card.cta.href} className="mt-8 sm:self-start">
                  {card.cta.label}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
