import { ArrowUp, Clock, Mail, Phone } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { scrollToTarget } from '../../../motion/engine.js'
import { brand, contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { Container, external } from './ui.jsx'
import { SocialLinks } from './Header.jsx'

// Dónde se corta la tira de personajes (1140 px) en teléfonos
const WALK_ROWS = [
  { from: 0, to: 600 },
  { from: 600, to: 1140 },
]

const rowLink = 'flex min-h-[2.75rem] items-center gap-3'

/**
 * Pie de página. `band` pinta la franja de fique que lo separa del contenido
 * (en Contacto las tarjetas ya descansan sobre el fique, así que no se repite).
 */
export default function Footer({ band = true }) {
  return (
    <footer className="relative">
      {band ? <div aria-hidden="true" className="d1-burlap h-24 lg:h-32" /> : null}

      <Container className={`relative pb-24 ${band ? '' : 'pt-14 lg:pt-20'}`}>
        <PageLink
          page="inicio"
          aria-label="Coffee Control, ir al inicio"
          className={`inline-block ${band ? '-mt-11 lg:-mt-14' : ''}`}
        >
          <Img asset={img.logo} className="h-[5.5rem] w-auto lg:h-28" />
        </PageLink>

        <p data-rise className="d1-display mt-8 max-w-[18ch] text-balance text-[clamp(2.25rem,5vw,4.5rem)] text-cafe-950 lg:mt-10">
          Del cafetal al despacho, <span className="d1-italic text-cafe-600">todo en orden.</span>
        </p>

        <div className="mt-8 grid gap-x-8 gap-y-10 border-t border-cafe-200 pt-8 lg:mt-10 lg:grid-cols-12 lg:pt-10">
          <div className="lg:col-span-6">
            <p className="d1-lead max-w-[34rem] text-[1.375rem] text-cafe-900 lg:text-[1.625rem]">{brand.description}</p>
            <SocialLinks className="mt-7" />
          </div>

          <ul className="text-[1.0625rem] font-semibold text-cafe-800 lg:col-span-4 lg:col-start-8">
            <li>
              <a href={contact.phoneHref} className={rowLink}>
                <Phone aria-hidden="true" size="1.125rem" className="shrink-0 text-cafe-600" />
                <span className="d1-ul lining-nums">{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className={rowLink}>
                <Mail aria-hidden="true" size="1.125rem" className="shrink-0 text-cafe-600" />
                <span className="d1-ul">{topbar.email}</span>
              </a>
            </li>
            <li>
              <a href={links.whatsapp} {...external} className={rowLink}>
                <WhatsAppIcon aria-hidden="true" className="h-[1.125rem] w-[1.125rem] shrink-0 text-hoja-700" />
                <span className="d1-ul">{topbar.supportLabel}</span>
              </a>
            </li>
            <li className="flex min-h-[2.75rem] items-center gap-3">
              <Clock aria-hidden="true" size="1.125rem" className="shrink-0 text-cafe-600" />
              {topbar.hours}
            </li>
          </ul>
        </div>

        {/* El recorrido del café: se descubre de izquierda a derecha con el scroll
            (dos capas que se mueven en sentido contrario). En teléfonos se parte en
            dos renglones para que los personajes no queden diminutos. */}
        <div className="mt-12 hidden sm:block lg:mt-16">
          <div data-walk className="overflow-clip">
            <div data-walk-img>
              <Img asset={img.mascotTimeline} className="h-auto w-full" />
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-7 sm:hidden">
          {WALK_ROWS.map(({ from, to }, i) => (
            <div key={from} className={`overflow-clip ${i ? 'ml-auto' : ''}`} style={{ width: `${((to - from) / 600) * 100}%` }}>
              <div data-walk className="overflow-clip">
                <div data-walk-img>
                  <Img
                    asset={img.mascotTimeline}
                    alt={i ? '' : undefined}
                    className="h-auto max-w-none"
                    style={{ width: `${(1140 / (to - from)) * 100}%`, marginLeft: `${(-from / (to - from)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-cafe-200 pt-6 text-[0.9375rem] text-cafe-700 md:flex-row md:items-center md:justify-between lg:mt-14">
          <nav aria-label="Pie de página">
            <ul className="-mx-3 flex flex-wrap items-center font-bold text-cafe-900">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.type === 'page' ? (
                    <PageLink page={item.page} className="flex min-h-[2.75rem] items-center px-3">
                      <span className="d1-ul">{item.label}</span>
                    </PageLink>
                  ) : (
                    <a href={item.href} {...external} className="flex min-h-[2.75rem] items-center px-3">
                      <span className="d1-ul">{item.label}</span>
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a href={links.login} {...external} className="flex min-h-[2.75rem] items-center px-3">
                  <span className="d1-ul">{loginLabel}</span>
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>{brand.copyright}</p>
            <button type="button" onClick={() => scrollToTarget(0)} className="d1-copy -ml-4 md:ml-0">
              <ArrowUp aria-hidden="true" size="1rem" />
              Volver arriba
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
