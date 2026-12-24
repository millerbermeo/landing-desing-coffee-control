import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { Garland } from './Home.jsx'
import { Container, WhatsAppLink, external } from './parts/ui.jsx'

function InfoRow({ href, icon: Icon, children, newTab = false }) {
  const Tag = href ? 'a' : 'div' // la ubicación es solo informativa
  return (
    <li className="border-b border-cafe-200">
      <Tag
        {...(href ? { href, ...(newTab ? external : {}) } : {})}
        className="flex min-h-[68px] items-center gap-4 py-3 text-[1.0625rem] font-bold text-cafe-900 lg:text-[1.1875rem]"
      >
        <span className="d1-disc h-11 w-11 shrink-0">
          <Icon aria-hidden="true" size={18} />
        </span>
        <span className="min-w-0">
          <span className={href ? 'd1-ul' : ''}>{children}</span>
        </span>
      </Tag>
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="relative isolate overflow-clip bg-fondo-cosecha">
        <Garland />
        <Container className="relative pb-16 pt-[140px] lg:pb-24 lg:pt-[15vw]">
          <h1 className="d1-display-xl cc-line-mask overflow-clip text-[16.5vw] text-cafe-950 xl:text-[min(15.4vw,14rem)]">
            <span data-hero-line className="block">
              {contactPage.title}
            </span>
          </h1>
          <p data-hero-body className="d1-italic mt-5 text-[1.5rem] leading-[1.2] text-cafe-600 lg:mt-8 lg:text-[2.375rem]">
            {contactPage.subtitle}
          </p>
        </Container>
      </section>

      <section aria-label="Canales de contacto" className="relative overflow-clip">
        <div aria-hidden="true" data-burlap className="d1-burlap absolute -inset-y-[12%] inset-x-0" />
        <Container className="relative py-10 lg:py-24">
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            {contactPage.cards.map((card, i) => (
              <li key={card.key} data-card={i} className={i ? 'lg:mt-20' : 'lg:mb-20'}>
                <article className="flex h-full flex-col rounded-[24px] bg-fondo-cosecha p-6 shadow-[0_24px_50px_-26px_rgb(var(--cafe-950)/0.7)] sm:p-9 lg:p-12">
                  <h2 className="d1-display text-[clamp(2.75rem,4.8vw,4.5rem)] text-cafe-950">{card.title}</h2>
                  <ul className="mt-6 border-t border-cafe-900 lg:mt-8">
                    <InfoRow icon={MapPin}>{card.location}</InfoRow>
                    <InfoRow href={card.phoneHref} icon={Phone}>
                      {card.phoneDisplay}
                    </InfoRow>
                    <InfoRow href={card.emailHref} icon={Mail}>
                      {/* si no cabe en un renglón, el correo se parte después de la @ */}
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
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
