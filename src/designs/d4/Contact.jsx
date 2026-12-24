import { Clock, FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { brand, contact, contactPage } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import { Btn, Burlap, FitLine, Garland, Ribbon, Stamp, WRAP } from './parts/ui.jsx'

const TONES = {
  ventas: { head: 'bg-pergamino-300 text-cafe-950', hole: '#f2e6cc' },
  soporte: { head: 'bg-hoja-800 text-[#FFF9EA]', hole: '#f2e6cc' },
}

function Row({ icon: Icon, label, children }) {
  return (
    <div className="grid border-b-[3px] border-cafe-950 sm:grid-cols-[10.5rem_1fr]">
      <dt className="d4-label flex items-center gap-2.5 px-5 pt-4 text-cafe-700 sm:border-r-[3px] sm:border-cafe-950 sm:bg-[#F2E6CC] sm:px-6 sm:py-5 sm:text-cafe-950">
        <Icon size={17} strokeWidth={2.5} aria-hidden="true" />
        {label}
      </dt>
      <dd className="flex min-h-[52px] items-center px-5 pb-3 pt-0.5 text-[1.0625rem] font-semibold sm:px-6 sm:py-3 sm:text-[1.125rem]">{children}</dd>
    </div>
  )
}

/** Tarjeta de contacto rotulada como una etiqueta de carga. */
function FreightTag({ card }) {
  const tone = TONES[card.key] ?? TONES.ventas
  return (
    <article className="flex flex-col border-[3px] border-cafe-950 bg-[#FFF9EA] shadow-[6px_6px_0_#241815]">
      <header className={`d4-tag-head border-b-[3px] border-cafe-950 px-5 pb-6 pt-4 text-center sm:px-6 ${tone.head}`}>
        <span aria-hidden="true" className="d4-eyelet mx-auto" style={{ '--d4-hole': tone.hole }} />
        <h2 className="d4-tag-title d4-stencil d4-display mt-4 whitespace-nowrap leading-[0.82]">{card.title}</h2>
      </header>

      <dl className="flex-1">
        <Row icon={MapPin} label="Ubicación">
          {card.location}
        </Row>
        <Row icon={Phone} label="Teléfono">
          <a href={card.phoneHref} className="d4-stencil inline-flex min-h-[44px] items-center text-[2rem] tracking-[0.03em] underline-offset-[6px] hover:underline sm:text-[2.25rem]">
            {card.phoneDisplay}
          </a>
        </Row>
        <Row icon={Mail} label="Correo">
          <a href={card.emailHref} className="inline-flex min-h-[44px] items-center underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-[3px]">
            {card.email}
          </a>
        </Row>
        <Row icon={Clock} label="Horario">
          {contact.hours}
        </Row>
        <Row icon={FileDown} label="Propuesta">
          <a
            href={card.download.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center underline decoration-2 underline-offset-4 hover:decoration-[3px]"
          >
            {card.download.label}
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
        </Row>
      </dl>

      <div className="px-5 pb-8 pr-[26px] pt-6 sm:px-6 sm:pr-[30px]">
        <Btn href={card.cta.href} tone="green" size="lg" icon={<WhatsAppIcon size={28} aria-hidden="true" />} className="w-full">
          {card.cta.label}
        </Btn>
      </div>
    </article>
  )
}

export default function Contact() {
  const [city, region] = contact.location.split(',').map((part) => part.trim())
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-[3px] border-cafe-950">
        <Burlap tiles={4} />
        <Garland />
        <div className={`${WRAP} pb-12 pt-[clamp(6.75rem,11.5vw,12rem)] lg:pb-16`}>
          <h1 className="d4-stencil d4-display d4-ink d4-press text-[19vw] leading-[0.84]">
            <FitLine max={300}>{contactPage.title}</FitLine>
          </h1>
          <div className="mt-5 flex items-end justify-between gap-8">
            <p className="max-w-[40rem] text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold leading-[1.3]">{contactPage.subtitle}</p>
            <div className="hidden shrink-0 pb-1 pr-4 md:block">
              <Stamp top={city} bottom={region} rotate={-5} className="text-[1.25rem] text-cereza-600" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#F2E6CC] py-14 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-cover bg-center mix-blend-multiply lg:block"
          style={{ backgroundImage: bg(img.leavesContact) }}
        />
        <div className={`${WRAP} max-w-[1200px]`}>
          <div className="grid gap-x-12 gap-y-12 pr-[6px] lg:grid-cols-2">
            {contactPage.cards.map((card) => (
              <FreightTag key={card.key} card={card} />
            ))}
          </div>
        </div>
      </section>

      <Ribbon items={[brand.name, contact.location, contact.hours]} duration={44} />
    </>
  )
}
