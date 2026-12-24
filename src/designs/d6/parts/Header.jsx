import { useCallback, useEffect, useRef, useState } from 'react'
import { Mail, Menu, Phone, User, X } from 'lucide-react'
import { contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import { PageLink, useApp } from '../../../app/AppContext.jsx'
import Img from '../../../shared/Img.jsx'
import { YouTubeIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Button, Container, external } from './ui.jsx'

const MENU_ID = 'd6-menu'

// Escuela va en su propia pestaña, arriba. Se suman las dos secciones más buscadas.
const escuela = nav.find((item) => item.href === links.escuela)
const rest = nav.filter((item) => item !== escuela)
const MENU = [
  rest[0],
  { label: 'Módulos', type: 'page', page: 'inicio', section: 'modulos' },
  { label: 'Precios', type: 'page', page: 'inicio', section: 'precios' },
  ...rest.slice(1),
]

function NavItem({ item, ...props }) {
  return item.type === 'page' ? (
    <PageLink page={item.page} section={item.section} {...props}>
      {item.label}
    </PageLink>
  ) : (
    <a href={item.href} {...external} {...props}>
      {item.label}
    </a>
  )
}

/** Dos pisos: las pestañas de arriba se van al bajar y el menú se queda. */
export default function Header() {
  const { go } = useApp()
  const [open, setOpen] = useState(false)
  const btn = useRef(null)
  const close = useCallback(() => {
    setOpen(false)
    btn.current?.focus({ preventScroll: true })
  }, [])
  useLockBodyScroll(open)
  useEscape(open, close)

  // Primero se cierra el menú y después se baja a la sección: al desbloquear el
  // scroll suave se cancela cualquier desplazamiento que ya estuviera en marcha.
  const pick = (item) => (e) => {
    setOpen(false)
    if (item.type !== 'page' || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setTimeout(() => go(item.page, item.section), 80)
  }

  useEffect(() => {
    if (!open) return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open])

  return (
    <header className="sticky -top-12 z-50 bg-fondo-vitrina shadow-[0_1px_0_rgb(var(--cafe-200)/0.7)]">
      <Container className="flex h-12 items-start justify-between">
        <div className="flex items-center gap-7">
          <a href={links.login} {...external} className="d6-tab bg-cafe-900 text-claro hover:bg-cafe-800">
            <span className="grid h-full w-11 shrink-0 place-items-center rounded-bl-[14px] bg-cafe-950">
              <User aria-hidden="true" size={17} strokeWidth={2.6} />
            </span>
            <span className="px-3 sm:px-4">{loginLabel}</span>
          </a>
          <ul className="hidden items-center gap-7 text-[0.9375rem] font-medium text-cafe-800 md:flex">
            <li>
              <a href={contact.emailHref} className="d6-link flex h-11 items-center gap-2">
                <Mail aria-hidden="true" size={16} strokeWidth={2.4} />
                {topbar.email}
              </a>
            </li>
            <li className="hidden lg:block">
              <a href={contact.phoneHref} className="d6-link flex h-11 items-center gap-2">
                <Phone aria-hidden="true" size={16} strokeWidth={2.4} />
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="hidden h-11 items-center text-cafe-600 xl:flex">{topbar.hours}</li>
          </ul>
        </div>
        {escuela ? (
          <a href={escuela.href} {...external} className="d6-tab bg-cereza-600 text-claro hover:bg-cereza-700">
            <span className="flex items-center gap-2 px-3.5 sm:px-5">
              <YouTubeIcon aria-hidden="true" className="h-4 w-4" />
              {escuela.label}
            </span>
          </a>
        ) : null}
      </Container>

      <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
        <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" onClick={() => setOpen(false)}>
          <Img asset={img.logo} eager className="h-[48px] w-auto lg:h-[58px]" />
        </PageLink>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MENU.map((item) => (
              <li key={item.label}>
                <NavItem item={item} className="d6-nav" />
              </li>
            ))}
          </ul>
        </nav>
        <Button tone="wa" href={links.whatsappVentas} className="!hidden lg:!inline-flex">
          Contactar
        </Button>
        <button
          ref={btn}
          type="button"
          aria-expanded={open}
          aria-controls={MENU_ID}
          aria-label={open ? 'Cerrar el menú' : 'Abrir el menú'}
          onClick={() => (open ? close() : setOpen(true))}
          className="grid h-12 w-12 place-items-center rounded-[12px] bg-pergamino-200 text-cafe-950 active:scale-95 lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>

      <div
        id={MENU_ID}
        inert={!open}
        data-lenis-prevent
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-120px)] overflow-y-auto bg-fondo-vitrina pb-8 shadow-[0_30px_40px_-20px_rgb(var(--cafe-950)/0.35)] transition duration-300 motion-reduce:transition-none lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        <Container>
          <nav aria-label="Menú principal">
            <ul>
              {MENU.map((item) => (
                <li key={item.label} className="border-b border-cafe-100">
                  <NavItem item={item} onClick={pick(item)} className="flex min-h-[56px] items-center text-[1.25rem] font-semibold aria-[current=page]:text-cereza-600" />
                </li>
              ))}
            </ul>
          </nav>
          <Button tone="wa" href={links.whatsappVentas} className="mt-6 w-full" onClick={() => setOpen(false)}>
            Contactar
          </Button>
          <ul className="mt-5 text-cafe-700">
            <li>
              <a href={contact.phoneHref} className="flex min-h-[44px] items-center gap-3">
                <Phone aria-hidden="true" size={17} /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex min-h-[44px] items-center gap-3">
                <Mail aria-hidden="true" size={17} /> {topbar.email}
              </a>
            </li>
            <li className="flex min-h-[44px] items-center">{topbar.hours}</li>
          </ul>
        </Container>
      </div>
    </header>
  )
}
