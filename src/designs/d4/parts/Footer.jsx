import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { brand, contact, links, loginLabel, nav, topbar, whatsappFab } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { Socials } from './Header.jsx'
import { Burlap, Stamp, WRAP } from './ui.jsx'

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }
const LINK = 'flex min-h-[44px] items-center gap-2.5 underline-offset-4 hover:text-pergamino-300 hover:underline'

export default function Footer() {
  const [city, region] = contact.location.split(',').map((part) => part.trim())

  return (
    <footer className="d4-on-dark bg-cafe-950 text-pergamino-100">
      {/* Franja de fique con el recorrido del café (como en el sitio original) */}
      <div className="relative isolate border-y-[3px] border-cafe-950 py-10 lg:py-14">
        <Burlap tiles={3} />
        <div className={WRAP}>
          <div
            role="group"
            tabIndex={0}
            aria-label={img.mascotTimeline.alt}
            className="d4-scroll overflow-x-auto border-[3px] border-cafe-950 bg-[#FFF9EA] shadow-[6px_6px_0_#241815]"
            style={{ '--d4-focus': '#241815' }}
          >
            <Img asset={img.mascotTimeline} className="h-auto w-full min-w-[760px] px-5 py-6 lg:px-10 lg:py-8" />
          </div>
        </div>
      </div>

      <div className={`${WRAP} grid gap-x-10 gap-y-12 py-14 lg:grid-cols-12 lg:py-20`}>
        <div className="lg:col-span-5">
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="inline-block">
            <Img asset={img.logo} alt="" className="h-20 w-auto lg:h-24" />
          </PageLink>
          <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-[1.6] sm:text-[1.125rem]">{brand.description}</p>
          <div className="mt-9 pl-2">
            <Stamp top={city} bottom={region} rotate={-4} ink={false} className="text-[1rem] text-pergamino-300" />
          </div>
        </div>

        <nav aria-label="Pie de página" className="lg:col-span-3">
          <h2 className="d4-stencil text-[1.625rem] text-pergamino-300">Menú</h2>
          <ul className="mt-3">
            {nav.map((item) => (
              <li key={item.label}>
                {item.type === 'page' ? (
                  <PageLink page={item.page} className={LINK}>
                    {item.label}
                  </PageLink>
                ) : (
                  <a href={item.href} {...EXTERNAL} className={LINK}>
                    {item.label}
                    <ArrowUpRight size={16} aria-hidden="true" className="opacity-70" />
                    <span className="sr-only"> (abre en una pestaña nueva)</span>
                  </a>
                )}
              </li>
            ))}
            <li>
              <a href={links.login} {...EXTERNAL} className={LINK}>
                {loginLabel}
                <ArrowUpRight size={16} aria-hidden="true" className="opacity-70" />
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="d4-stencil text-[1.625rem] text-pergamino-300">Contacto</h2>
          <ul className="mt-3">
            <li>
              <a href={links.whatsapp} {...EXTERNAL} className={`${LINK} font-semibold`}>
                <WhatsAppIcon size={19} aria-hidden="true" className="shrink-0 text-hoja-400" />
                {topbar.supportLabel}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className={LINK}>
                <span className="d4-stencil text-[1.5rem] tracking-[0.03em]">{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className={`${LINK} break-all`}>
                <Mail size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
                {contact.email}
              </a>
            </li>
            <li className="flex min-h-[44px] items-center gap-2.5">
              <Clock size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
              {contact.hours}
            </li>
            <li className="flex min-h-[44px] items-center gap-2.5">
              <MapPin size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
              {contact.location}
            </li>
          </ul>
          <Socials className="mt-5" />
        </div>
      </div>

      <div aria-hidden="true" className="d4-stripes" />
      <div className={`${WRAP} pb-24 pt-5 text-[0.9375rem] text-pergamino-100/85 sm:pb-28`}>
        <p className="sm:text-right">{brand.copyright}</p>
      </div>
    </footer>
  )
}

/** Botón flotante de WhatsApp (abajo a la derecha; la izquierda es del interruptor). */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappFab.href}
      {...EXTERNAL}
      aria-label={whatsappFab.label}
      className="d4-btn !fixed bottom-5 right-5 z-40 !flex h-[58px] w-[58px] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <span className="d4-btn__face h-full bg-hoja-500 text-cafe-950">
        <WhatsAppIcon size={32} aria-hidden="true" />
      </span>
    </a>
  )
}
