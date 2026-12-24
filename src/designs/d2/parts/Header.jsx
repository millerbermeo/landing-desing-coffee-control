import { useCallback, useEffect, useRef, useState } from 'react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, links, loginLabel, nav, referencePrices, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { useEscape, useLockBodyScroll } from '../../../shared/motion.jsx'
import { Container, Roll, external } from './ui.jsx'

const MENU_ID = 'd2-menu'

const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

export function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} {...external} className="flex min-h-[44px] items-center gap-2.5 font-bold">
            <Icon aria-hidden="true" className="h-4 w-4" />
            <Roll>{label}</Roll>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Cinta "Precios de referencia": solo aparece cuando hay valores en content.js. */
export function PriceTicker({ data = referencePrices }) {
  if (!data?.items?.length) return null
  return (
    <aside aria-label={data.label} className="relative z-10 mt-[84px] border-y border-cafe-800 py-3 text-[0.9375rem]">
      <Marquee duration={36}>
        <span className="mx-8 font-bold text-pergamino-200">{data.label}</span>
        {data.items.map((item) => (
          <span key={item.label} className="mx-8 whitespace-nowrap">
            {item.label} <strong className="ml-2 tabular-nums">{item.value}</strong>
          </span>
        ))}
      </Marquee>
    </aside>
  )
}

function Menu({ open, onClose }) {
  const panel = useRef(null)
  const closeBtn = useRef(null)
  useLockBodyScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (open) closeBtn.current?.focus({ preventScroll: true })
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
      data-open={open}
      onKeyDown={onKeyDown}
      className="d2-menu fixed inset-0 z-[150]"
    >
      <div data-lenis-prevent className="d2-menu-in h-full overflow-y-auto bg-pergamino-200 text-cafe-950">
        <Container className="flex min-h-full flex-col pb-24 lg:pb-12">
          <div className="flex h-[84px] shrink-0 items-center justify-between">
            <Img asset={img.logo} alt="" className="h-12 w-auto" />
            <button ref={closeBtn} type="button" onClick={onClose} className="d2-btn d2-btn-ink !min-h-[46px] !px-5">
              <Roll>Cerrar</Roll>
            </button>
          </div>
          <div className="grid flex-1 items-end gap-x-14 gap-y-12 pt-8 lg:grid-cols-12">
            <nav aria-label="Menú principal" className="lg:col-span-8">
              <ul>
                {nav.map((item, i) => {
                  const inner = (
                    <span className="d2-menu-line" style={{ '--i': i }}>
                      <Roll>{item.label}</Roll>
                    </span>
                  )
                  const cls =
                    'd2-type block overflow-clip text-[clamp(2.5rem,min(8.4vw,13.5svh),8rem)] font-light !leading-[1.12] aria-[current=page]:font-extrabold'
                  return (
                    <li key={item.label}>
                      {item.type === 'page' ? (
                        <PageLink page={item.page} onClick={onClose} className={cls}>
                          {inner}
                        </PageLink>
                      ) : (
                        <a href={item.href} {...external} onClick={onClose} className={cls}>
                          {inner}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="text-[1.0625rem] font-semibold lg:col-span-4">
              <a href={links.login} {...external} onClick={onClose} className="d2-btn d2-btn-ink mb-7 w-full sm:w-auto">
                <Img asset={img.mascotFace} alt="" className="h-7 w-auto" />
                <Roll>{loginLabel}</Roll>
              </a>
              <p className="flex min-h-[40px] items-center">{topbar.hours}</p>
              <p>
                <a href={contact.emailHref} className="flex min-h-[44px] items-center">
                  <span className="d2-ul">{topbar.email}</span>
                </a>
              </p>
              <p>
                <a href={links.whatsapp} {...external} className="flex min-h-[44px] items-center">
                  <span className="d2-ul">{topbar.supportLabel}</span>
                </a>
              </p>
              <SocialLinks className="mt-3" />
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)
  const close = useCallback(() => {
    setOpen(false)
    menuBtn.current?.focus({ preventScroll: true })
  }, [])

  return (
    <>
      <header data-head className="d2-head fixed inset-x-0 top-0 z-50">
        <Container className="flex h-[84px] items-center justify-between gap-4">
          <PageLink page="inicio" aria-label="Coffee Control, ir al inicio" className="shrink-0">
            <Img asset={img.logo} eager className="h-12 w-auto lg:h-14" />
          </PageLink>
          <div className="flex items-center gap-2">
            <a
              href={links.login}
              {...external}
              className="d2-btn !hidden !min-h-[46px] !px-4 sm:!inline-flex bg-cafe-900 text-cafe-50"
            >
              <Img asset={img.mascotFace} alt="" eager className="h-7 w-auto" />
              <Roll>{loginLabel}</Roll>
            </a>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls={MENU_ID}
              onClick={() => setOpen(true)}
              className="d2-btn d2-btn-sun !min-h-[46px] !px-5"
            >
              <span aria-hidden="true" className="grid gap-[5px]">
                <i className="block h-[2px] w-5 bg-current" />
                <i className="block h-[2px] w-3 bg-current" />
              </span>
              <Roll>Menú</Roll>
            </button>
          </div>
        </Container>
      </header>
      <Menu open={open} onClose={close} />
    </>
  )
}
