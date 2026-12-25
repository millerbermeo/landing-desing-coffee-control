import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { HangingLeaves } from './Home.jsx'
import { Container, Layer, Stamp, WhatsAppButton, external } from './parts/ui.jsx'

const HEAD = ['bg-cereza-700 text-pergamino-100', 'bg-cafe-950 text-pergamino-200']

function Row({ icon: Icon, href, out = false, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="border-t-2 border-dashed border-fique-400 first:border-t-0">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className="flex min-h-[66px] items-center gap-4 py-3 text-[1.0625rem] font-semibold lg:text-[1.1875rem]">
        <Icon aria-hidden="true" size={22} strokeWidth={2.3} className="shrink-0 text-cereza-700" />
        <span className="min-w-0">
          <span className={href ? 'd4-ul' : ''}>{children}</span>
        </span>
      </Tag>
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
      <Container className="relative pb-24 pt-[150px] lg:pb-36 lg:pt-[min(12.5vw,18svh)]">
        <Layer depth={0.25}>
          <Stamp as="h1" lines={[contactPage.title]} className="text-[17.6vw] text-cafe-950 lg:text-[min(16vw,17rem)]" />
        </Layer>
        <p data-hero-in className="d4-cap mt-4 w-fit bg-cereza-700 px-4 py-2.5 text-[1.0625rem] !leading-snug text-pergamino-100 lg:text-[clamp(1.25rem,1.9vw,2rem)]">
          {contactPage.subtitle}
        </p>
        <ul className="d4-3d mt-14 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-14">
          {contactPage.cards.map((card, i) => (
            <li key={card.key} data-sack className={i ? 'lg:mt-24' : ''}>
              <Layer depth={i ? 0.7 : 0.45}>
                <article data-hang className="bg-fondo-fique shadow-[0_40px_60px_-30px_rgb(var(--cafe-950)/0.95)]">
                  <h2 className={`d4-type px-7 py-7 text-[3.5rem] lg:px-10 lg:text-[min(5.6vw,6rem)] ${HEAD[i]}`}>{card.title}</h2>
                  <ul className="px-7 pt-3 lg:px-10">
                    <Row icon={MapPin}>{card.location}</Row>
                    <Row icon={Phone} href={card.phoneHref}>
                      {card.phoneDisplay}
                    </Row>
                    <Row icon={Mail} href={card.emailHref}>
                      {card.email.split('@')[0]}@<wbr />
                      {card.email.split('@')[1]}
                    </Row>
                    <Row icon={FileDown} href={card.download.href} out>
                      {card.download.label}
                    </Row>
                  </ul>
                  <div className="px-7 pb-9 pt-5 lg:px-10">
                    <WhatsAppButton href={card.cta.href} wrapClassName="w-[calc(100%-7px)] sm:w-auto">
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
