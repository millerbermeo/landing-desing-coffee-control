import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Clock, Headset, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { brand, contact, links, loginLabel, nav, referencePrices, topbar, whatsappFab } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { CoffeeBeanIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { EXT, EmailText, Wrap } from './ui.jsx'

// Cabecera, pie y piezas fijas que comparten Inicio y Contacto.

const SOCIALS = [
  { key: 'facebook', label: 'Facebook de Coffee Control', href: links.facebook, Icon: FacebookIcon },
  { key: 'instagram', label: 'Instagram de Coffee Control', href: links.instagram, Icon: InstagramIcon },
  { key: 'whatsapp', label: 'WhatsApp de Coffee Control', href: links.whatsapp, Icon: WhatsAppIcon },
]

function Socials({ className = '', itemClassName = '' }) {
  return (
    <ul className={`flex items-center ${className}`}>
      {SOCIALS.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a href={href} {...EXT} aria-label={label} className={`grid place-items-center rounded-full ${itemClassName}`}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Franja superior (escritorio): redes, soporte, correo y horario. */
export function UtilityBar() {
  return (
    <div className="d5-dark hidden bg-cafe-950 text-cafe-100 lg:block">
      <Wrap>
        <div className="flex h-10 items-center justify-between text-[0.8125rem]">
          <div className="flex items-center gap-5">
            <Socials className="-ml-2 gap-0.5" itemClassName="h-8 w-8 text-[0.95rem] hover:text-pergamino-200" />
            <a
              href={links.whatsapp}
              {...EXT}
              className="inline-flex items-center gap-2 font-semibold text-pergamino-200 hover:underline"
            >
              <Headset size={15} aria-hidden="true" />
              {topbar.supportLabel}
            </a>
          </div>
          <div className="flex items-center gap-7">
            <a href={contact.emailHref} className="inline-flex items-center gap-2 hover:text-pergamino-200">
              <Mail size={15} aria-hidden="true" />
              {topbar.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Clock size={15} aria-hidden="true" />
              {topbar.hours}
            </span>
          </div>
        </div>
      </Wrap>
    </div>
  )
}

/**
 * Cinta "Precios de referencia". Solo aparece cuando `referencePrices.items`
 * (src/data/content.js) tiene valores.
 */
export function ReferenceStrip() {
  const items = referencePrices.items
  if (!items || items.length === 0) return null
  return (
    <div className="relative z-[2] flex items-stretch border-b border-cafe-950/10 bg-pergamino-100 text-[0.9375rem] text-cafe-950">
      <p className="d5-label flex shrink-0 items-center gap-2 bg-cereza-600 px-4 py-2.5 text-white sm:px-6">
        <CoffeeBeanIcon size={16} style={{ '--bean-crease': '#A3161A' }} />
        {referencePrices.label}
      </p>
      <Marquee duration={Math.max(24, items.length * 9)} repeat={4} className="flex min-w-0 flex-1 items-center">
        <ul className="flex items-center">
          {items.map((item) => (
            <li key={item.label} className="flex items-baseline gap-2 whitespace-nowrap px-6">
              <span className="text-cafe-800">{item.label}</span>
              <span className="d5-num text-[1.125rem]">{item.value}</span>
            </li>
          ))}
        </ul>
      </Marquee>
    </div>
  )
}

function NavItem({ item, className, onNavigate, showExternal = true }) {
  if (item.type === 'page') {
    return (
      <PageLink page={item.page} className={className} onClick={onNavigate}>
        {item.label}
      </PageLink>
    )
  }
  return (
    <a href={item.href} {...EXT} className={className} onClick={onNavigate}>
      {item.label}
      {showExternal && <ArrowUpRight size={15} aria-hidden="true" className="opacity-50" />}
      <span className="sr-only"> (abre en otra pestaña)</span>
    </a>
  )
}

function LoginLink({ className = '', onClick }) {
  return (
    <a
      href={links.login}
      {...EXT}
      onClick={onClick}
      className={`d5-btn inline-flex items-center gap-2.5 rounded-full bg-cafe-950 py-1.5 pl-1.5 pr-5 font-semibold text-white hover:bg-cafe-800 ${className}`}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pergamino-200">
        <Img asset={img.mascotFace} alt="" eager className="h-6 w-auto" />
      </span>
      {loginLabel}
    </a>
  )
}

/** Cabecera flotante: una píldora blanca sobre la guirnalda. */
export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const closeRef = useRef(null)
  const wasOpen = useRef(false)

  const close = useCallback(() => setOpen(false), [])
  useLockBodyScroll(open)
  useEscape(open, close)

  // Al abrir, el foco entra al menú; al cerrar, vuelve al botón.
  useEffect(() => {
    if (open) closeRef.current?.focus()
    else if (wasOpen.current) toggleRef.current?.focus()
    wasOpen.current = open
  }, [open])

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-50 h-[76px] pt-3">
        <Wrap>
          <div className="pointer-events-auto flex h-[60px] items-center justify-between gap-4 rounded-full bg-white/95 pl-5 pr-2 shadow-[0_14px_40px_-16px_rgba(36,24,21,0.5)] ring-1 ring-cafe-950/10 backdrop-blur lg:pl-7">
            <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="flex h-11 shrink-0 items-center rounded-lg">
              <Img asset={img.logo} alt="Coffee Control" eager className="h-10 w-auto lg:h-11" />
            </PageLink>

            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((item) => (
                  <li key={item.label}>
                    <NavItem
                      item={item}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-base font-medium text-cafe-900 hover:bg-cafe-50 aria-[current=page]:bg-cereza-600 aria-[current=page]:font-semibold aria-[current=page]:text-white"
                    />
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <LoginLink className="hidden text-[0.9375rem] sm:inline-flex" />
              <button
                ref={toggleRef}
                type="button"
                data-d5-menu-toggle
                aria-expanded={open}
                aria-controls="d5-menu"
                onClick={() => setOpen(true)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-cereza-600 pl-4 pr-5 font-semibold text-white lg:hidden"
              >
                <Menu size={20} aria-hidden="true" />
                Menú
              </button>
            </div>
          </div>
        </Wrap>
      </header>

      <div id="d5-menu" hidden={!open}>
        {open && <MobileMenu onClose={close} closeRef={closeRef} />}
      </div>
    </>
  )
}

function MobileMenu({ onClose, closeRef }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      className="d5-menu d5-dark fixed inset-0 z-[150] overflow-y-auto bg-cafe-950 text-white lg:hidden"
    >
      <div className="flex min-h-full flex-col px-5 pb-24 pt-3 sm:px-8">
        <div className="flex h-[60px] items-center justify-between">
          <PageLink page="inicio" onClick={onClose} aria-label="Coffee Control, ir al inicio" className="rounded-lg">
            <Img asset={img.logo} alt="Coffee Control" eager className="h-10 w-auto" />
          </PageLink>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white pl-4 pr-5 font-semibold text-cafe-950"
          >
            <X size={20} aria-hidden="true" />
            Cerrar
          </button>
        </div>

        <nav aria-label="Principal" className="relative mt-8 pl-9">
          <span aria-hidden="true" className="d5-dots-y absolute bottom-7 left-[7px] top-7" />
          <ul>
            {nav.map((item) => (
              <li key={item.label} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-[3px] border-pergamino-200 bg-cafe-950"
                />
                <NavItem
                  item={item}
                  onNavigate={onClose}
                  className="d5-display flex min-h-[64px] items-center gap-2 text-[2.5rem] aria-[current=page]:text-pergamino-200"
                />
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={links.login}
          {...EXT}
          onClick={onClose}
          className="mt-8 inline-flex min-h-[56px] items-center gap-3 self-start rounded-full bg-pergamino-200 py-1.5 pl-2 pr-6 text-[1.0625rem] font-semibold text-cafe-950"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white">
            <Img asset={img.mascotFace} alt="" eager className="h-7 w-auto" />
          </span>
          {loginLabel}
        </a>

        <div className="mt-auto pt-10 text-[1.0625rem] text-cafe-100">
          <ul className="space-y-1 border-t border-white/15 pt-6">
            <li>
              <a href={links.whatsapp} {...EXT} className="flex min-h-[44px] items-center gap-3 font-semibold text-pergamino-200">
                <Headset size={19} aria-hidden="true" />
                {topbar.supportLabel}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex min-h-[44px] items-center gap-3">
                <Mail size={19} aria-hidden="true" className="shrink-0" />
                <EmailText value={topbar.email} />
              </a>
            </li>
            <li className="flex min-h-[44px] items-center gap-3">
              <Clock size={19} aria-hidden="true" className="shrink-0" />
              {topbar.hours}
            </li>
          </ul>
          <Socials className="mt-5 gap-3" itemClassName="h-12 w-12 bg-white/10 text-xl text-white" />
        </div>
      </div>
    </div>
  )
}

/** Pie: aquí termina la ruta, junto a la ilustración del recorrido del café. */
export function Footer() {
  return (
    <footer data-route-section className="relative bg-white">
      <div
        aria-hidden="true"
        className="h-5 bg-cover bg-center sm:h-6"
        style={{ backgroundImage: bg(img.burlap) }}
      />
      <Wrap className="pb-28 pt-16 lg:pb-12 lg:pt-24">
        <div className="relative">
          <span aria-hidden="true" data-route-end className="d5-anchor top-1/2" />
          <span
            aria-hidden="true"
            className="absolute -left-9 top-1/2 z-[1] hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cereza-600 text-pergamino-200 shadow-[0_0_0_7px_#fff] lg:grid"
          >
            <CoffeeBeanIcon size={24} style={{ '--bean-crease': '#A3161A' }} />
          </span>
          <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:overflow-visible lg:pb-0">
            <Img asset={img.mascotTimeline} className="h-auto w-full min-w-[720px] max-w-none sm:min-w-0 lg:pl-6" />
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-cafe-950/10 pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="inline-block rounded-lg">
              <Img asset={img.logo} alt="Coffee Control" className="h-[72px] w-auto" />
            </PageLink>
            <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-cafe-800">{brand.description}</p>
            <Socials
              className="mt-6 gap-2.5"
              itemClassName="h-12 w-12 bg-cafe-950 text-[1.15rem] text-white hover:bg-cereza-600"
            />
          </div>

          <nav aria-label="Pie de página" className="lg:col-span-3">
            <ul className="space-y-0.5">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem
                    item={item}
                    className="d5-display inline-flex min-h-[44px] items-center gap-1.5 text-[1.75rem] hover:text-cereza-600 aria-[current=page]:text-cereza-600"
                  />
                </li>
              ))}
              <li>
                <a
                  href={links.login}
                  {...EXT}
                  className="d5-display inline-flex min-h-[44px] items-center gap-1.5 text-[1.75rem] hover:text-cereza-600"
                >
                  {loginLabel}
                  <ArrowUpRight size={15} aria-hidden="true" className="opacity-50" />
                  <span className="sr-only"> (abre en otra pestaña)</span>
                </a>
              </li>
            </ul>
          </nav>

          <ul className="space-y-1 text-[1.0625rem] text-cafe-900 lg:col-span-4">
            <li>
              <a href={contact.phoneHref} className="inline-flex min-h-[44px] items-center gap-3 hover:text-cereza-600">
                <Phone size={19} aria-hidden="true" className="shrink-0 text-cereza-600" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="inline-flex min-h-[44px] items-center gap-3 hover:text-cereza-600">
                <Mail size={19} aria-hidden="true" className="shrink-0 text-cereza-600" />
                <EmailText value={contact.email} />
              </a>
            </li>
            <li>
              <a
                href={links.whatsapp}
                {...EXT}
                className="inline-flex min-h-[44px] items-center gap-3 hover:text-cereza-600"
              >
                <Headset size={19} aria-hidden="true" className="shrink-0 text-cereza-600" />
                {topbar.supportLabel}
              </a>
            </li>
            <li className="flex min-h-[44px] items-center gap-3">
              <Clock size={19} aria-hidden="true" className="shrink-0 text-cereza-600" />
              {contact.hours}
            </li>
            <li className="flex min-h-[44px] items-center gap-3">
              <MapPin size={19} aria-hidden="true" className="shrink-0 text-cereza-600" />
              {contact.location}
            </li>
          </ul>
        </div>

        <p className="mt-12 text-[0.9375rem] text-cafe-700">{brand.copyright}</p>
      </Wrap>
    </footer>
  )
}

/** Botón flotante de WhatsApp, abajo a la derecha. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappFab.href}
      {...EXT}
      aria-label={whatsappFab.label}
      className="d5-btn fixed bottom-4 right-4 z-[45] grid h-14 w-14 place-items-center rounded-full bg-hoja-600 text-[1.85rem] text-white shadow-[0_14px_30px_-10px_rgba(15,68,38,0.7)] ring-4 ring-white hover:bg-hoja-700 lg:bottom-6 lg:right-6 lg:h-16 lg:w-16 lg:text-[2.1rem]"
    >
      <WhatsAppIcon aria-hidden="true" />
    </a>
  )
}
