import { ArrowRight, ArrowUpRight, Clock, Headset, Mail, Phone } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { brand, contact, links, loginLabel, nav, topbar, whatsappFab } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { EXT, GRID, SocialLinks, Tile, WRAP, cx } from './ui.jsx'

const FOOT_LINK =
  'group flex min-h-[48px] items-center justify-between gap-3 border-t border-cafe-900/10 py-2 font-gabarito text-[1.3rem] font-bold tracking-[-0.01em] text-cafe-950'

function FootArrow({ external }) {
  const Icon = external ? ArrowUpRight : ArrowRight
  return <Icon size={18} strokeWidth={2.3} aria-hidden="true" className="d3-nudge shrink-0 text-cafe-500" />
}

export default function Footer() {
  return (
    <footer className={cx(WRAP, 'mt-20 pb-28 lg:mt-28 lg:pb-10')}>
      <div className={GRID}>
        {/* Costal de fique: marca y descripción */}
        <Tile material="burlap" className="col-span-2 flex flex-col justify-between gap-8 p-7 sm:p-10 md:col-span-6 lg:col-span-5 lg:p-12">
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="w-fit rounded-2xl">
            <Img asset={img.logo} alt="Coffee Control" className="h-auto w-[200px] lg:w-[250px]" />
          </PageLink>
          <p className="max-w-[34ch] text-[17px] font-semibold leading-[1.5] lg:text-[19px]">{brand.description}</p>
        </Tile>

        {/* Enlaces */}
        <Tile as="nav" aria-label="Pie de página" material="white" className="col-span-2 p-6 sm:p-8 md:col-span-3 lg:col-span-3 lg:p-9">
          <ul className="-mt-2 [&>li:first-child>a]:border-t-0">
            {nav.map((item) => (
              <li key={item.label}>
                {item.type === 'page' ? (
                  <PageLink page={item.page} className={FOOT_LINK}>
                    {item.label}
                    <FootArrow />
                  </PageLink>
                ) : (
                  <a href={item.href} {...EXT} className={FOOT_LINK}>
                    {item.label}
                    <FootArrow external />
                  </a>
                )}
              </li>
            ))}
            <li>
              <a href={links.login} {...EXT} className={FOOT_LINK}>
                {loginLabel}
                <FootArrow external />
              </a>
            </li>
          </ul>
        </Tile>

        {/* Contacto y redes */}
        <Tile material="espresso" className="col-span-2 flex flex-col justify-between gap-8 p-6 sm:p-8 md:col-span-3 lg:col-span-4 lg:p-9">
          <ul className="space-y-1 text-[16px] font-medium text-cafe-50 lg:text-[17px]">
            <li className="flex min-h-[44px] items-center gap-3">
              <Clock size={18} aria-hidden="true" className="shrink-0 text-pergamino-200" />
              {topbar.hours}
            </li>
            <li>
              <a href={contact.phoneHref} className="flex min-h-[44px] items-center gap-3 underline-offset-4 hover:underline">
                <Phone size={18} aria-hidden="true" className="shrink-0 text-pergamino-200" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex min-h-[44px] items-center gap-3 break-all underline-offset-4 hover:underline">
                <Mail size={18} aria-hidden="true" className="shrink-0 text-pergamino-200" />
                {topbar.email}
              </a>
            </li>
            <li>
              <a href={links.whatsapp} {...EXT} className="flex min-h-[44px] items-center gap-3 underline-offset-4 hover:underline">
                <Headset size={18} aria-hidden="true" className="shrink-0 text-pergamino-200" />
                {topbar.supportLabel}
              </a>
            </li>
          </ul>
          <SocialLinks className="gap-2" itemClassName="h-12 w-12 bg-white/10 text-pergamino-100 hover:bg-white/20" size={19} />
        </Tile>

        {/* La línea de tiempo del café, a todo el ancho (en móvil se desliza) */}
        <Tile material="white" className="col-span-2 md:col-span-6 lg:col-span-12">
          <div
            className="d3-scroll-x px-6 py-7 sm:px-10 lg:px-12 lg:py-10"
            role="group"
            aria-label="Recorrido del café"
            tabIndex={0}
          >
            <Img asset={img.mascotTimeline} className="h-auto w-[760px] max-w-none md:w-full md:max-w-full" />
          </div>
        </Tile>
      </div>

      <p className="mt-6 text-center text-[14.5px] font-medium text-cafe-700">{brand.copyright}</p>
    </footer>
  )
}

// Botón flotante de WhatsApp (abajo a la derecha; la esquina izquierda es del interruptor)
export function Fab() {
  return (
    <a
      href={whatsappFab.href}
      {...EXT}
      aria-label={whatsappFab.label}
      data-d3-outside
      className="fixed bottom-4 right-4 z-[60] grid h-14 w-14 place-items-center rounded-full bg-hoja-500 text-cafe-950 ring-4 ring-[#F5EFE2] transition-transform duration-300 hover:scale-110 motion-reduce:transition-none motion-reduce:hover:scale-100 lg:bottom-6 lg:right-6 lg:h-16 lg:w-16"
    >
      <WhatsAppIcon aria-hidden="true" className="h-7 w-7 lg:h-8 lg:w-8" />
    </a>
  )
}
