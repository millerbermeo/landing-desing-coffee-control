import { ArrowUp } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { scrollToTarget } from '../../../motion/engine.js'
import { brand, contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import Marquee from '../../../shared/Marquee.jsx'
import { SocialLinks } from './Header.jsx'
import { Container, Roll, external } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="d2-s-caoba relative overflow-x-clip">
      {/* El recorrido del café, en marcha continua */}
      <Marquee duration={46} repeat={2} className="bg-pergamino-200 py-5 lg:py-7">
        <Img asset={img.mascotTimeline} className="mr-16 h-[4.25rem] w-auto max-w-none lg:h-[6.25rem]" />
      </Marquee>

      <Container className="grid gap-x-10 gap-y-12 pt-16 lg:grid-cols-12 lg:pt-24">
        <p data-lines className="text-[1.375rem] font-medium leading-snug text-cafe-50 lg:col-span-5 lg:text-[1.75rem]">
          {brand.description}
        </p>
        <nav aria-label="Pie de página" className="lg:col-span-3 lg:col-start-6 xl:col-start-7">
          <p className="mb-3 border-b border-cafe-700 pb-3 text-[0.875rem] font-bold text-pergamino-200">Secciones</p>
          <ul className="text-[1.0625rem] font-bold">
            {nav.map((item) => (
              <li key={item.label}>
                {item.type === 'page' ? (
                  <PageLink page={item.page} className="flex min-h-[2.75rem] items-center aria-[current=page]:text-pergamino-200">
                    <Roll>{item.label}</Roll>
                  </PageLink>
                ) : (
                  <a href={item.href} {...external} className="flex min-h-[2.75rem] items-center">
                    <Roll>{item.label}</Roll>
                  </a>
                )}
              </li>
            ))}
            <li>
              <a href={links.login} {...external} className="flex min-h-[2.75rem] items-center">
                <Roll>{loginLabel}</Roll>
              </a>
            </li>
          </ul>
        </nav>
        <div className="lg:col-span-4 xl:col-span-3">
          <p className="mb-3 border-b border-cafe-700 pb-3 text-[0.875rem] font-bold text-pergamino-200">Contacto</p>
          <ul className="text-[1.0625rem]">
          <li>
            <a href={contact.phoneHref} className="flex min-h-[2.75rem] items-center">
              <span className="d2-ul">{contact.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={contact.emailHref} className="flex min-h-[2.75rem] items-center">
              <span className="d2-ul">{topbar.email}</span>
            </a>
          </li>
          <li>
            <a href={links.whatsapp} {...external} className="flex min-h-[2.75rem] items-center">
              <span className="d2-ul">{topbar.supportLabel}</span>
            </a>
          </li>
          <li className="flex min-h-[2.75rem] items-center">{topbar.hours}</li>
          </ul>
        </div>
      </Container>

      <Container className="pt-14 lg:pt-20">
        <p aria-hidden="true" className="d2-type cc-line-mask overflow-clip whitespace-nowrap text-[8.9vw] text-pergamino-200 lg:text-[9.9vw] min-[1680px]:text-[10.4rem]">
          <span data-foot-name className="block">
            {brand.name}
          </span>
        </p>
        <div className="mt-6 flex flex-col gap-3 border-t border-cafe-700 pb-24 pt-5 text-[0.9375rem] text-cafe-300 md:flex-row md:items-center md:justify-between lg:pb-24">
          <p className="md:order-2">{brand.copyright}</p>
          <SocialLinks className="text-cafe-50" />
          <button type="button" onClick={() => scrollToTarget(0)} className="flex min-h-[2.75rem] items-center gap-2 self-start font-bold text-pergamino-200 md:order-3 md:self-auto">
            <Roll>Volver arriba</Roll>
            <ArrowUp aria-hidden="true" size="1.125rem" strokeWidth={2.75} />
          </button>
        </div>
      </Container>
    </footer>
  )
}
