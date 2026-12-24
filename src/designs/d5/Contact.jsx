import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { Bean, Button, Container, external } from './parts/ui.jsx'

function Row({ icon: Icon, href, out = false, children }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li className="border-t border-cafe-200">
      <Tag {...(href ? { href, ...(out ? external : {}) } : {})} className={`relative flex min-h-[76px] items-center justify-between gap-4 text-[1.125rem] font-medium lg:min-h-[88px] lg:text-[1.375rem] ${href ? 'd5-row' : ''}`}>
        {href ? <Bean size={16} className="d5-row-bean absolute left-0" /> : null}
        <span className="d5-row-text min-w-0">{children}</span>
        <Icon aria-hidden="true" size={22} strokeWidth={1.8} className="shrink-0 text-cereza-600" />
      </Tag>
    </li>
  )
}

export default function Contact() {
  return (
    <Container className="pb-12 pt-[140px] lg:pt-[190px]">
      <h1 data-hero-title className="d5-type text-[15.5vw] lg:text-[min(13.6vw,14rem)]">
        {contactPage.title}
      </h1>
      <div aria-hidden="true" data-hero-route className="relative mt-6 overflow-hidden py-3 lg:mt-10">
        <div data-hero-dots className="d5-dots-x w-full" />
        <span data-hero-bean className="absolute right-0 top-1/2 -mt-[14px]">
          <Bean size={20} />
        </span>
      </div>
      <p data-hero-fade className="mt-5 max-w-[34rem] text-[1.375rem] font-medium leading-[1.4] text-cafe-700 lg:text-[1.625rem]">
        {contactPage.subtitle}
      </p>
      <ul className="mt-20 grid gap-x-24 gap-y-24 lg:mt-32 lg:grid-cols-2">
        {contactPage.cards.map((card) => (
          <li key={card.key} data-fade>
            <h2 className="d5-type text-[2.75rem] lg:text-[3.75rem]">{card.title}</h2>
            <ul className="mt-9 border-b border-cafe-200">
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
            <Button whatsapp href={card.cta.href} wrapClassName="mt-10 w-full sm:w-auto">
              {card.cta.label}
            </Button>
          </li>
        ))}
      </ul>
    </Container>
  )
}
