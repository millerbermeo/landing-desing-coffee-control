import { ArrowUp } from 'lucide-react'
import { brand, contact, links, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import { scrollToTarget } from '../../../motion/engine.js'
import Img from '../../../shared/Img.jsx'
import { NavList, SOCIALS } from './Rail.jsx'
import { Tile, external } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="d3-grid pt-[var(--sec)]">
      <Tile span="col-span-2 md:col-span-12" tone="sand" flat className="overflow-hidden px-5 pb-6 pt-8 xl:px-10">
        <Img data-march asset={img.mascotTimeline} className="h-auto w-[45rem] max-w-none sm:w-full sm:max-w-full" />
      </Tile>

      <Tile span="col-span-2 md:col-span-12 xl:col-span-6" tone="cafe" className="flex flex-col justify-between gap-10 p-7 xl:p-9">
        <Img asset={img.logo} className="d3-par h-auto w-[12.5rem]" />
        <p className="d3-pop-sm text-pretty text-[1.25rem] font-semibold leading-snug xl:text-[1.5rem]">{brand.description}</p>
      </Tile>

      <Tile span="col-span-2 md:col-span-5 xl:col-span-3" className="p-3">
        <nav aria-label="Pie de página">
          <NavList />
        </nav>
      </Tile>

      <div className="col-span-2 flex flex-col gap-[var(--gap)] md:col-span-7 xl:col-span-3">
        <ul className="grid grid-cols-3 gap-[var(--gap)]">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label} data-cell>
              <a href={href} {...external} aria-label={label} className="d3-social">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </a>
            </li>
          ))}
        </ul>
        <ul data-cell className="flex-1 rounded-[var(--radius)] bg-superficie-clara px-6 py-4 text-[0.9375rem] font-semibold">
          {[
            { text: contact.phoneDisplay, href: contact.phoneHref },
            { text: topbar.email, href: contact.emailHref },
            { text: topbar.supportLabel, href: links.whatsapp, out: true },
          ].map((r) => (
            <li key={r.text}>
              <a href={r.href} {...(r.out ? external : {})} className="flex min-h-[2.75rem] items-center break-all hover:underline">
                {r.text}
              </a>
            </li>
          ))}
          <li className="flex min-h-[2.75rem] items-center leading-tight text-cafe-700">{topbar.hours}</li>
        </ul>
      </div>
      <div className="col-span-2 flex flex-col items-start gap-4 px-2 pb-20 pt-3 md:col-span-12 md:flex-row md:items-center md:justify-between xl:pb-6 xl:pr-24">
        <button type="button" onClick={() => scrollToTarget(0)} className="d3-btn !min-h-[2.875rem] bg-cafe-900 !text-[0.9375rem] text-pergamino-100">
          <ArrowUp aria-hidden="true" size="1.125rem" strokeWidth={2.6} />
          Volver arriba
        </button>
        <p className="text-[0.9375rem] text-cafe-700">{brand.copyright}</p>
      </div>
    </footer>
  )
}
