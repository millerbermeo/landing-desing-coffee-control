import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import { PageLink, useApp } from '../../../app/AppContext.jsx'
import Img from '../../../shared/Img.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Button, Container, external } from './ui.jsx'

const MENU_ID = 'd6-menu'

// Al menú de siempre se suman las dos secciones más buscadas de Inicio.
const MENU = [
  nav[0],
  { label: 'Módulos', type: 'page', page: 'inicio', section: 'modulos' },
  { label: 'Precios', type: 'page', page: 'inicio', section: 'precios' },
  ...nav.slice(1),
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

/** Sección de Inicio que cruza el centro de la pantalla, si está en el menú. */
function useCurrent(page) {
  const [section, setSection] = useState(null)
  useEffect(() => {
    setSection(null)
    if (page !== 'inicio') return undefined
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setSection((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now))),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    MENU.forEach((item) => {
      const el = item.section && document.getElementById(item.section)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [page])
  return MENU.findIndex((item) => item.type === 'page' && item.page === page && (item.section ?? null) === section)
}

/** Menú de escritorio: una marca se desliza al enlace que se apunta y vuelve. */
function Nav({ page }) {
  const current = useCurrent(page)
  const [hover, setHover] = useState(-1)
  const [box, setBox] = useState(null)
  const list = useRef(null)
  const index = hover >= 0 ? hover : current

  useEffect(() => {
    const place = () => {
      const el = list.current?.children[index]
      setBox(el ? { left: el.offsetLeft, width: el.offsetWidth } : null)
    }
    place()
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [index])

  return (
    <nav aria-label="Principal" className="relative hidden lg:block">
      <span aria-hidden="true" className="d6-nav-mark" style={box ? { width: box.width, transform: `translateX(${box.left}px)` } : { opacity: 0 }} />
      <ul ref={list} className="relative flex" onPointerLeave={() => setHover(-1)}>
        {MENU.map((item, i) => (
          <li key={item.label} onPointerEnter={() => setHover(i)}>
            <NavItem item={item} className="flex h-11 items-center whitespace-nowrap px-3 font-medium xl:px-4" />
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Header() {
  const { go, page } = useApp()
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
    <>
      <header data-header data-open={open} className="d6-header sticky top-0 z-50">
        <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5rem]">
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" onClick={() => setOpen(false)}>
            <Img asset={img.logo} eager className="h-[2.875rem] w-auto lg:h-[3.25rem]" />
          </PageLink>
          <Nav page={page} />
          <div className="hidden items-center gap-4 lg:flex xl:gap-6">
            <a href={links.login} {...external} className="d6-link flex h-11 items-center whitespace-nowrap font-medium">
              {loginLabel}
            </a>
            <Button tone="wa" href={links.whatsappVentas} className="!min-h-[2.875rem] !px-5">
              Contactar
            </Button>
          </div>
          <button
            ref={btn}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Cerrar el menú' : 'Abrir el menú'}
            onClick={() => (open ? close() : setOpen(true))}
            className="d6-burger -mr-3 grid h-12 w-12 place-items-center lg:hidden"
          >
            <span aria-hidden="true" />
          </button>
        </Container>
        <span aria-hidden="true" data-progress className="d6-progress" />
      </header>

      <div id={MENU_ID} inert={!open} data-open={open} data-lenis-prevent className="d6-sheet lg:hidden">
        <Container className="flex min-h-full flex-col pb-24 pt-[6rem]">
          <nav aria-label="Menú principal">
            <ul>
              {MENU.map((item, i) => (
                <li key={item.label} className="d6-sheet-item border-b border-cafe-950/10" style={{ '--i': i }}>
                  <NavItem item={item} onClick={pick(item)} className="flex min-h-[3.75rem] items-center text-[1.75rem] font-semibold tracking-[-0.03em]" />
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Button tone="wa" href={links.whatsappVentas} onClick={() => setOpen(false)}>
              Contactar
            </Button>
            <Button tone="linea" href={links.login} onClick={() => setOpen(false)}>
              {loginLabel}
            </Button>
          </div>
          <p className="mt-8 text-cafe-700">
            <a href={contact.phoneHref} className="flex min-h-[2.75rem] items-center">
              {contact.phoneDisplay}
            </a>
            <a href={contact.emailHref} className="flex min-h-[2.75rem] items-center">
              {topbar.email}
            </a>
            <span className="flex min-h-[2.75rem] items-center">{topbar.hours}</span>
          </p>
        </Container>
      </div>
    </>
  )
}
