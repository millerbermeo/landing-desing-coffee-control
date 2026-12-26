import { lazy } from 'react'
import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import Schedule from './parts/Schedule.jsx'
import { Arrow, CopyPhone, Tile, WhatsAppLink, external } from './parts/ui.jsx'
import beanPoster from './three/grano.webp'

const BeanScene = lazy(() => import('./three/BeanScene.jsx'))

function LinkTile({ href, icon: Icon, label, children, span, tone = 'white', out = false }) {
  return (
    <Tile as="a" href={href} {...(out ? external : {})} span={span} tone={tone} className="d3-link flex min-h-[10rem] flex-col justify-between gap-5 p-5 xl:p-6">
      <span className="flex items-start justify-between">
        <span className="d3-icon d3-pop">
          <Icon aria-hidden="true" size="1.4375rem" strokeWidth={2.2} />
        </span>
        <Arrow className="!h-10 !w-10 bg-cafe-950/[0.07]" />
      </span>
      <span>
        <span className="block text-[0.8125rem] font-bold text-cafe-700">{label}</span>
        <span className="mt-0.5 block text-[1.0625rem] font-bold leading-tight xl:text-[1.1875rem]">{children}</span>
      </span>
    </Tile>
  )
}

export default function Contact() {
  return (
    <div className="d3-sections">
      <section className="d3-grid">
        <Tile data-bean-card span="col-span-2 md:col-span-8" tone="espresso" className="flex min-h-[22.5rem] flex-col justify-between gap-10 p-7 max-xl:pt-[11.875rem] xl:min-h-[52svh] xl:p-12">
          <span aria-hidden="true" className="d3-clip">
            <span className="d3-dots" />
          </span>
          <Scene3D scene={BeanScene} poster={beanPoster} posterClassName="p-[18%]" className="!absolute right-0 top-0 h-[11.25rem] w-[55%] xl:h-[52%] xl:w-[38%]" />
          <p className="d3-pop-sm relative max-w-[16ch] text-[1.375rem] font-semibold leading-tight text-pergamino-200 sm:max-w-[20ch] xl:max-w-[17ch] xl:text-[1.75rem]">{contactPage.subtitle}</p>
          <h1 className="d3-type d3-pop relative text-[13.5vw] text-pergamino-100 md:text-[9vw] xl:text-[min(7.6vw,9.5rem)]">
            <span data-title>{contactPage.title}</span>
          </h1>
        </Tile>
        <Tile span="col-span-2 md:col-span-4" tone="sand" className="grid min-h-[16.25rem] place-items-end justify-center px-6 pt-8">
          <div data-ring className="d3-pop origin-bottom">
            <Img asset={img.mascotPhone} eager className="h-auto w-[12.5rem] xl:w-[15.625rem]" />
          </div>
        </Tile>
        <Tile span="col-span-2 md:col-span-12" tone="honey" className="p-6 xl:p-8">
          <Schedule className="xl:!flex-row xl:items-center [&>ul]:xl:w-[22.5rem]" />
        </Tile>
      </section>

      <div className="grid gap-[var(--gap)] xl:grid-cols-2">
        {contactPage.cards.map((card, i) => (
          <section key={card.key} aria-label={card.title} className="grid grid-cols-2 content-start gap-[var(--gap)]">
            <Tile span="col-span-2" tone={i ? 'leaf' : 'cherry'} className="flex min-h-[14.375rem] flex-col justify-between gap-8 p-7 xl:p-9">
              <h2 className="d3-type d3-pop text-[clamp(2.5rem,4.2vw,4rem)]">{card.title}</h2>
              <WhatsAppLink href={card.cta.href} className="sm:self-start">
                {card.cta.label}
              </WhatsAppLink>
            </Tile>
            <Tile span="col-span-2" className="flex flex-wrap items-center justify-between gap-4 p-5 xl:p-6">
              <span className="d3-icon d3-pop">
                <Phone aria-hidden="true" size="1.4375rem" strokeWidth={2.2} />
              </span>
              <a href={card.phoneHref} className="d3-type mr-auto flex min-h-[3rem] items-center whitespace-nowrap text-[1.625rem] tabular-nums hover:underline sm:text-[2rem]">
                {card.phoneDisplay}
              </a>
              <CopyPhone className="bg-pergamino-200 text-cafe-950" />
            </Tile>
            <LinkTile href={card.emailHref} icon={Mail} label="Correo" span="col-span-2">
              <span className="break-all sm:break-normal">{card.email}</span>
            </LinkTile>
            <LinkTile href={card.download.href} icon={FileDown} label="Documento" span="col-span-2 sm:col-span-1" tone="sand" out>
              {card.download.label}
            </LinkTile>
            <Tile span="col-span-2 sm:col-span-1" tone="sack" className="min-h-[10rem]">
              <div className="d3-clip">
                <div
                  aria-hidden="true"
                  className="d3-par absolute -right-12 top-1/2 h-[23.75rem] w-[18.125rem] -translate-y-1/2 scale-[0.42] bg-no-repeat mix-blend-multiply"
                  style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: '120rem auto', backgroundPosition: '-99.5rem -2.25rem' }}
                />
              </div>
              <div className="relative flex h-full min-h-[10rem] flex-col justify-between p-5 xl:p-6">
                <span className="d3-icon d3-pop">
                  <MapPin aria-hidden="true" size="1.4375rem" strokeWidth={2.2} />
                </span>
                <p className="max-w-[10ch] text-[1.0625rem] font-bold leading-tight xl:text-[1.1875rem]">{card.location}</p>
              </div>
            </Tile>
          </section>
        ))}
      </div>
    </div>
  )
}
