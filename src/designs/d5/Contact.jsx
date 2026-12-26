import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import { Bean, Button, Container, CopyButton, StillBean, external } from './parts/ui.jsx'

const INTRO = {
  ventas: 'Planes, precios y la propuesta comercial.',
  soporte: 'Dudas y ayuda con el uso del sistema.',
}

function Row({ icon: Icon, label, href, out = false, copy, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="flex items-center gap-2 border-t border-cafe-200">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className={`relative flex min-h-[5.25rem] min-w-0 flex-1 items-center justify-between gap-4 py-3 lg:min-h-[6rem] ${href ? 'd5-row' : ''}`}>
        {href ? <Bean size={16} className="d5-row-bean absolute left-0" /> : null}
        <span className="d5-row-text min-w-0">
          <span className="block text-[0.875rem] font-medium text-cafe-600">{label}</span>
          <span className="block text-[1.125rem] font-medium leading-[1.35] lg:text-[1.375rem]">{children}</span>
        </span>
        <Icon aria-hidden="true" size="1.375rem" strokeWidth={1.8} className="d5-row-icon shrink-0 text-cereza-600" />
      </Tag>
      {copy ? <CopyButton value={copy} label={`Copiar ${label.toLowerCase()}`} className="d5-copy-mini" /> : null}
    </li>
  )
}

export default function Contact() {
  return (
    <Container className="pb-12 pt-[8rem] lg:pt-[10.5rem]">
      <p data-hero-fade className="d5-kicker mb-6">
        {contact.location}
      </p>
      <h1 data-hero-title className="d5-type text-[15.5vw] lg:text-[min(13.6vw,14rem)]">
        {contactPage.title}
      </h1>
      <div aria-hidden="true" data-hero-route className="relative mt-6 overflow-hidden py-3 lg:mt-10">
        <div data-hero-dots className="d5-dots-x w-full" />
        <StillBean />
      </div>
      <div data-hero-fade className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
        <p className="d5-lead max-w-[34rem]">{contactPage.subtitle}</p>
        <p className="text-[1.0625rem] font-medium text-cafe-700">{contact.hours}</p>
      </div>
      <ul className="mt-20 grid gap-x-24 gap-y-24 lg:mt-28 lg:grid-cols-2">
        {contactPage.cards.map((card) => (
          <li key={card.key} data-fade>
            <h2 className="d5-type text-[2.75rem] lg:text-[3.75rem]">{card.title}</h2>
            <p className="mt-4 text-[1.125rem] text-cafe-700">{INTRO[card.key]}</p>
            <ul className="mt-9 border-b border-cafe-200">
              <Row icon={MapPin} label="Ubicación">{card.location}</Row>
              <Row icon={Phone} label="Teléfono" href={card.phoneHref} copy={card.phoneDisplay}>
                {card.phoneDisplay}
              </Row>
              <Row icon={Mail} label="Correo" href={card.emailHref} copy={card.email}>
                {card.email.split('@')[0]}@<wbr />
                {card.email.split('@')[1]}
              </Row>
              <Row icon={FileDown} label="Documento" href={card.download.href} out>
                {card.download.label}
              </Row>
            </ul>
            <Button whatsapp href={card.cta.href} wrapClassName="mt-10 w-full sm:w-auto">
              {card.cta.label}
            </Button>
          </li>
        ))}
      </ul>
    </Container>
  )
}
