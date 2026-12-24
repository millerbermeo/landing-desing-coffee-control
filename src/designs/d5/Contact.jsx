import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { CoffeeBeanIcon } from '../../shared/icons.jsx'
import { ColombiaMap, EXT, EmailText, MobileStop, Pin, WhatsAppButton, Wrap } from './parts/ui.jsx'

// Vista Contacto: la última parada. La ruta baja desde la guirnalda, pasa por
// el título y se abre en un ramal con dos destinos: Ventas y Soporte técnico.

function ContactCard({ card }) {
  const rowLink = 'inline-flex min-h-[44px] items-center gap-3.5 hover:text-cereza-600'
  const rowIcon = 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-cereza-600 ring-1 ring-cafe-950/10'
  return (
    <li className="relative flex flex-col">
      <span aria-hidden="true" className="d5-stopnum relative z-[1] ml-8 !text-pergamino-200 max-lg:!hidden">
        <CoffeeBeanIcon size={24} style={{ '--bean-crease': '#A3161A' }} />
      </span>
      <article className="relative flex grow flex-col overflow-hidden rounded-[28px] bg-cafe-50 p-6 sm:p-9 lg:mt-5 lg:rounded-[36px] lg:p-11">
        {/* El costal con cerezas que enmarcaba las tarjetas originales */}
        <Img
          asset={img.burlapBox}
          alt=""
          className="pointer-events-none absolute -right-8 -top-10 h-auto w-[150px] rotate-[14deg] sm:w-[200px] lg:-right-9 lg:-top-11 lg:w-[170px] xl:-right-10 xl:-top-12 xl:w-[230px]"
        />
        <h2 className="d5-display relative max-w-[70%] text-[clamp(2.5rem,11vw,3.5rem)] lg:max-w-none lg:whitespace-nowrap lg:text-[clamp(2.5rem,3.9vw,3.75rem)]">
          {card.title}
        </h2>

        <ul className="relative mt-8 space-y-2 text-[1.0625rem] text-cafe-950 lg:mt-10 lg:text-lg">
          <li className="flex min-h-[44px] items-center gap-3.5">
            <span className={rowIcon}>
              <MapPin size={19} aria-hidden="true" />
            </span>
            {card.location}
          </li>
          <li>
            <a href={card.phoneHref} className={rowLink}>
              <span className={rowIcon}>
                <Phone size={19} aria-hidden="true" />
              </span>
              <span className="d5-num text-[2rem] lg:text-[2.5rem]">{card.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={card.emailHref} className={`${rowLink} text-[1rem] sm:text-[1.0625rem] lg:text-lg`}>
              <span className={rowIcon}>
                <Mail size={19} aria-hidden="true" />
              </span>
              <EmailText value={card.email} />
            </a>
          </li>
          <li>
            <a href={card.download.href} {...EXT} className={`${rowLink} font-semibold underline decoration-cereza-600 decoration-2 underline-offset-4`}>
              <span className={rowIcon}>
                <FileDown size={19} aria-hidden="true" />
              </span>
              <span>
                {card.download.label}
                <span className="sr-only"> (abre en otra pestaña)</span>
              </span>
            </a>
          </li>
        </ul>

        <div className="relative mt-auto pt-9">
          <WhatsAppButton href={card.cta.href} className="min-h-[60px] w-full px-8 text-[1.125rem] sm:w-auto">
            {card.cta.label}
          </WhatsAppButton>
        </div>
      </article>
    </li>
  )
}

export default function Contact() {
  return (
    <section data-route-section className="relative overflow-hidden">
      <div aria-hidden="true" className="d5-garland" style={{ backgroundImage: bg(img.foliage) }} />
      <Wrap className="pb-12 pt-8 lg:pb-24 lg:pt-6">
        <span aria-hidden="true" data-route-start className="d5-anchor -top-14" />

        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MobileStop />
            <h1 className="d5-display relative text-[clamp(3.75rem,18vw,6rem)] lg:text-[clamp(6rem,11vw,10.5rem)]">
              <Pin cap />
              {contactPage.title}
            </h1>
            <p className="d5-display d5-thin mt-4 max-w-[22ch] text-[clamp(1.625rem,6.4vw,2.25rem)] !leading-[1.08] lg:mt-6 lg:text-[clamp(2rem,3vw,2.75rem)]">
              {contactPage.subtitle}
            </p>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <ColombiaMap className="ml-auto w-[min(100%,270px)]" />
          </div>
        </div>
      </Wrap>

      {/* Ramal con los dos destinos */}
      <div className="relative z-[2]">
        <span aria-hidden="true" data-route-pin className="d5-pin d5-junction" />
        <Wrap className="pb-20 lg:pb-28">
          <span aria-hidden="true" className="d5-dots-x absolute -left-9 right-[calc(50%-66px)] top-[19px] hidden lg:block" />
          <ul className="relative grid gap-5 lg:grid-cols-2 lg:gap-6">
            {contactPage.cards.map((card) => (
              <ContactCard key={card.key} card={card} />
            ))}
          </ul>
        </Wrap>
      </div>
    </section>
  )
}
