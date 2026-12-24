import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import CallMe from './parts/CallMe.jsx'
import { Button, Container, external } from './parts/ui.jsx'

function Row({ icon: Icon, href, out = false, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="border-t border-cafe-950/10">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className={`flex min-h-[64px] items-center gap-4 text-[1.0625rem] ${href ? 'd6-row' : ''}`}>
        <Icon aria-hidden="true" size={20} strokeWidth={1.9} className="shrink-0 text-cafe-600" />
        <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      </Tag>
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="cc-oscuro overflow-clip bg-cafe-950 text-claro">
        <Container className="grid items-end gap-x-16 gap-y-10 pt-14 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
          <div className="lg:pb-24">
            <h1 data-hero-title className="d6-title text-[clamp(3rem,14.5vw,5rem)] !leading-[0.98] !tracking-[-0.05em] lg:text-[clamp(5rem,7.6vw,7.25rem)]">
              {contactPage.title}
            </h1>
            <p data-hero className="mt-6 max-w-[28rem] text-[1.25rem] leading-snug text-claro-2">
              {contactPage.subtitle}
            </p>
            <p data-hero className="mt-4 font-semibold">
              {contact.hours}
            </p>
          </div>
          <div>
            <div data-hero-art className="mx-auto -mb-4 w-[190px] lg:ml-0 lg:mr-auto lg:w-[210px]">
              <Img asset={img.mascotPhone} eager className="h-auto w-full" />
            </div>
            <div className="relative -mx-5 bg-superficie-oscura p-6 pb-12 sm:mx-0 sm:rounded-t-[28px] sm:p-8">
              <CallMe />
            </div>
          </div>
        </Container>
      </section>
      <section className="py-20 lg:py-28">
        <Container>
          <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {contactPage.cards.map((card) => (
              <li key={card.key} data-reveal className="flex flex-col rounded-[28px] bg-cafe-50 p-6 sm:p-10">
                <h2 className="d6-title text-[2rem] sm:text-[2.5rem]">{card.title}</h2>
                <ul className="mt-8 flex-1">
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
