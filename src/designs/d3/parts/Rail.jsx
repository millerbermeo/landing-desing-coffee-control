import { useCallback, useEffect, useRef, useState } from 'react'
import { Clock, Mail, Menu, X } from 'lucide-react'
import { PageLink, scrollToSection } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { external } from './ui.jsx'

export const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

const MENU_ID = 'd3-menu'

// Secciones de Inicio, en el orden en que aparecen
const SECTIONS = [
  ['inicio', 'Portada'],
  ['caracteristicas', 'Características'],
  ['precios', 'Planes'],
  ['futuro', 'Reportes'],
  ['video', 'En video'],
  ['inteligente', 'En la operación'],
  ['llamanos', 'Hablemos'],
]

/** Índice de la página: marca la sección que se está leyendo y cuánto falta. */
function PageIndex() {
  const [active, setActive] = useState(SECTIONS[0][0])
  const bar = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max) : 0)
      let current = SECTIONS[0][0]
      SECTIONS.forEach(([id]) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = id
      })
      setActive(current)
    }
    const queue = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  return (
    <nav aria-label="En esta página" className="d3-toc">
      <span ref={bar} aria-hidden="true" className="d3-progress">
        <i />
      </span>
      <ul>
        {SECTIONS.map(([id, label]) => (
          <li key={id}>
            <button type="button" aria-current={id === active ? 'location' : undefined} onClick={() => scrollToSection(id)}>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function NavList({ onNavigate, className = '' }) {
  return (
    <ul className={className}>
      {nav.map((item) => (
        <li key={item.label}>
          {item.type === 'page' ? (
            <PageLink page={item.page} onClick={onNavigate} className="d3-nav">
              {item.label}
            </PageLink>
          ) : (
            <a href={item.href} {...external} onClick={onNavigate} className="d3-nav">
              {item.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

function Login({ onNavigate, className = '' }) {
  return (
    <a
      href={links.login}
      {...external}
      onClick={onNavigate}
      className={`d3-btn !justify-start !rounded-[1.5rem] bg-cafe-900 !px-4 text-pergamino-100 ${className}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pergamino-200">
        <Img asset={img.mascotFace} alt="" eager className="h-7 w-auto" />
      </span>
      {loginLabel}
    </a>
  )
}

function Service({ onNavigate }) {
  const row = 'flex min-h-[2.75rem] items-center gap-2.5'
  return (
    <ul className="text-[0.875rem] font-semibold text-cafe-800">
      <li className={row}>
        <Clock aria-hidden="true" size="1rem" className="shrink-0 text-cafe-600" />
        <span className="leading-tight">{topbar.hours}</span>
      </li>
      <li>
        <a href={contact.emailHref} onClick={onNavigate} className={`${row} hover:underline`}>
          <Mail aria-hidden="true" size="1rem" className="shrink-0 text-cafe-600" />
          <span className="min-w-0 leading-tight">
            {topbar.email.split('@')[0]}@<wbr />
            {topbar.email.split('@')[1]}
          </span>
        </a>
      </li>
      <li>
        <a href={links.whatsapp} {...external} onClick={onNavigate} className={`${row} hover:underline`}>
          <WhatsAppIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-hoja-700" />
          {topbar.supportLabel}
        </a>
      </li>
    </ul>
  )
}

/** Escritorio: riel fijo a la izquierda. */
export function Rail({ page }) {
  return (
    <header className="sticky top-0 hidden h-[100svh] w-[15.5rem] shrink-0 flex-col gap-3 p-3 pb-[4.25rem] pr-0 xl:flex">
      {/* La entrada mueve la caja y el enlace hace su propia transición: juntas en
          el mismo elemento se pisaban y la tarjeta quedaba corrida a la izquierda */}
      <div data-rail>
        <PageLink
          page="inicio"
          aria-label="Coffee Control, ir al inicio"
          className="grid place-items-center rounded-[1.625rem] bg-superficie-clara px-5 py-5 transition-transform duration-300 hover:scale-[1.02] active:scale-95"
        >
          <Img asset={img.logo} eager className="h-auto w-full max-w-[10.5rem]" />
        </PageLink>
      </div>
      <nav data-rail aria-label="Principal" className="rounded-[1.625rem] bg-superficie-clara p-2.5">
        <NavList />
      </nav>
      <div data-rail>
        <Login className="w-full" />
      </div>
      {page === 'inicio' ? (
        <div data-rail className="rounded-[1.625rem] bg-superficie-clara px-3 py-3 [@media(max-height:699px)]:hidden">
          <PageIndex />
        </div>
      ) : null}
      <div
        data-rail
        className={`rounded-[1.625rem] bg-superficie-clara px-4 py-3 ${page === 'inicio' ? '[@media(max-height:879px)]:hidden' : '[@media(max-height:680px)]:hidden'}`}
      >
        <Service />
      </div>
    </header>
  )
}

/** Móvil y tableta: barra superior y menú en piezas. */
export function TopBar() {
  const [open, setOpen] = useState(false)
  const btn = useRef(null)
  const box = useRef(null)
  const close = useCallback(() => {
    setOpen(false)
    btn.current?.focus({ preventScroll: true })
  }, [])
  useLockBodyScroll(open)
  useEscape(open, close)

  // Si la pantalla crece con el menú abierto, se cierra solo
  useEffect(() => {
    if (!open) return undefined
    const mq = window.matchMedia('(min-width: 1280px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open])

  return (
    <header
      ref={box}
      className="sticky top-0 z-50 p-3 pb-0 xl:hidden"
      onBlur={(e) => {
        if (open && e.relatedTarget && !box.current.contains(e.relatedTarget)) close()
      }}
    >
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 bg-fondo-bento transition-opacity duration-300 ${open ? 'opacity-95' : 'pointer-events-none opacity-0'}`}
      />
      <div className="relative flex h-[4rem] items-center justify-between rounded-[1.5rem] bg-superficie-clara pl-4 pr-2 shadow-[0_0.625rem_1.5rem_-1.125rem_rgb(var(--cafe-950)/0.8)]">
        <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" onClick={() => setOpen(false)}>
          <Img asset={img.logo} eager className="h-11 w-auto" />
        </PageLink>
        <button
          ref={btn}
          type="button"
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={() => setOpen((v) => !v)}
          className="d3-btn !min-h-[3rem] bg-pergamino-200"
        >
          {open ? <X aria-hidden="true" size="1.1875rem" /> : <Menu aria-hidden="true" size="1.1875rem" />}
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </div>
      <div
        id={MENU_ID}
        inert={!open}
        data-open={open}
        data-lenis-prevent
        className={`d3-sheet absolute inset-x-0 top-full max-h-[calc(100svh-4.75rem)] overflow-y-auto p-3 ${open ? '' : 'pointer-events-none'}`}
      >
        <div className="grid grid-cols-2 gap-3 pb-20">
          <nav aria-label="Menú principal" className="col-span-2 rounded-[1.625rem] bg-superficie-clara p-2.5" style={{ '--i': 0 }}>
            <NavList onNavigate={close} />
          </nav>
          <div className="col-span-2" style={{ '--i': 1 }}>
            <Login onNavigate={close} className="w-full" />
          </div>
          <div className="col-span-2 rounded-[1.625rem] bg-superficie-clara px-5 py-3 sm:col-span-1" style={{ '--i': 2 }}>
            <Service onNavigate={close} />
          </div>
          <ul className="col-span-2 grid grid-cols-3 gap-3 sm:col-span-1" style={{ '--i': 3 }}>
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} {...external} aria-label={label} className="d3-btn h-full w-full !rounded-[1.5rem] bg-cafe-700 text-cafe-50">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
export function PriceStrip({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <aside aria-label={data.label} className="mb-3 rounded-[1.25rem] bg-cafe-900 py-3 text-cafe-50">
      <Marquee duration={36}>
        <span className="mx-6 font-bold text-pergamino-200">{data.label}</span>
        {data.items.map((item) => (
          <span key={item.label} className="mx-6 whitespace-nowrap">
            {item.label} <strong className="ml-1.5 tabular-nums">{item.value}</strong>
          </span>
        ))}
      </Marquee>
    </aside>
  )
}
