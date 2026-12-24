import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { WRAP } from './ui.jsx'

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

/** Redes sociales como casillas cuadradas. `tone` cambia según el fondo. */
export function Socials({ tone = 'dark', size = 'h-11 w-11', className = '' }) {
  const look =
    tone === 'dark'
      ? 'border-pergamino-200/70 text-pergamino-100 hover:bg-pergamino-200 hover:text-cafe-950'
      : 'border-cafe-950 bg-[#FFF9EA] text-cafe-950 hover:bg-cafe-950 hover:text-pergamino-200'
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} {...EXTERNAL} aria-label={label} className={`grid ${size} place-items-center border-2 ${look}`}>
            <Icon size={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Barra superior (solo escritorio; en móvil esta información va en el menú y en el pie). */
function UtilityBar() {
  return (
    <div className="d4-on-dark hidden bg-cafe-950 text-pergamino-100 lg:block">
      <div className={`${WRAP} flex h-11 items-center justify-between text-[0.9375rem]`}>
        <div className="flex items-center gap-7">
          <span className="flex items-center gap-2">
            <Clock size={16} aria-hidden="true" className="text-pergamino-300" />
            {topbar.hours}
          </span>
          <a href={contact.emailHref} className="flex h-11 items-center gap-2 underline-offset-4 hover:underline">
            <Mail size={16} aria-hidden="true" className="text-pergamino-300" />
            {topbar.email}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <a href={links.whatsapp} {...EXTERNAL} className="flex h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
            <WhatsAppIcon size={17} aria-hidden="true" className="text-hoja-400" />
            {topbar.supportLabel}
          </a>
          <Socials size="h-8 w-8" />
        </div>
      </div>
    </div>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
function ReferenceStrip() {
  if (!referencePrices.items.length) return null
  return (
    <div className="border-b-[3px] border-cafe-950 bg-pergamino-300">
      <div className={`${WRAP} flex items-stretch`}>
        <p className="d4-stencil flex shrink-0 items-center bg-cafe-950 px-4 py-2.5 text-[1.25rem] text-pergamino-200">
          {referencePrices.label}
        </p>
        <ul className="d4-scroll flex min-w-0 flex-1 items-center gap-x-8 overflow-x-auto whitespace-nowrap px-5 py-2">
          {referencePrices.items.map((item) => (
            <li key={item.label} className="flex items-baseline gap-2.5">
              <span className="d4-label">{item.label}</span>
              <span className="d4-stencil text-[1.375rem]">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function LoginLink({ className = '' }) {
  return (
    <a href={links.login} {...EXTERNAL} className={`group/login items-center gap-3 ${className}`}>
      <Img asset={img.mascotFace} alt="" eager className="h-10 w-auto transition-transform duration-150 group-hover/login:-rotate-6 motion-reduce:transition-none" />
      <span className="d4-stencil text-[1.375rem]">{loginLabel}</span>
    </a>
  )
}

function NavItem({ item, className, onNavigate }) {
  if (item.type === 'page') {
    return (
      <PageLink page={item.page} onClick={onNavigate} className={className}>
        {item.label}
      </PageLink>
    )
  }
  return (
    <a href={item.href} {...EXTERNAL} onClick={onNavigate} className={className}>
      {item.label}
      <ArrowUpRight size={18} strokeWidth={3} aria-hidden="true" className="opacity-60" />
      <span className="sr-only"> (abre en una pestaña nueva)</span>
    </a>
  )
}

/** Menú móvil a pantalla completa. */
function MobileMenu({ open, onClose }) {
  const panel = useRef(null)
  const closeBtn = useRef(null)

  useLockBodyScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (!open) return undefined
    closeBtn.current?.focus()
    // Mantiene el foco dentro del menú mientras está abierto
    const onKey = (e) => {
      if (e.key !== 'Tab' || !panel.current) return
      const items = panel.current.querySelectorAll('a[href], button:not([disabled])')
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div
      id="d4-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      className={open ? 'fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-pergamino-300 lg:hidden' : 'hidden'}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b-[3px] border-cafe-950 bg-[#F2E6CC] px-4 sm:px-6">
        <PageLink page="inicio" onClick={onClose} aria-label="Coffee Control, ir al inicio">
          <Img asset={img.logo} alt="" eager className="h-11 w-auto" />
        </PageLink>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Cerrar el menú"
          className="grid h-11 w-11 place-items-center border-[3px] border-cafe-950 bg-cafe-950 text-pergamino-200"
        >
          <X size={24} strokeWidth={3} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Menú principal">
        <ul>
          {nav.map((item) => (
            <li key={item.label} className="border-b-[3px] border-cafe-950">
              <NavItem
                item={item}
                onNavigate={onClose}
                className="d4-stencil d4-display flex min-h-[4.5rem] items-center justify-between gap-3 px-4 py-3 text-[clamp(3rem,15vw,4.25rem)] active:bg-cafe-950 active:text-pergamino-200 aria-[current=page]:bg-cafe-950 aria-[current=page]:text-pergamino-200 sm:px-6"
              />
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-1 flex-col justify-between gap-8 bg-[#F2E6CC] px-4 pb-24 pt-6 sm:px-6">
        <a
          href={links.login}
          {...EXTERNAL}
          onClick={onClose}
          className="flex min-h-[60px] items-center justify-center gap-3 border-[3px] border-cafe-950 bg-cafe-950 px-5 text-pergamino-200"
        >
          <Img asset={img.mascotFace} alt="" className="h-10 w-auto" />
          <span className="d4-stencil text-[1.625rem]">{loginLabel}</span>
        </a>

        <div className="text-[1rem]">
          <a href={links.whatsapp} {...EXTERNAL} onClick={onClose} className="flex min-h-[44px] items-center gap-3 font-bold">
            <WhatsAppIcon size={20} aria-hidden="true" className="text-hoja-700" />
            {topbar.supportLabel}
          </a>
          <a href={contact.emailHref} className="flex min-h-[44px] items-center gap-3 font-semibold">
            <Mail size={19} aria-hidden="true" />
            {topbar.email}
          </a>
          <p className="flex min-h-[44px] items-center gap-3">
            <Clock size={19} aria-hidden="true" />
            {topbar.hours}
          </p>
          <Socials tone="light" className="mt-4" />
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const wasOpen = useRef(false)

  const close = useCallback(() => setOpen(false), [])

  // Al cerrar, el foco vuelve al botón que abrió el menú
  useEffect(() => {
    if (wasOpen.current && !open) toggle.current?.focus({ preventScroll: true })
    wasOpen.current = open
  }, [open])

  // Si la pantalla crece hasta mostrar el menú de escritorio, cierra el móvil
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  const cell =
    'd4-stencil flex h-full items-center gap-1.5 border-l-[3px] border-cafe-950 px-5 text-[1.375rem] hover:bg-pergamino-300 aria-[current=page]:bg-pergamino-300 xl:px-7'

  return (
    <>
      <UtilityBar />
      <header className="sticky top-0 z-50 border-b-[3px] border-cafe-950 bg-[#F2E6CC]">
        <div className={`${WRAP} flex h-16 items-stretch justify-between lg:h-[76px]`}>
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="flex items-center pr-6">
            <Img asset={img.logo} alt="" eager className="h-11 w-auto lg:h-[54px]" />
          </PageLink>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex h-full items-stretch">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem item={item} className={cell} />
                </li>
              ))}
              <li>
                <LoginLink className="flex h-full border-x-[3px] border-cafe-950 bg-cafe-950 px-5 text-pergamino-200 hover:bg-cafe-800 xl:px-6" />
              </li>
            </ul>
          </nav>

          <div className="flex items-center lg:hidden">
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="d4-menu"
              aria-label="Abrir el menú"
              className="flex h-11 items-center gap-2 border-[3px] border-cafe-950 bg-pergamino-300 px-3 active:bg-cafe-950 active:text-pergamino-200"
            >
              <Menu size={22} strokeWidth={3} aria-hidden="true" />
              <span className="d4-stencil text-[1.25rem]">Menú</span>
            </button>
          </div>
        </div>
      </header>
      <ReferenceStrip />
      <MobileMenu open={open} onClose={close} />
    </>
  )
}
