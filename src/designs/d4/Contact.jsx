import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { HangingLeaves } from './Home.jsx'
import { Container, Layer, CopyButton, Stamp, WhatsAppButton, external } from './parts/ui.jsx'

const HEAD = ['bg-cereza-700 text-pergamino-100', 'bg-cafe-950 text-pergamino-200']

function Row({ icon: Icon, href, out = false, copy, what, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="flex items-center gap-3 border-t-2 border-dashed border-fique-400 first:border-t-0">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className="d4-line flex min-h-[4rem] min-w-0 flex-1 items-center gap-4 py-3 text-[1.0625rem] font-semibold lg:text-[1.1875rem]">
        <Icon aria-hidden="true" size="1.375rem" strokeWidth={2.3} className="shrink-0 text-cereza-700" />
        <span className="min-w-0">
          <span className={href ? 'd4-ul' : ''}>{children}</span>
        </span>
      </Tag>
      {copy ? <CopyButton value={copy} what={what} className="d4-copybtn-sm" /> : null}
    </li>
  )
}

export default function Contact() {
  return (
    <div className="d4-stage relative z-[1] bg-fique-400">
      <Layer depth={-0.25} className="absolute -inset-[4%]">
        <div className="d4-burlap d4-burlap-top h-full w-full" />
      </Layer>
      <HangingLeaves />
      <Container className="relative pb-24 pt-[8.125rem] lg:pb-32 lg:pt-[min(9vw,15svh)]">
        <Layer depth={0.25}>
          <Stamp as="h1" lines={[contactPage.title]} className="d4-title text-[16.4vw] text-cafe-950 lg:text-[min(11vw,22svh,11.5rem)]" />
        </Layer>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
          <p data-hero-in className="d4-cap w-fit bg-cereza-700 px-4 py-2.5 text-[1.0625rem] !leading-snug text-pergamino-100 lg:text-[clamp(1.125rem,1.5vw,1.5rem)]">
            {contactPage.subtitle}
          </p>
          <p data-hero-in className="w-fit bg-fondo-fique px-3 py-1.5 font-semibold">
            {contact.hours}
          </p>
        </div>
        <ul className="d4-3d mt-10 grid gap-8 lg:mt-[6svh] lg:grid-cols-2 lg:gap-12">
          {contactPage.cards.map((card, i) => (
            <li key={card.key} data-sack className={i ? 'lg:mt-14' : ''}>
              <Layer depth={i ? 0.7 : 0.45}>
                <article data-hang className="bg-fondo-fique shadow-[0_2.5rem_3.75rem_-1.875rem_rgb(var(--cafe-950)/0.95)]">
                  <header className={`flex items-center justify-between gap-4 px-7 py-5 lg:px-10 ${HEAD[i]}`}>
                  <h2 className="d4-type text-[3.5rem] lg:text-[min(5vw,5.25rem)]">{card.title}</h2>
                  <Img asset={i ? img.mascotPhone : img.mascotFace} alt="" className="d4-face h-[4.5rem] w-auto shrink-0 lg:h-[5.75rem]" />
                </header>
                  <ul className="px-7 pt-3 lg:px-10">
                    <Row icon={MapPin}>{card.location}</Row>
                    <Row icon={Phone} href={card.phoneHref} copy={card.phoneDisplay} what={`el teléfono de ${card.title}`}>
                      {card.phoneDisplay}
                    </Row>
                    <Row icon={Mail} href={card.emailHref} copy={card.email} what={`el correo de ${card.title}`}>
                      {card.email.split('@')[0]}@<wbr />
                      {card.email.split('@')[1]}
                    </Row>
                    <Row icon={FileDown} href={card.download.href} out>
                      {card.download.label}
                    </Row>
                  </ul>
                  <div className="px-7 pb-9 pt-5 lg:px-10">
                    <WhatsAppButton href={card.cta.href} wrapClassName="w-[calc(100%-0.4375rem)] sm:w-auto">
                      {card.cta.label}
                    </WhatsAppButton>
                  </div>
                </article>
              </Layer>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
