import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Clock, Headset, Mail, Menu, X } from 'lucide-react'
import { PageLink, useApp } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll, usePrefersReducedMotion } from '../../../shared/motion.jsx'
import { ArrowChip, EXT, MATERIAL, SocialLinks, WRAP, cx } from './ui.jsx'

const MENU_ID = 'd3-menu'

// La píldora flotante se usa dos veces: en la cabecera y dentro del menú móvil
const PILL_BAR =
  'flex h-16 items-center gap-2 rounded-full bg-white/75 pl-4 pr-2 ring-1 ring-cafe-900/10 backdrop-blur-xl shadow-[0_10px_34px_-18px_rgba(65,51,50,0.45)]'

function Logo({ onClick }) {
  return (
    <PageLink page="inicio" onClick={onClick} aria-label="Coffee Control, ir al inicio" className="shrink-0 rounded-full">
      <Img asset={img.logo} alt="Coffee Control" eager className="h-10 w-auto" />
    </PageLink>
  )
}

function MascotFace({ className }) {
  return (
    <span aria-hidden="true" className={cx('grid shrink-0 place-items-center overflow-hidden rounded-full bg-white', className)}>
      <Img asset={img.mascotFace} alt="" eager className="h-[78%] w-auto translate-y-[6%]" />
    </span>
  )
}

function DesktopNavItem({ item }) {
  const base =
    'inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[15.5px] font-semibold text-cafe-900 transition-colors hover:bg-cafe-900/[0.07]'
  if (item.type === 'page') {
    return (
      <PageLink page={item.page} className={cx(base, 'aria-[current=page]:bg-cafe-900 aria-[current=page]:text-cafe-50')}>
        {item.label}
      </PageLink>
    )
  }
  return (
    <a href={item.href} {...EXT} className={base}>
      {item.label}
      <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" className="d3-nudge opacity-60" />
    </a>
  )
}

// Cada destino del menú móvil es una baldosa
const MENU_SKIN = ['espresso', 'white', 'pergamino', 'lima']

function MenuTile({ item, index, onNavigate }) {
  const material = MENU_SKIN[index % MENU_SKIN.length]
  const dark = material === 'espresso'
  const className = cx(
    'd3-tile flex min-h-[116px] flex-col justify-between rounded-[24px] p-4',
    MATERIAL[material],
  )
  const inner = (
    <>
      <span className="flex items-start justify-between">
        {item.label === 'Soporte' ? <WhatsAppIcon size={28} aria-hidden="true" /> : <span />}
        <ArrowChip
          icon={item.type === 'page' ? ArrowRight : ArrowUpRight}
          className={dark ? 'bg-white/10' : 'bg-cafe-900/[0.08]'}
          size={18}
        />
      </span>
      <span className="font-gabarito text-[1.6rem] font-bold leading-none tracking-[-0.01em]">{item.label}</span>
    </>
  )
  return item.type === 'page' ? (
    <PageLink page={item.page} onClick={onNavigate} className={className}>
      {inner}
    </PageLink>
  ) : (
    <a href={item.href} {...EXT} onClick={onNavigate} className={className}>
      {inner}
    </a>
  )
}

export default function Header() {
  const { page } = useApp()
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const closeRef = useRef(null)
  const wasOpen = useRef(false)

  const close = useCallback(() => setOpen(false), [])
  useEscape(open, close)
  useLockBodyScroll(open)

  // Cierra al cambiar de vista y al pasar a pantalla de escritorio
  useEffect(() => setOpen(false), [page])
  useEffect(() => {
    const mq = window.matchMedia?.('(min-width: 1024px)')
    if (!mq) return undefined
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  // Foco: entra al botón de cerrar y vuelve al botón de menú; el resto queda inerte
  useEffect(() => {
    const rest = document.querySelectorAll('.d3 > main, .d3 > footer, .d3 > [data-d3-outside]')
    if (open) {
      rest.forEach((el) => el.setAttribute('inert', ''))
      closeRef.current?.focus()
    } else if (wasOpen.current) {
      buttonRef.current?.focus()
    }
    wasOpen.current = open
    return () => rest.forEach((el) => el.removeAttribute('inert'))
  }, [open])

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-50 lg:-top-8">
        <div className={WRAP}>
          {/* Datos de contacto (escritorio). En móvil viven en el menú y en el pie. */}
          <div className="pointer-events-auto hidden h-11 items-center justify-between gap-6 text-[14px] font-medium text-cafe-800 lg:flex">
            <ul className="flex items-center gap-6">
              <li className="flex items-center gap-2">
                <Clock size={15} aria-hidden="true" className="text-cafe-500" />
                {topbar.hours}
              </li>
              <li>
                <a href={contact.emailHref} className="flex items-center gap-2 underline-offset-4 hover:underline">
                  <Mail size={15} aria-hidden="true" className="text-cafe-500" />
                  {topbar.email}
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <a href={links.whatsapp} {...EXT} className="flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
                <Headset size={15} aria-hidden="true" className="text-cafe-500" />
                {topbar.supportLabel}
              </a>
              <SocialLinks className="gap-0.5" itemClassName="h-8 w-8 text-cafe-800 hover:bg-cafe-900/[0.08]" size={15} />
            </div>
          </div>

          <div className="pt-2 lg:pt-0">
            <nav aria-label="Principal" className={cx(PILL_BAR, 'pointer-events-auto')}>
              <Logo />

              <ul className="mx-auto hidden items-center gap-1 lg:flex">
                {nav.map((item) => (
                  <li key={item.label}>
                    <DesktopNavItem item={item} />
                  </li>
                ))}
              </ul>

              <a
                href={links.login}
                {...EXT}
                aria-label={loginLabel}
                className="ml-auto flex h-12 items-center gap-2.5 rounded-full bg-pergamino-200 p-1.5 text-[15px] font-bold text-cafe-950 transition-colors hover:bg-pergamino-300 sm:pr-5 lg:ml-0"
              >
                <MascotFace className="h-9 w-9" />
                <span className="hidden sm:inline">{loginLabel}</span>
              </a>

              <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls={MENU_ID}
                className="d3-menu-button flex h-12 items-center gap-2 rounded-full bg-cafe-900 pl-4 pr-5 text-[15px] font-bold text-cafe-50 transition-colors hover:bg-cafe-950 lg:hidden"
              >
                <Menu size={19} aria-hidden="true" />
                Menú
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Menú móvil: un pequeño mosaico a pantalla completa */}
      <div
        id={MENU_ID}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        hidden={!open}
        className="fixed inset-0 z-[150] overflow-y-auto overscroll-contain bg-[#F5EFE2] lg:hidden"
      >
        <div className={cx(WRAP, 'd3-menu-in pb-28 pt-2')}>
          <div className={cx(PILL_BAR, 'justify-between')}>
            <Logo onClick={close} />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex h-12 items-center gap-2 rounded-full bg-cafe-900 pl-4 pr-5 text-[15px] font-bold text-cafe-50 transition-colors hover:bg-cafe-950"
            >
              <X size={19} aria-hidden="true" />
              Cerrar
            </button>
          </div>

          <nav aria-label="Menú móvil" className="mt-3">
            <ul className="grid grid-cols-2 gap-3">
              {nav.map((item, i) => (
                <li key={item.label}>
                  <MenuTile item={item} index={i} onNavigate={close} />
                </li>
              ))}
              <li className="col-span-2">
                <a
                  href={links.login}
                  {...EXT}
                  onClick={close}
                  className="d3-tile flex items-center gap-4 rounded-[24px] bg-white p-4 text-cafe-950"
                >
                  <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-pergamino-200">
                    <Img asset={img.mascotFace} alt="" className="h-11 w-auto" />
                  </span>
                  <span className="font-gabarito text-[1.6rem] font-bold leading-none tracking-[-0.01em]">{loginLabel}</span>
                  <ArrowChip className="ml-auto bg-cafe-900/[0.08]" size={18} />
                </a>
              </li>
            </ul>
          </nav>

          <div className="d3-tile d3-burlap relative mt-3 rounded-[24px] p-6 text-cafe-950">
            <ul className="space-y-1 text-[16px] font-semibold">
              <li className="flex min-h-[44px] items-center gap-3">
                <Clock size={18} aria-hidden="true" className="shrink-0" />
                {topbar.hours}
              </li>
              <li>
                <a href={contact.emailHref} className="flex min-h-[44px] items-center gap-3 break-all">
                  <Mail size={18} aria-hidden="true" className="shrink-0" />
                  {topbar.email}
                </a>
              </li>
              <li>
                <a href={links.whatsapp} {...EXT} className="flex min-h-[44px] items-center gap-3">
                  <Headset size={18} aria-hidden="true" className="shrink-0" />
                  {topbar.supportLabel}
                </a>
              </li>
            </ul>
            <SocialLinks className="mt-3 gap-2" itemClassName="h-12 w-12 bg-cafe-900 text-cafe-50" size={19} />
          </div>
        </div>
      </div>
    </>
  )
}

// Cinta de precios de referencia: solo aparece cuando hay valores en content.js.
// Con "reducir movimiento" la cinta no se mueve: se puede deslizar con el dedo.
export function PriceStrip() {
  const reduced = usePrefersReducedMotion()
  const items = referencePrices.items ?? []
  if (items.length === 0) return null

  const entries = items.map((item) => (
    <span key={item.label} className="mx-5 flex shrink-0 items-baseline gap-2 whitespace-nowrap text-[15px]">
      <span className="text-cafe-100">{item.label}</span>
      <strong className="font-gabarito text-[17px] font-bold text-pergamino-200">{item.value}</strong>
    </span>
  ))

  return (
    <aside aria-label={referencePrices.label} data-d3-outside className={cx(WRAP, 'pt-3')}>
      <div className="d3-dark flex h-12 items-center gap-1 overflow-hidden rounded-full bg-cafe-900 pl-1.5 pr-2 text-cafe-50">
        <p className="shrink-0 rounded-full bg-pergamino-200 px-4 py-2 text-[14px] font-bold leading-none text-cafe-950">
          {referencePrices.label}
        </p>
        {reduced ? (
          <div className="d3-scroll-x flex min-w-0 flex-1 items-center" tabIndex={0} role="group" aria-label={referencePrices.label}>
            {entries}
          </div>
        ) : (
          <Marquee duration={Math.max(24, items.length * 9)} repeat={items.length < 4 ? 4 : 2} className="min-w-0 flex-1">
            {entries}
          </Marquee>
        )}
      </div>
    </aside>
  )
}
