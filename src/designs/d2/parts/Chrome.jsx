import { useCallback, useEffect, useState } from 'react'
import { Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink, useApp } from '../../../app/AppContext.jsx'
import { brand, contact, links, loginLabel, nav, referencePrices, topbar, whatsappFab } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll, usePageScroll } from '../../../shared/motion.jsx'
import { BTN, BTN_GLASS, Container, EXTERNAL, cx } from './ui.jsx'

const MENU_ID = 'd2-menu'

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

export function SocialLinks({ className, size = 'md' }) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  return (
    <ul className={cx('flex items-center', size === 'sm' ? 'gap-0.5' : 'gap-2', className)}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...EXTERNAL}
            aria-label={`${brand.name} en ${label}`}
            className={cx(
              'grid place-items-center rounded-full text-cafe-100/85 transition-colors hover:text-pergamino-200',
              box,
              size === 'sm' ? 'hover:bg-white/[0.08]' : 'border border-white/10 bg-white/[0.05] hover:border-pergamino-200/40',
            )}
          >
            <Icon size={size === 'sm' ? 15 : 18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

// ── Barra superior (≥ lg). En pantallas menores esta información vive en el menú y en el pie.
export function UtilityBar() {
  return (
    <div className="relative z-30 hidden border-b border-white/[0.08] bg-[#0E0907] lg:block">
      <Container className="flex h-10 items-center justify-between text-[13px] font-medium text-cafe-100/85">
        <SocialLinks size="sm" className="-ml-2.5" />
        <ul className="flex items-center gap-7">
          <li>
            <a href={links.whatsapp} {...EXTERNAL} className="inline-flex h-10 items-center gap-2 transition-colors hover:text-pergamino-200">
              <WhatsAppIcon size={15} aria-hidden="true" className="text-hoja-400" />
              {topbar.supportLabel}
            </a>
          </li>
          <li>
            <a href={contact.emailHref} className="inline-flex h-10 items-center gap-2 transition-colors hover:text-pergamino-200">
              <Mail size={15} aria-hidden="true" className="text-pergamino-300" />
              {topbar.email}
            </a>
          </li>
          <li className="inline-flex items-center gap-2">
            <Clock size={15} aria-hidden="true" className="text-pergamino-300" />
            {topbar.hours}
          </li>
        </ul>
      </Container>
    </div>
  )
}

// ── La guirnalda como dosel: franja a todo lo ancho bajo la navegación.
export function Canopy() {
  return (
    <div aria-hidden="true" className="d2-canopy pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden lg:top-10">
      <div className="d2-canopy-img" style={{ backgroundImage: bg(img.foliage) }} />
    </div>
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
    </a>
  )
}

function LoginLink({ className, onNavigate }) {
  return (
    <a href={links.login} {...EXTERNAL} onClick={onNavigate} className={cx(BTN, BTN_GLASS, 'min-h-[44px] pl-1.5 pr-5', className)}>
      <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-pergamino-200 ring-1 ring-pergamino-300/60">
        <Img asset={img.mascotFace} alt="" eager className="h-6 w-auto translate-y-px" />
      </span>
      {loginLabel}
    </a>
  )
}

export function Header() {
  const { page } = useApp()
  const [open, setOpen] = useState(false)
  const { y } = usePageScroll()
  const close = useCallback(() => setOpen(false), [])

  useLockBodyScroll(open)
  useEscape(open, close)
  useEffect(() => setOpen(false), [page])

  // Con el menú abierto, el resto de la página queda fuera del foco y de los lectores de pantalla.
  useEffect(() => {
    const rest = document.querySelectorAll('.d2 > main, .d2 > footer')
    rest.forEach((el) => (open ? el.setAttribute('inert', '') : el.removeAttribute('inert')))
    return () => rest.forEach((el) => el.removeAttribute('inert'))
  }, [open])

  // Si la pantalla crece hasta mostrar el menú de escritorio, el panel móvil se cierra.
  useEffect(() => {
    const mq = window.matchMedia?.('(min-width: 1024px)')
    if (!mq) return undefined
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  return (
    <>
      <header className={cx('pointer-events-none sticky top-0 px-3 pt-3 sm:px-5', open ? 'z-[160]' : 'z-50')}>
        <div
          data-scrolled={y > 24 || open ? 'true' : 'false'}
          className="d2-nav pointer-events-auto mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-[20px] pl-4 pr-2.5 sm:pl-5"
        >
          <PageLink page="inicio" onClick={close} aria-label={`${brand.name}: ir al inicio`} className="shrink-0 rounded-lg">
            <Img asset={img.logo} alt={brand.name} eager className="h-10 w-auto sm:h-11" />
          </PageLink>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem
                    item={item}
                    className="group relative inline-flex h-11 items-center rounded-full px-4 text-[15px] font-semibold text-cafe-100/85 transition-colors hover:bg-white/[0.07] hover:text-cafe-50 aria-[current=page]:bg-white/[0.08] aria-[current=page]:text-pergamino-200"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LoginLink className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              data-d2-menu-button=""
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-cafe-50 transition-colors hover:bg-white/[0.12] lg:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id={MENU_ID}
        hidden={!open}
        className="d2-menu fixed inset-0 z-[150] overflow-y-auto bg-[#120B09]/[0.97] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto flex min-h-full max-w-xl flex-col px-6 pb-28 pt-28">
          <nav aria-label="Menú">
            <ul>
              {nav.map((item) => (
                <li key={item.label} className="border-b border-white/10">
                  <NavItem
                    item={item}
                    onNavigate={close}
                    className="d2-display flex min-h-[64px] items-center text-[1.45rem] font-medium text-cafe-50 aria-[current=page]:text-pergamino-200"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <LoginLink onNavigate={close} className="mt-8 self-start" />

          <ul className="mt-10 space-y-1 text-[15px] font-medium text-cafe-100/90">
            <li>
              <a href={links.whatsapp} {...EXTERNAL} className="inline-flex min-h-[44px] items-center gap-3">
                <WhatsAppIcon size={18} aria-hidden="true" className="text-hoja-400" />
                {topbar.supportLabel}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="inline-flex min-h-[44px] items-center gap-3 break-all">
                <Mail size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
                {topbar.email}
              </a>
            </li>
            <li className="flex min-h-[44px] items-center gap-3">
              <Clock size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
              {topbar.hours}
            </li>
          </ul>

          <SocialLinks className="mt-6" />
        </div>
      </div>
    </>
  )
}

// ── Cinta "Precios de referencia": solo aparece si hay valores en content.js.
export function PriceTicker({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <div className="relative z-20 mt-3 px-3 sm:px-5">
      <div className="mx-auto flex h-11 max-w-[1320px] items-center gap-4 overflow-hidden rounded-full border border-white/10 bg-[#1B120E]/80 pl-5 text-sm backdrop-blur-md">
        <p className="flex shrink-0 items-center gap-2.5 font-bold text-pergamino-200">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="d2-ring absolute inset-0 rounded-full bg-hoja-400" />
            <span className="relative h-2 w-2 rounded-full bg-hoja-400" />
          </span>
          {data.label}
        </p>
        <Marquee duration={Math.max(18, data.items.length * 7)} repeat={4} className="d2-fade-x d2-scroll-x min-w-0 flex-1 motion-reduce:overflow-x-auto">
          {data.items.map((item) => (
            <span key={item.label} className="mx-6 inline-flex items-baseline gap-2.5 whitespace-nowrap">
              <span className="font-medium text-cafe-100/90">{item.label}</span>
              <span className="font-unbounded text-[13px] font-medium text-pergamino-200">{item.value}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}

// ── Botón flotante de WhatsApp (abajo a la derecha; la esquina izquierda es del interruptor).
export function WhatsAppFab() {
  return (
    <a
      href={whatsappFab.href}
      {...EXTERNAL}
      aria-label={whatsappFab.label}
      className="group fixed bottom-4 right-4 z-[60] flex items-center sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-white/10 bg-[#1B120E]/95 px-4 py-2.5 text-sm font-semibold text-cafe-50 opacity-0 shadow-xl transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none md:block"
      >
        {whatsappFab.label}
      </span>
      <span className="relative grid h-14 w-14 place-items-center">
        <span aria-hidden="true" className="d2-ring absolute inset-0 rounded-full bg-hoja-500" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-hoja-500 text-[#07190E] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_34px_-8px_rgba(46,204,113,0.6)] transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <WhatsAppIcon size={28} aria-hidden="true" />
        </span>
      </span>
    </a>
  )
}
