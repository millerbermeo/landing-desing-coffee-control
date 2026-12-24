import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { Container, RouteLine, WhatsAppLink } from './parts/ui.jsx'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function InfoRow({ href, icon: Icon, children, newTab = false }) {
  const rowClass =
    'group flex min-h-[60px] items-center gap-4 py-3 text-[1.0625rem] font-semibold text-cafe-900 lg:text-[1.1875rem]'
  const content = (
    <>
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cafe-200 text-cafe-700 ${
          href ? 'transition-colors group-hover:border-cafe-900 group-hover:bg-cafe-900 group-hover:text-[#FFFDF7]' : ''
        }`}
      >
        <Icon aria-hidden="true" size={18} />
      </span>
      <span className="min-w-0">{children}</span>
    </>
  )
  return (
    <li className="border-b border-cafe-200">
      {href ? (
        <a href={href} {...(newTab ? external : {})} className={`${rowClass} transition-colors hover:text-cafe-600`}>
          {content}
        </a>
      ) : (
        // La ubicación es solo informativa (igual que en el sitio original)
        <div className={rowClass}>{content}</div>
      )}
    </li>
  )
}

/* Tarjeta de presentación: en teléfono cada una lleva su propio marco de fique
   (como en el sitio original); en escritorio las dos descansan sobre una misma
   banda de fique. */
function CallingCard({ card }) {
  return (
    <li className="d1-burlap d1-burlap-sm rounded-[14px] p-3 lg:rounded-none lg:p-0">
      <article className="flex h-full flex-col rounded-[8px] bg-[#FFFDF7] p-6 shadow-[0_18px_40px_-22px_rgba(36,24,21,0.55)] sm:p-9 lg:p-12">
        <h2 className="d1-display text-[clamp(2.5rem,4.4vw,4rem)] text-cafe-950">{card.title}</h2>
        <ul className="mt-6 border-t border-cafe-900 lg:mt-8">
          <InfoRow icon={MapPin}>
            {card.location}
          </InfoRow>
          <InfoRow href={card.phoneHref} icon={Phone}>
            <span className="lining-nums">{card.phoneDisplay}</span>
          </InfoRow>
          <InfoRow href={card.emailHref} icon={Mail}>
            {/* si no cabe en un renglón, el correo se parte justo después de la @ */}
            {card.email.split('@')[0]}@<wbr />
            {card.email.split('@')[1]}
          </InfoRow>
          <InfoRow href={card.download.href} icon={FileDown} newTab>
            {card.download.label}
          </InfoRow>
        </ul>
        <WhatsAppLink href={card.cta.href} className="mt-8 w-full sm:w-auto sm:self-start lg:mt-10">
          {card.cta.label}
        </WhatsAppLink>
      </article>
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="relative overflow-x-clip">
        <Container className="relative pt-8 md:pt-10 lg:pt-14">
          <h1 className="d1-display-xl d1-rise text-[16.5vw] text-cafe-950 sm:text-[13.5vw] xl:text-[min(13.5vw,12.25rem)]">
            {contactPage.title}
          </h1>
          <div className="mt-4 flex items-end justify-between gap-10 lg:mt-6">
            <p
              className="d1-italic d1-rise max-w-[22ch] text-[1.5rem] leading-[1.2] text-cafe-600 sm:max-w-none md:text-[1.875rem] lg:text-[2.25rem]"
              style={{ '--d1-i': 1 }}
            >
              {contactPage.subtitle}
            </p>
            <RouteLine flip className="-mb-6 hidden w-[23rem] shrink-0 lg:block" />
          </div>
        </Container>
      </section>

      <section aria-label="Canales de contacto" className="relative mt-12 lg:mt-20">
        <div aria-hidden="true" className="d1-burlap d1-burlap-lg absolute inset-x-0 bottom-0 top-16 hidden lg:block" />
        <Container className="relative lg:pb-20">
          <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-10">
            {contactPage.cards.map((card) => (
              <CallingCard key={card.key} card={card} />
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
