import { Clock, FileDown, Handshake, Headset, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { Container, EXTERNAL, Glass, Glow, Spotlight, WhatsAppButton } from './parts/ui.jsx'

const ICONS = { ventas: Handshake, soporte: Headset }
const LINK =
  'inline-flex min-h-[44px] items-center underline decoration-white/25 underline-offset-[5px] transition-colors hover:text-pergamino-200 hover:decoration-pergamino-200'

// El correo solo puede partirse después de la @ (en pantallas muy angostas).
function Email({ value }) {
  const [user, domain] = value.split('@')
  if (!domain) return value
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  )
}

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex items-center gap-3.5 sm:gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-pergamino-200/25 bg-pergamino-200/[0.08] text-pergamino-200">
        <Icon size={19} aria-hidden="true" />
      </span>
      <span className="min-w-0 text-[15.5px] font-medium leading-snug text-cafe-50 sm:text-[17px]">
        <span className="sr-only">{label}: </span>
        {children}
      </span>
    </li>
  )
}

function ContactCard({ card }) {
  const Icon = ICONS[card.key] ?? Headset
  return (
    <Glass as="li" className="rounded-[30px] px-5 pb-6 sm:px-9 sm:pb-9">
      {/* El costal con cerezas del sitio original, ahora como insignia de la tarjeta */}
      <div className="relative -mt-14 h-[126px] w-[124px] sm:-mt-16 sm:h-[150px] sm:w-[148px]">
        <Glow className="left-1/2 top-1/2 h-[170%] w-[170%] -translate-x-1/2 -translate-y-1/2" strength={0.26} />
        <Img asset={img.burlapBox} alt="" className="relative h-full w-full object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]" />
        <span className="absolute inset-0 grid place-items-center pl-[14%] text-cafe-900">
          <Icon strokeWidth={1.75} aria-hidden="true" className="h-[42px] w-[42px] sm:h-[50px] sm:w-[50px]" />
        </span>
      </div>

      <h2 className="d2-display mt-6 text-[1.55rem] font-semibold leading-tight text-cafe-50 sm:text-[1.5rem] lg:text-[1.8rem]">{card.title}</h2>

      <ul className="mt-6 space-y-3.5">
        <Row icon={MapPin} label="Ubicación">
          {card.location}
        </Row>
        <Row icon={Phone} label="Teléfono">
          <a href={card.phoneHref} className={LINK}>
            {card.phoneDisplay}
          </a>
        </Row>
        <Row icon={Mail} label="Correo">
          <a href={card.emailHref} className={`${LINK} [overflow-wrap:anywhere]`}>
            <Email value={card.email} />
          </a>
        </Row>
        <Row icon={FileDown} label="Documento">
          <a href={card.download.href} {...EXTERNAL} className={LINK}>
            {card.download.label}
          </a>
        </Row>
      </ul>

      <WhatsAppButton href={card.cta.href} className="mt-8 w-full">
        {card.cta.label}
      </WhatsAppButton>
    </Glass>
  )
}

export default function Contact() {
  return (
    <section aria-labelledby="d2-contact-title" className="relative">
      <Glow
        pulse
        className="right-[-30%] top-[-6%] h-[620px] w-[620px] lg:right-[-6%] lg:top-[-12%] lg:h-[900px] lg:w-[900px]"
        strength={0.22}
      />
      <Glow className="left-[-34%] top-[42%] h-[640px] w-[640px] lg:left-[-14%] lg:h-[820px] lg:w-[820px]" color="154,111,72" strength={0.26} />

      <Container className="relative pb-20 pt-14 sm:pt-16 lg:pb-28 lg:pt-24">
        <div className="grid items-end gap-x-8 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:pb-20">
            <h1
              id="d2-contact-title"
              className="d2-display d2-gold-text text-[clamp(2.5rem,10.5vw,6rem)] font-semibold leading-[1.02] lg:text-[clamp(3.4rem,5.9vw,5.4rem)]"
            >
              {contactPage.title}
            </h1>
            <p className="d2-display mt-5 max-w-[26ch] text-[clamp(1.05rem,1.9vw,1.5rem)] font-light leading-[1.4] tracking-[-0.015em] text-cafe-50">
              {contactPage.subtitle}
            </p>
            <p className="mt-7 inline-flex min-h-[40px] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[15px] font-semibold text-cafe-100/90">
              <Clock size={16} aria-hidden="true" className="shrink-0 text-pergamino-300" />
              {contact.hours}
            </p>
          </div>

          {/* El cafetero al teléfono, de pie sobre el borde de las tarjetas */}
          <div className="pointer-events-none relative z-10 -mb-[4.6rem] ml-auto mt-2 w-[168px] sm:w-[230px] lg:col-span-5 lg:mr-[8%] lg:mt-0 lg:w-[300px] xl:w-[330px]">
            <Glow className="left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2" strength={0.3} />
            {[112, 140].map((size) => (
              <span
                key={size}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-pergamino-200/[0.16]"
                style={{ width: `${size}%` }}
              />
            ))}
            <Img asset={img.mascotPhone} eager className="relative h-auto w-full drop-shadow-[0_22px_26px_rgba(0,0,0,0.55)]" />
          </div>
        </div>

        <Spotlight as="ul" className="relative mt-16 grid gap-x-6 gap-y-24 md:grid-cols-2 lg:gap-x-8">
          {contactPage.cards.map((card) => (
            <ContactCard key={card.key} card={card} />
          ))}
        </Spotlight>
      </Container>
    </section>
  )
}
