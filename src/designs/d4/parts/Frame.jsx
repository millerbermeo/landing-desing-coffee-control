import { useCallback, useEffect, useRef, useState } from 'react'
import { Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Chapters } from './Reel.jsx'
import { external } from './ui.jsx'

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

const MENU_ID = 'd4-menu'

export function NavItem({ item, className, onNavigate, children }) {
  return item.type === 'page' ? (
    <PageLink page={item.page} onClick={onNavigate} className={className}>
      {children ?? item.label}
    </PageLink>
  ) : (
    <a href={item.href} {...external} onClick={onNavigate} className={className}>
      {children ?? item.label}
    </a>
  )
}

export function Socials({ className = '' }) {
  return (
    <ul className={`flex ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...external}
            aria-label={label}
            className="grid h-11 w-11 place-items-center transition-transform duration-300 hover:-translate-y-1 hover:text-pergamino-200 active:scale-90"
          >
            <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function MobileMenu({ open, onClose }) {
  const panel = useRef(null)
  useLockBodyScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (open) panel.current?.querySelector('a')?.focus({ preventScroll: true })
  }, [open])

  return (
    <div
      id={MENU_ID}
      ref={panel}
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-x-0 bottom-0 top-[4rem] z-[45] overflow-y-auto bg-cafe-950 text-pergamino-100 transition duration-500 [transition-timing-function:var(--out)] lg:hidden ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-8 opacity-0'
      }`}
    >
      <nav aria-label="Menú principal" className="px-5 pt-6">
        <ul>
          {nav.map((item, i) => (
            <li
              key={item.label}
              className={`transition duration-500 [transition-timing-function:var(--out)] ${open ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}
            >
              <NavItem item={item} onNavigate={onClose} className="d4-type flex min-h-[4.5rem] items-center text-[3.75rem] aria-[current=page]:text-pergamino-200" />
            </li>
          ))}
        </ul>
        <a
          href={links.login}
          {...external}
          onClick={onClose}
          className="d4-cap mt-5 flex min-h-[3.75rem] items-center justify-center gap-3 bg-pergamino-200 text-[1.125rem] text-cafe-950"
        >
          <Img asset={img.mascotFace} alt="" className="h-9 w-auto" />
          {loginLabel}
        </a>
      </nav>
      <ul className="px-5 pb-28 pt-7 font-semibold">
        <li>
          <a href={links.whatsapp} {...external} className="flex min-h-[2.75rem] items-center gap-3">
            <WhatsAppIcon aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-hoja-500" />
            {topbar.supportLabel}
          </a>
        </li>
        <li>
          <a href={contact.emailHref} className="flex min-h-[2.75rem] items-center gap-3">
            <Mail aria-hidden="true" size="1.125rem" className="text-pergamino-200" />
            {topbar.email}
          </a>
        </li>
        <li className="flex min-h-[2.75rem] items-center gap-3">
          <Clock aria-hidden="true" size="1.125rem" className="text-pergamino-200" />
          {topbar.hours}
        </li>
        <li className="-ml-3 mt-2">
          <Socials />
        </li>
      </ul>
    </div>
  )
}

/** Barra superior: el logo al centro y los enlaces repartidos a los lados. */
export function TopBar() {
  const [open, setOpen] = useState(false)
  const btn = useRef(null)
  const close = useCallback(() => {
    setOpen(false)
    btn.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open])

  return (
    <>
      <header data-bar="top" className="sticky top-0 z-50 h-[4rem] bg-cafe-950 text-pergamino-100">
        <div className="flex h-full items-center justify-between px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-4">
          <nav aria-label="Principal" className="hidden h-full lg:block">
            <ul className="flex h-full">
              {nav.map((item) => (
                <li key={item.label} className="h-full">
                  <NavItem item={item} className="d4-nav d4-cap" />
                </li>
              ))}
            </ul>
          </nav>
          <PageLink
            page="inicio"
            aria-label="Coffee Control, ir al inicio"
            className="transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <Img asset={img.logo} eager className="h-[3rem] w-auto" />
          </PageLink>
          <div className="hidden h-full items-center justify-end lg:flex">
            <Socials className="mr-2 !hidden xl:!flex" />
            <a href={links.login} {...external} className="d4-nav d4-cap gap-3 bg-cafe-800">
              <Img asset={img.mascotFace} alt="" eager className="h-8 w-auto" />
              {loginLabel}
            </a>
          </div>
          <button
            ref={btn}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => (open ? close() : setOpen(true))}
            className="d4-cap flex h-11 items-center gap-2.5 bg-pergamino-200 px-4 text-[1rem] text-cafe-950 active:scale-95 lg:hidden"
          >
            {open ? <X aria-hidden="true" size="1.25rem" /> : <Menu aria-hidden="true" size="1.25rem" />}
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  )
}

/** Barra inferior: completa el formato de cine y deja sitio al selector. */
export function BottomBar({ page }) {
  return (
    <div data-bar="bottom" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden h-[4.25rem] bg-cafe-950 text-cafe-100 lg:block">
      {page === 'inicio' ? <Chapters /> : null}
      <ul className="pointer-events-auto absolute inset-y-0 right-[6.5rem] flex items-center gap-8 text-[0.9375rem] font-medium">
        <li className="hidden items-center gap-2.5 min-[1340px]:flex">
          <Clock aria-hidden="true" size="1rem" className="text-pergamino-200" />
          {topbar.hours}
        </li>
        <li>
          <a href={contact.emailHref} className="flex h-11 items-center gap-2.5">
            <Mail aria-hidden="true" size="1rem" className="text-pergamino-200" />
            <span className="d4-ul">{topbar.email}</span>
          </a>
        </li>
        <li>
          <a href={links.whatsapp} {...external} className="flex h-11 items-center gap-2.5">
            <WhatsAppIcon aria-hidden="true" className="h-4 w-4 text-hoja-500" />
            <span className="d4-ul">{topbar.supportLabel}</span>
          </a>
        </li>
      </ul>
      <span aria-hidden="true" data-reel className="absolute inset-x-0 top-0 block h-[0.25rem] origin-left bg-pergamino-200" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
export function PriceTape({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <aside aria-label={data.label} className="relative z-10 bg-pergamino-200 py-2.5 text-cafe-950">
      <Marquee duration={36}>
        <span className="d4-cap mx-7 text-[1rem]">{data.label}</span>
        {data.items.map((item) => (
          <span key={item.label} className="mx-7 whitespace-nowrap font-semibold">
            {item.label} <strong className="ml-1.5 tabular-nums">{item.value}</strong>
          </span>
        ))}
      </Marquee>
    </aside>
  )
}
