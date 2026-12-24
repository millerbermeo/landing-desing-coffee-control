import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { Arrow, Tile, WhatsAppLink, external } from './parts/ui.jsx'

function LinkTile({ href, icon: Icon, children, span, tone = 'white', out = false }) {
  return (
    <Tile as="a" href={href} {...(out ? external : {})} span={span} tone={tone} className="flex min-h-[150px] flex-col justify-between p-5">
      <span className="flex items-start justify-between">
        <Icon aria-hidden="true" size={26} strokeWidth={2.1} className="d3-pop" />
        <Arrow className="!h-10 !w-10 bg-cafe-950/[0.07]" />
      </span>
      <span className="text-[1.0625rem] font-bold leading-tight xl:text-[1.125rem]">{children}</span>
    </Tile>
  )
}

export default function Contact() {
  return (
    <div className="space-y-3">
      <section className="d3-grid">
        <Tile span="col-span-2 md:col-span-8" tone="espresso" className="flex flex-col justify-between gap-16 p-7 xl:min-h-[46svh] xl:p-12">
          <p className="d3-pop-sm max-w-[20ch] text-[1.375rem] font-semibold leading-tight text-pergamino-200 xl:text-[1.75rem]">{contactPage.subtitle}</p>
          <h1 className="d3-type d3-pop text-[14.5vw] text-pergamino-100 md:text-[10vw] xl:text-[min(8vw,9.5rem)]">
            <span data-title>{contactPage.title}</span>
          </h1>
        </Tile>
        <Tile span="col-span-2 md:col-span-4" tone="sand" className="grid min-h-[240px] place-items-end justify-center px-6 pt-8">
          <div data-ring className="d3-pop origin-bottom">
            <Img asset={img.mascotPhone} eager className="h-auto w-[200px] xl:w-[234px]" />
          </div>
        </Tile>
      </section>

      <div className="grid gap-3 xl:grid-cols-2">
        {contactPage.cards.map((card, i) => (
          <section key={card.key} aria-label={card.title} className="grid grid-cols-2 content-start gap-3">
            <Tile span="col-span-2" tone={i ? 'espresso' : 'cherry'} className="flex min-h-[210px] flex-col justify-between gap-8 p-7 xl:p-9">
              <h2 className="d3-type d3-pop text-[clamp(2.5rem,4.2vw,4rem)]">{card.title}</h2>
              <WhatsAppLink href={card.cta.href} className="sm:self-start">
                {card.cta.label}
              </WhatsAppLink>
            </Tile>
            <LinkTile href={card.phoneHref} icon={Phone} span="col-span-2 sm:col-span-1">
              <span className="whitespace-nowrap tabular-nums">{card.phoneDisplay}</span>
            </LinkTile>
            <LinkTile href={card.download.href} icon={FileDown} span="col-span-2 sm:col-span-1" tone="sand" out>
              {card.download.label}
            </LinkTile>
            <LinkTile href={card.emailHref} icon={Mail} span="col-span-2 sm:col-span-1">
              {card.email.split('@')[0]}@<wbr />
              {card.email.split('@')[1]}
            </LinkTile>
            <Tile span="col-span-2 sm:col-span-1" className="min-h-[150px]">
              <div className="d3-clip bg-superficie-clara">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 top-1/2 h-[380px] w-[290px] -translate-y-1/2 scale-[0.42] bg-no-repeat mix-blend-multiply"
                  style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: '1920px auto', backgroundPosition: '-1592px -36px' }}
                />
              </div>
              <div className="relative flex h-full min-h-[150px] flex-col justify-between p-5">
                <MapPin aria-hidden="true" size={26} strokeWidth={2.1} />
                <p className="max-w-[9ch] text-[1.0625rem] font-bold leading-tight xl:text-[1.125rem]">{card.location}</p>
              </div>
            </Tile>
          </section>
        ))}
      </div>
    </div>
  )
}
