import { lazy } from 'react'
import { Clock, FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import Scene3D from '../../shared/three/Scene3D.jsx'
import { Garland } from './Home.jsx'
import { Chapter, Container, CopyButton, WhatsAppLink, external } from './parts/ui.jsx'
import cherryPoster from './three/cereza.webp'

const CherryScene = lazy(() => import('./three/CherryScene.jsx'))

// Para qué sirve cada canal
const ABOUT = {
  ventas: 'Planes, licencias y propuesta comercial.',
  soporte: 'Ayuda con el uso de la plataforma.',
}

function InfoRow({ href, icon: Icon, children, newTab = false, copy, copyLabel }) {
  const Tag = href ? 'a' : 'div' // la ubicación es solo informativa
  return (
    <li className="d1-info flex flex-wrap items-center justify-between gap-x-3 border-b">
      <Tag
        {...(href ? { href, ...(newTab ? external : {}) } : {})}
        className="flex min-h-[4.25rem] min-w-0 flex-1 basis-[15rem] items-center gap-4 py-3 text-[1.0625rem] font-bold"
      >
        <span className="d1-disc h-11 w-11 shrink-0">
          <Icon aria-hidden="true" size="1.125rem" />
        </span>
        <span className="min-w-0">
          <span className={href ? 'd1-ul' : ''}>{children}</span>
        </span>
      </Tag>
      {copy ? (
        <CopyButton value={copy} label={copyLabel} className="mb-2 ml-[3.25rem] sm:mb-0 sm:ml-0" />
      ) : null}
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="relative isolate overflow-clip bg-fondo-cosecha">
        <Garland />
        <Container className="relative grid items-center gap-x-10 gap-y-4 pb-8 pt-[7rem] sm:grid-cols-12 lg:pb-8 lg:pt-[11vw]">
          <div className="sm:col-span-8">
            <Chapter n="6" className="mb-9">Hablemos</Chapter>
            <h1 className="d1-display-xl cc-line-mask overflow-clip text-[14vw] text-cafe-950 sm:text-[9vw] xl:text-[min(8.6vw,8rem)]">
              <span data-hero-line className="block">
                {contactPage.title}
              </span>
            </h1>
            <div data-hero-body>
              <p className="d1-italic mt-4 max-w-[24ch] text-[1.5rem] leading-[1.25] text-cafe-600 lg:text-[2.125rem]">
                {contactPage.subtitle}
              </p>
              <p className="mt-5 flex items-center gap-3 text-[1rem] font-extrabold text-cafe-800">
                <Clock aria-hidden="true" size="1.125rem" className="shrink-0" />
                {contact.hours}
              </p>
            </div>
          </div>
          <div aria-hidden="true" className="hidden h-[17.5rem] sm:col-span-4 sm:block lg:h-[22.5rem]">
            <Scene3D scene={CherryScene} poster={cherryPoster} className="relative h-full w-full" />
          </div>
        </Container>
      </section>

      <section aria-label="Canales de contacto" className="relative overflow-clip">
        <div aria-hidden="true" data-burlap className="d1-burlap absolute -inset-y-[12%] inset-x-0" />
        <Container className="relative py-10 lg:py-20">
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            {contactPage.cards.map((card, i) => (
              <li key={card.key} data-card={i} className={i ? 'lg:mt-14' : 'lg:mb-14'}>
                <article
                  className={`flex h-full flex-col rounded-[1.75rem] p-6 shadow-[0_1.5rem_3.125rem_-1.625rem_rgb(var(--cafe-950)/0.7)] sm:p-9 lg:p-12 ${
                    i ? 'cc-oscuro d1-sheet-3 text-pergamino-100' : 'bg-fondo-cosecha text-cafe-900'
                  }`}
                >
                  <h2 className="d1-display text-[clamp(2.75rem,4.8vw,4.5rem)]">{card.title}</h2>
                  <p className={`mt-3 text-[1.0625rem] lg:text-[1.1875rem] ${i ? 'text-cafe-200' : 'text-cafe-700'}`}>{ABOUT[card.key]}</p>
                  <ul className="d1-info mt-6 border-t lg:mt-8">
                    <InfoRow icon={MapPin}>{card.location}</InfoRow>
                    <InfoRow href={card.phoneHref} icon={Phone} copy={card.phoneDisplay} copyLabel="Copiar número">
                      {card.phoneDisplay}
                    </InfoRow>
                    <InfoRow href={card.emailHref} icon={Mail} copy={card.email} copyLabel="Copiar correo">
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
