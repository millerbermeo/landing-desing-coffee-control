import { ArrowUp, Mail, Phone } from 'lucide-react'
import { brand, contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import { PageLink } from '../../../app/AppContext.jsx'
import { scrollToTarget } from '../../../motion/engine.js'
import Img from '../../../shared/Img.jsx'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { Button, Container, external } from './ui.jsx'

const SOCIALS = [
  { label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
]

const ROW = 'd6-link flex min-h-[2.75rem] items-center gap-2.5'

export default function Footer() {
  return (
    <footer className="d6-footer pb-24 pt-14 lg:pb-10">
      <Container>
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <Img data-timeline asset={img.mascotTimeline} className="mx-auto h-auto w-[45rem] max-w-none sm:w-full sm:max-w-[68.75rem]" />
        </div>
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Img asset={img.logo} className="h-auto w-[13.125rem]" />
            <p className="mt-5 max-w-[25rem] text-cafe-700">{brand.description}</p>
            <ul className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...external}
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full text-cafe-800 ring-1 ring-cafe-300 transition duration-200 hover:bg-cafe-900 hover:text-claro hover:ring-cafe-900"
                  >
                    <Icon aria-hidden="true" className="h-[1.0625rem] w-[1.0625rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Pie de página">
            <h2 className="mb-3 text-[1.125rem] font-semibold">Navegación</h2>
            <ul className="grid grid-cols-2 gap-x-6 text-cafe-700 sm:grid-cols-1">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.type === 'page' ? (
                    <PageLink page={item.page} className={ROW}>
                      {item.label}
                    </PageLink>
                  ) : (
                    <a href={item.href} {...external} className={ROW}>
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a href={links.login} {...external} className={ROW}>
                  {loginLabel}
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-[1.125rem] font-semibold">Contáctenos</h2>
            <ul className="text-cafe-700">
              <li>
                <a href={contact.phoneHref} className={ROW}>
                  <Phone aria-hidden="true" size="1rem" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className={ROW}>
                  <Mail aria-hidden="true" size="1rem" />
                  {contact.email}
                </a>
              </li>
              <li className="flex min-h-[2.75rem] items-center">{contact.location}</li>
              <li className="flex min-h-[2.75rem] items-center">{topbar.hours}</li>
            </ul>
            <Button tone="wa" href={links.whatsapp} className="mt-4">
              {topbar.supportLabel}
            </Button>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cafe-200 pt-5 text-[0.9375rem] text-cafe-600">
          <p>{brand.copyright}</p>
          <button type="button" onClick={() => scrollToTarget(0)} className="d6-link flex min-h-[2.75rem] items-center gap-2 font-semibold">
            Volver arriba
            <ArrowUp aria-hidden="true" size="1rem" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
