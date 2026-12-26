import { useCallback, useEffect, useRef, useState } from 'react'
import { Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { CoffeeBeanIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Container, external } from './ui.jsx'

const MENU_ID = 'd1-menu'

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

/** Redes sociales como botones redondos de línea fina. */
export function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...external}
            aria-label={label}
            className="d1-disc h-11 w-11 text-cafe-800"
          >
            <Icon aria-hidden="true" className="h-[1.0625rem] w-[1.0625rem]" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function NavItem({ item, className, onNavigate }) {
  if (item.type === 'page') {
    return (
      <PageLink page={item.page} onClick={onNavigate} className={className}>
        <span className="d1-ul">{item.label}</span>
      </PageLink>
    )
  }
  return (
    <a href={item.href} {...external} onClick={onNavigate} className={className}>
      <span className="d1-ul">{item.label}</span>
    </a>
  )
}

function LoginLink({ className = '', onNavigate }) {
  return (
    <a href={links.login} {...external} onClick={onNavigate} className={`d1-btn d1-btn-line d1-btn-sm !pl-2.5 ${className}`}>
      <Img asset={img.mascotFace} alt="" eager className="h-7 w-auto" />
      {loginLabel}
    </a>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
export function ReferencePrices({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <aside aria-label={data.label} className="bg-pergamino-200 text-cafe-950">
      <Container className="flex items-center gap-5 overflow-x-auto py-2.5">
        <p className="d1-italic shrink-0 text-[1.0625rem]">{data.label}</p>
        <dl className="flex shrink-0 items-center divide-x divide-cafe-900/20">
          {data.items.map((item) => (
            <div key={item.label} className="flex items-baseline gap-2 whitespace-nowrap px-5 first:pl-0">
              <dt className="text-[0.9375rem] font-semibold text-cafe-800">{item.label}</dt>
              <dd className="d1-display text-[1.125rem] !font-semibold lining-nums tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </aside>
  )
}

function MobileMenu({ open, onClose }) {
  const panel = useRef(null)
  const closeBtn = useRef(null)

  useLockBodyScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (open) closeBtn.current?.focus()
  }, [open])

  // Mantiene el foco dentro del menú mientras está abierto
  const onKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const items = panel.current?.querySelectorAll('a[href], button:not([disabled])')
    if (!items?.length) return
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

  return (
    <div
      id={MENU_ID}
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={!open}
      data-lenis-prevent
      onKeyDown={onKeyDown}
      className={`fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-fondo-cosecha transition duration-300 md:hidden ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-4 opacity-0'
      }`}
    >
      <div aria-hidden="true" className="d1-garland shrink-0" style={{ backgroundImage: bg(img.foliage) }} />
      <div className="flex h-[4.25rem] shrink-0 items-center justify-between px-6">
        <Img asset={img.logo} alt="" className="h-12 w-auto" />
        <button ref={closeBtn} type="button" onClick={onClose} className="d1-btn d1-btn-line d1-btn-sm">
          <X aria-hidden="true" size="1.125rem" />
          Cerrar
        </button>
      </div>

      <nav aria-label="Menú principal" className="px-6 pt-4">
        <ul className="border-t border-cafe-200">
          {nav.map((item, i) => (
            <li
              key={item.label}
              className={`border-b border-cafe-200 transition duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              <NavItem
                item={item}
                onNavigate={onClose}
                className="d1-display flex min-h-[4rem] items-center justify-between text-[2rem] text-cafe-950 aria-[current=page]:text-cafe-600"
              />
            </li>
          ))}
        </ul>
        <LoginLink onNavigate={onClose} className="mt-7 w-full !min-h-[3.25rem] !text-[1.0625rem]" />
      </nav>

      <div className="mt-auto px-6 pb-24 pt-10">
        <ul className="space-y-1 text-[1rem] font-semibold text-cafe-800">
          <li>
            <a href={links.whatsapp} {...external} onClick={onClose} className="flex min-h-[2.75rem] items-center gap-3">
              <WhatsAppIcon aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-hoja-700" />
              {topbar.supportLabel}
            </a>
          </li>
          <li>
            <a href={contact.emailHref} onClick={onClose} className="flex min-h-[2.75rem] items-center gap-3">
              <Mail aria-hidden="true" size="1.125rem" className="text-cafe-600" />
              {topbar.email}
            </a>
          </li>
          <li className="flex min-h-[2.75rem] items-center gap-3">
            <Clock aria-hidden="true" size="1.125rem" className="text-cafe-600" />
            {topbar.hours}
          </li>
        </ul>
        <SocialLinks className="mt-5" />
      </div>
    </div>
  )
}

// Etapas del grano, de la cereza al tueste oscuro: colores de la paleta.
const RIPENESS = ['text-hoja-700', 'text-pergamino-500', 'text-cereza-600', 'text-cafe-600', 'text-cafe-950']

/** Avance de la lectura: un grano que rueda por la línea y cambia de etapa. */
function Progress() {
  return (
    <div aria-hidden="true" className="d1-track">
      <div data-track-fill className="d1-track-fill" />
      <div data-track-bean className="d1-track-bean">
        {RIPENESS.map((tone, i) => (
          <CoffeeBeanIcon key={tone} data-ripe size="1.875rem" className={tone} style={{ opacity: i ? 0 : 1 }} />
        ))}
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)

  const close = useCallback(() => {
    setOpen(false)
    menuBtn.current?.focus()
  }, [])

  // Si la pantalla crece con el menú abierto (giro de tableta), se cierra solo
  useEffect(() => {
    if (!open) return undefined
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [open])

  return (
    <>
      {/* Datos de servicio: se van con el primer scroll */}
      <div className="hidden bg-cafe-700 text-cafe-50 md:block">
        <Container>
          <ul className="flex h-10 items-center gap-7 text-[0.875rem] font-semibold">
            <li className="hidden items-center gap-2 lg:flex">
              <Clock aria-hidden="true" size="0.9375rem" className="text-pergamino-200" />
              {topbar.hours}
            </li>
            <li>
              <a href={contact.emailHref} className="flex h-10 items-center gap-2">
                <Mail aria-hidden="true" size="0.9375rem" className="text-pergamino-200" />
                <span className="d1-ul">{topbar.email}</span>
              </a>
            </li>
            <li>
              <a href={links.whatsapp} {...external} className="flex h-10 items-center gap-2">
                <WhatsAppIcon aria-hidden="true" className="h-[0.9375rem] w-[0.9375rem] text-pergamino-200" />
                <span className="d1-ul">{topbar.supportLabel}</span>
              </a>
            </li>
            <li className="-mr-3 ml-auto">
              <ul className="flex items-center">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...external}
                      aria-label={label}
                      className="grid h-10 w-10 place-items-center transition-transform duration-300 hover:-translate-y-0.5 hover:text-pergamino-200 active:scale-90"
                    >
                      <Icon aria-hidden="true" className="h-[0.9375rem] w-[0.9375rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </Container>
      </div>

      <ReferencePrices />

      <header data-head className="d1-head sticky top-0 z-50">
        <Container className="flex h-[4.25rem] items-center justify-between gap-6">
          <PageLink
            page="inicio"
            aria-label="Coffee Control, ir al inicio"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.04] active:scale-95"
          >
            <Img asset={img.logo} eager className="h-[3.125rem] w-auto" />
          </PageLink>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="d1-nav flex items-center gap-1 lg:gap-2">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem item={item} className="d1-nav-link flex h-11 items-center rounded-full px-3 text-[1.0625rem] font-bold text-cafe-900 lg:px-5" />
                </li>
              ))}
            </ul>
          </nav>

          <LoginLink className="!hidden md:!inline-flex" />

          <button
            ref={menuBtn}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen(true)}
            className="d1-btn d1-btn-line d1-btn-sm md:!hidden"
          >
            <Menu aria-hidden="true" size="1.125rem" />
            Menú
          </button>
        </Container>
        <Progress />
      </header>

      <MobileMenu open={open} onClose={close} />
    </>
  )
}
