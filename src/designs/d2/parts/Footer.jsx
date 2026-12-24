import { Clock, Mail, Phone } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { brand, contact, links, topbar } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { SocialLinks } from './Chrome.jsx'
import { Container, EXTERNAL, Glow } from './ui.jsx'

const ROW = 'inline-flex min-h-[44px] items-center gap-3 transition-colors hover:text-pergamino-200'

export default function Footer() {
  return (
    <footer className="relative mt-8">
      {/* El costal de fique, como hilo que cose el pie a la página */}
      <div aria-hidden="true" className="relative h-4 sm:h-5">
        <div
          className="absolute inset-0 opacity-55"
          style={{ backgroundImage: bg(img.burlap), backgroundSize: 'auto 360%', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-6px_10px_-4px_rgba(0,0,0,0.7)]" />
      </div>

      <div className="relative bg-[#0F0A08]">
        <Glow className="left-1/2 top-0 h-[420px] w-[900px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2" color="154,111,72" strength={0.2} />

        <Container className="relative grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-4">
            <PageLink page="inicio" aria-label={`${brand.name}: ir al inicio`} className="inline-block rounded-lg">
              <Img asset={img.logo} alt={brand.name} className="h-16 w-auto" />
            </PageLink>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-cafe-100/85">{brand.description}</p>
            <SocialLinks className="mt-7" />
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            {/* El recorrido del café: en pantallas angostas se desliza de lado para no encogerlo */}
            <div
              className="d2-scroll-x -mx-5 overflow-x-auto px-5 pb-3 sm:mx-0 sm:px-0"
              tabIndex={0}
              role="group"
              aria-label={img.mascotTimeline.alt}
            >
              <Img asset={img.mascotTimeline} className="h-auto w-[760px] max-w-none md:w-full md:max-w-full" />
            </div>

            <ul className="mt-8 grid gap-x-8 text-[15px] font-medium text-cafe-100/85 sm:grid-cols-2">
              <li>
                <a href={links.whatsapp} {...EXTERNAL} className={ROW}>
                  <WhatsAppIcon size={18} aria-hidden="true" className="shrink-0 text-hoja-400" />
                  {topbar.supportLabel}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={ROW}>
                  <Phone size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className={`${ROW} break-all`}>
                  <Mail size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
                  {contact.email}
                </a>
              </li>
              <li className="flex min-h-[44px] items-center gap-3">
                <Clock size={18} aria-hidden="true" className="shrink-0 text-pergamino-300" />
                {contact.hours}
              </li>
            </ul>
          </div>
        </Container>

        <div className="relative border-t border-white/10">
          <Container className="pb-24 pt-6 text-sm text-cafe-100/80 min-[1400px]:pb-8">
            <p className="min-[1400px]:text-center">{brand.copyright}</p>
          </Container>
        </div>
      </div>
    </footer>
  )
}
