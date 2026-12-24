import { useCallback, useEffect, useRef, useState } from 'react'
import { Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Container } from './ui.jsx'

const MENU_ID = 'd1-menu'

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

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
            className="grid h-11 w-11 place-items-center rounded-full border border-cafe-200 text-cafe-800 transition-colors hover:border-cafe-900 hover:bg-cafe-900 hover:text-[#FFFDF7]"
          >
            <Icon aria-hidden="true" className="h-[17px] w-[17px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** true cuando la guirnalda ya salió de la pantalla y la barra queda fija. */
function useStuck() {
  const ref = useRef(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), {
      rootMargin: '-36px 0px 0px 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, stuck]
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
    <a href={item.href} {...external} onClick={onNavigate} className={className}>
      {item.label}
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
      onKeyDown={onKeyDown}
      className={`fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-[#FFFDF7] transition-opacity duration-200 md:hidden ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div aria-hidden="true" className="d1-garland shrink-0" style={{ backgroundImage: bg(img.foliage) }} />
      <div className="flex h-[68px] shrink-0 items-center justify-between px-6">
        <Img asset={img.logo} alt="" className="h-12 w-auto" />
        <button ref={closeBtn} type="button" onClick={onClose} className="d1-btn d1-btn-line d1-btn-sm">
          <X aria-hidden="true" size={18} />
          Cerrar
        </button>
      </div>

      <nav aria-label="Menú principal" className="px-6 pt-4">
        <ul className="border-t border-cafe-200">
          {nav.map((item) => (
            <li key={item.label} className="border-b border-cafe-200">
              <NavItem
                item={item}
                onNavigate={onClose}
                className="d1-display flex min-h-[64px] items-center justify-between text-[2rem] text-cafe-950 aria-[current=page]:text-cafe-600"
              />
            </li>
          ))}
        </ul>
        <LoginLink onNavigate={onClose} className="mt-7 w-full !min-h-[52px] !text-[1.0625rem]" />
      </nav>

      <div className="mt-auto px-6 pb-24 pt-10">
        <ul className="space-y-1 text-[1rem] font-semibold text-cafe-800">
          <li>
            <a href={links.whatsapp} {...external} onClick={onClose} className="flex min-h-[44px] items-center gap-3">
              <WhatsAppIcon aria-hidden="true" className="h-[18px] w-[18px] text-hoja-700" />
              {topbar.supportLabel}
            </a>
          </li>
          <li>
            <a href={contact.emailHref} onClick={onClose} className="flex min-h-[44px] items-center gap-3">
              <Mail aria-hidden="true" size={18} className="text-cafe-600" />
              {topbar.email}
            </a>
          </li>
          <li className="flex min-h-[44px] items-center gap-3">
            <Clock aria-hidden="true" size={18} className="text-cafe-600" />
            {topbar.hours}
          </li>
        </ul>
        <SocialLinks className="mt-5" />
      </div>
    </div>
  )
}

export default function Header() {
  const [garland, stuck] = useStuck()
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
      {/* La guirnalda de cerezas: cabecera de la página, de lado a lado */}
      <div ref={garland} aria-hidden="true" className="d1-garland d1-hang" style={{ backgroundImage: bg(img.foliage) }} />

      <header className="sticky top-0 z-50">
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-cafe-200 bg-[#FFFDF7]/95 backdrop-blur-md transition-opacity duration-300 ${
            stuck ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <Container className="relative flex h-[68px] items-center justify-between gap-6">
          {/* El logo cuelga de la guirnalda mientras la página está arriba */}
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="relative shrink-0">
            <Img
              asset={img.logo}
              eager
              className={`h-[52px] w-auto origin-bottom-left transition-transform duration-300 ease-out ${
                stuck ? '' : '-translate-y-1 scale-[1.3] md:scale-[1.12] lg:-translate-y-2 lg:scale-[1.55]'
              }`}
            />
          </PageLink>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-3">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem
                    item={item}
                    className="relative flex h-11 items-center px-3 text-[1.0625rem] font-bold text-cafe-900 transition-colors after:absolute after:bottom-0.5 after:left-1/2 after:h-[5px] after:w-[5px] after:-translate-x-1/2 after:rounded-full after:bg-cereza-600 after:opacity-0 hover:text-cafe-600 aria-[current=page]:after:opacity-100 lg:px-4"
                  />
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
            className="d1-btn d1-btn-line d1-btn-sm !bg-[#FFFDF7]/85 md:!hidden"
          >
            <Menu aria-hidden="true" size={18} />
            Menú
          </button>
        </Container>
      </header>

      {/* "Fecha del periódico": horario, correo, soporte y redes bajo la cabecera */}
      <div className="hidden md:block">
        <Container>
          <ul className="flex h-12 items-center border-y border-cafe-200 text-[0.9375rem] font-semibold text-cafe-700">
            <li className="hidden items-center gap-2 border-r border-cafe-200 pr-6 lg:flex lg:h-5">
              <Clock aria-hidden="true" size={16} className="text-cafe-500" />
              {topbar.hours}
            </li>
            <li className="flex h-5 items-center border-r border-cafe-200 pr-6 lg:pl-6">
              <a href={contact.emailHref} className="flex h-11 items-center gap-2 transition-colors hover:text-cafe-950">
                <Mail aria-hidden="true" size={16} className="text-cafe-500" />
                {topbar.email}
              </a>
            </li>
            <li className="flex h-5 items-center pl-6">
              <a href={links.whatsapp} {...external} className="flex h-11 items-center gap-2 transition-colors hover:text-cafe-950">
                <WhatsAppIcon aria-hidden="true" className="h-4 w-4 text-hoja-700" />
                {topbar.supportLabel}
              </a>
            </li>
            <li className="ml-auto">
              <ul className="flex items-center">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...external}
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center text-cafe-700 transition-colors hover:text-cafe-950"
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </Container>
      </div>

      <ReferencePrices />
      <MobileMenu open={open} onClose={close} />
    </>
  )
}
