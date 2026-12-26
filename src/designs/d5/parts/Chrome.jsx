import { ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { brand, contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import { PageLink } from '../../../app/AppContext.jsx'
import { scrollToTarget } from '../../../motion/engine.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Bean, Container, external } from './ui.jsx'

const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

const MENU_ID = 'd5-menu'

function NavItem({ item, className, onNavigate }) {
  const label = <span className="d5-link">{item.label}</span>
  return item.type === 'page' ? (
    <PageLink page={item.page} onClick={onNavigate} className={className}>
      {label}
    </PageLink>
  ) : (
    <a href={item.href} {...external} onClick={onNavigate} className={className}>
      {label}
    </a>
  )
}

function Socials() {
  return (
    <ul className="-ml-3 flex">
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...external}
            aria-label={label}
            className="grid h-11 w-11 place-items-center transition-transform duration-300 hover:-translate-y-1 hover:text-cereza-600 active:scale-90"
          >
            <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Cabecera mínima: se aparta al bajar y vuelve al subir (motion.js). */
export function Header() {
  const [open, setOpen] = useState(false)
  const btn = useRef(null)
  const panel = useRef(null)
  const close = useCallback(() => {
    setOpen(false)
    btn.current?.focus({ preventScroll: true })
  }, [])
  useLockBodyScroll(open)
  useEscape(open, close)

  useEffect(() => {
    if (!open) return undefined
    panel.current?.querySelector('a')?.focus({ preventScroll: true })
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open])

  return (
    <>
      <header data-header data-open={open} className="d5-header fixed inset-x-0 top-0 z-50 bg-fondo-ruta">
        <Container className="flex h-[4.75rem] items-center justify-between">
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="transition-transform duration-300 active:scale-95">
            <Img asset={img.logo} eager className="h-[2.875rem] w-auto" />
          </PageLink>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-10 font-medium">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem item={item} className="flex h-11 min-w-[2.75rem] items-center justify-center" />
                </li>
              ))}
              <li>
                <a href={links.login} {...external} className="d5-login">
                  {loginLabel}
                </a>
              </li>
            </ul>
          </nav>
          <button
            ref={btn}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => (open ? close() : setOpen(true))}
            className="-mr-3 flex h-12 items-center gap-3 px-3 font-semibold active:scale-95 lg:hidden"
          >
            {open ? 'Cerrar' : 'Menú'}
            <Bean size={14} className={`transition-transform duration-500 ${open ? 'rotate-[225deg]' : 'rotate-[25deg]'}`} />
          </button>
        </Container>
      </header>
      <div
        id={MENU_ID}
        ref={panel}
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-[45] overflow-y-auto bg-fondo-ruta px-6 pb-28 pt-[6.5rem] transition duration-500 [transition-timing-function:var(--out)] sm:px-10 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-6 opacity-0'
        }`}
      >
        <nav aria-label="Menú principal">
          <ul className="d5-type text-[2.75rem]">
            {nav.map((item, i) => (
              <li
                key={item.label}
                className={`transition duration-500 [transition-timing-function:var(--out)] ${open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                style={{ transitionDelay: open ? `${80 + i * 55}ms` : '0ms' }}
              >
                <NavItem item={item} onNavigate={() => setOpen(false)} className="flex min-h-[4.25rem] items-center aria-[current=page]:text-cereza-600" />
              </li>
            ))}
          </ul>
          <a href={links.login} {...external} onClick={() => setOpen(false)} className="d5-btn mt-8 w-full">
            <span>{loginLabel}</span>
          </a>
        </nav>
        <ul className="mt-8 font-medium text-cafe-700">
          <li>
            <a href={links.whatsapp} {...external} className="flex min-h-[2.75rem] items-center">
              {topbar.supportLabel}
            </a>
          </li>
          <li>
            <a href={contact.emailHref} className="flex min-h-[2.75rem] items-center">
              {topbar.email}
            </a>
          </li>
          <li className="flex min-h-[2.75rem] items-center">{topbar.hours}</li>
          <li>
            <Socials />
          </li>
        </ul>
      </div>
    </>
  )
}

const STOPS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'caracteristicas', label: 'Características' },
  { id: 'precios', label: 'Precios' },
  { id: 'futuro', label: 'Futuro' },
  { id: 'video', label: 'Video' },
  { id: 'inteligente', label: 'Inteligente' },
  { id: 'llamanos', label: 'Contacto' },
]

/** La ruta de la página: siete paradas por las que pasa el grano. */
export function Route() {
  return (
    <nav aria-label="Secciones" data-route className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <span aria-hidden="true" className="d5-dots-y absolute bottom-[1.375rem] right-[1.25rem] top-[1.375rem]" />
      <ul className="relative">
        {STOPS.map(({ id, label }) => (
          <li key={id} data-route-stop={id}>
            <PageLink page="inicio" section={id} aria-label={label} className="group relative flex h-11 w-11 items-center justify-center">
              <span className="h-[0.5625rem] w-[0.5625rem] rounded-full bg-cereza-600 ring-4 ring-fondo-ruta transition-transform duration-300 group-hover:scale-150 group-active:scale-75" />
              <span className="pointer-events-none absolute right-full translate-x-2 whitespace-nowrap rounded-full bg-cafe-950 px-3.5 py-1.5 text-[0.875rem] font-medium text-fondo-ruta opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                {label}
              </span>
            </PageLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
export function PriceTape({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <aside aria-label={data.label} className="border-b border-cafe-200 pb-3 pt-[5.5rem]">
      <Marquee duration={44}>
        <span className="mx-8 font-semibold text-cereza-600">{data.label}</span>
        {data.items.map((item) => (
          <span key={item.label} className="mx-8 whitespace-nowrap">
            {item.label} <strong className="ml-2 tabular-nums">{item.value}</strong>
          </span>
        ))}
      </Marquee>
    </aside>
  )
}

export function Footer() {
  return (
    <footer className="overflow-x-clip pb-28 pt-20 lg:pb-12 lg:pt-32">
      <Container>
        <div className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <Img data-timeline asset={img.mascotTimeline} className="h-auto w-[47.5rem] max-w-none sm:w-full" />
        </div>
        <div className="mt-16 grid gap-x-12 gap-y-12 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Img asset={img.logo} className="h-auto w-[11.875rem]" />
            <p className="mt-6 max-w-[27rem] text-[1.0625rem] text-cafe-700">{brand.description}</p>
          </div>
          <nav aria-label="Pie de página" className="lg:col-span-2 lg:col-start-7">
            <p aria-hidden="true" className="d5-kicker mb-3">Recorrer</p>
            <ul className="font-medium">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavItem item={item} className="flex min-h-[2.75rem] items-center" />
                </li>
              ))}
              <li>
                <a href={links.login} {...external} className="flex min-h-[2.75rem] items-center">
                  <span className="d5-link">{loginLabel}</span>
                </a>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-4 lg:col-start-9">
          <p aria-hidden="true" className="d5-kicker mb-3">Hablemos</p>
          <ul className="font-medium">
            <li>
              <a href={contact.phoneHref} className="flex min-h-[2.75rem] items-center">
                <span className="d5-link">{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex min-h-[2.75rem] items-center">
                <span className="d5-link">{topbar.email}</span>
              </a>
            </li>
            <li>
              <a href={links.whatsapp} {...external} className="flex min-h-[2.75rem] items-center">
                <span className="d5-link">{topbar.supportLabel}</span>
              </a>
            </li>
            <li className="flex min-h-[2.75rem] items-center">{topbar.hours}</li>
            <li>
              <Socials />
            </li>
          </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start gap-6 border-t border-cafe-200 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <p className="max-w-[60%] text-[0.9375rem] text-cafe-700 sm:max-w-none">{brand.copyright}</p>
          <button type="button" onClick={() => scrollToTarget(0)} className="d5-top sm:mr-16">
            Volver arriba
            <span aria-hidden="true">
              <ArrowUp size="1.125rem" strokeWidth={2.2} />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  )
}
