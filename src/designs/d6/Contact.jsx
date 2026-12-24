import { FileDown, Headset, Mail, MapPin, Phone, ShoppingBag } from 'lucide-react'
import { contact, contactPage, vitrina } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import CallMe from './parts/CallMe.jsx'
import { Button, Container, Sign, Title, Waves, external } from './parts/ui.jsx'

const SIGNS = { ventas: { Icon: ShoppingBag, tone: 'miel' }, soporte: { Icon: Headset, tone: 'cereza' } }

function Row({ icon: Icon, href, out = false, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li>
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className={`flex min-h-[52px] items-center gap-3.5 text-[1.0625rem] ${href ? 'd6-link' : ''}`}>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-pergamino-200 text-cafe-900">
          <Icon size={19} strokeWidth={2.1} />
        </span>
        <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      </Tag>
    </li>
  )
}

export default function Contact() {
  return (
    <>
      <section className="d6-hero relative isolate">
        <span aria-hidden="true" className="d6-leaves absolute inset-0 -z-10" style={{ backgroundImage: bg(img.leavesContact) }} />
        <Waves className="-z-10 text-pergamino-500" />
        <Container className="grid items-end gap-x-10 gap-y-6 pt-12 sm:grid-cols-[1fr_auto] lg:pt-16">
          <div className="pb-4 sm:pb-20 lg:pb-28">
            <Title as="h1" data-hero text={contactPage.title} hi={contactPage.title} className="text-[2.875rem] sm:text-[4rem] lg:text-[5rem]" />
            <p data-hero className="mt-5 max-w-[28rem] text-[1.25rem] text-cafe-800">
              {contactPage.subtitle}
            </p>
            <p data-hero className="mt-3 font-medium text-cafe-700">
              {contact.hours}
            </p>
          </div>
          <div className="relative mx-auto w-[210px] sm:mx-0 sm:w-[240px] lg:mr-20 lg:w-[270px]">
            <span aria-hidden="true" data-hero-disc className="absolute inset-x-[-12%] bottom-0 aspect-[1.12] rounded-t-full bg-pergamino-400" />
            <div data-hero-art className="relative">
              <Img asset={img.mascotPhone} eager className="h-auto w-full" />
            </div>
          </div>
        </Container>
      </section>
      <section aria-label={vitrina.callMe.title} className="cc-oscuro relative isolate overflow-hidden bg-cafe-950 py-12 text-claro">
        <Waves className="-z-10 text-pergamino-200" />
        <Container className="!max-w-[1000px]">
          <CallMe />
        </Container>
      </section>
      <section className="py-20 lg:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {contactPage.cards.map((card) => {
              const { Icon, tone } = SIGNS[card.key]
              return (
                <li key={card.key} data-reveal className="d6-module !items-stretch !p-6 !text-left sm:!p-10">
                  <Sign as="h2" icon={Icon} tone={tone} className="self-start text-[1.5rem]">
                    {card.title}
                  </Sign>
                  <ul className="mt-8 flex-1 space-y-2">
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
                  <Button tone="wa" href={card.cta.href} className="mt-8 w-full sm:w-auto sm:self-start">
                    {card.cta.label}
                  </Button>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
    </>
  )
}
