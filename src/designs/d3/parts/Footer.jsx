import { brand, contact, links, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { NavList, SOCIALS } from './Rail.jsx'
import { Tile, external } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="d3-grid pt-3">
      <Tile span="col-span-2 md:col-span-12" tone="sand" flat className="overflow-hidden px-5 pb-6 pt-8 xl:px-10">
        <Img data-march asset={img.mascotTimeline} className="h-auto w-[720px] max-w-none sm:w-full sm:max-w-full" />
      </Tile>

      <Tile span="col-span-2 md:col-span-12 xl:col-span-6" tone="cafe" className="flex flex-col justify-between gap-10 p-7 xl:p-9">
        <Img asset={img.logo} className="h-auto w-[180px]" />
        <p className="d3-pop-sm text-[1.25rem] font-semibold leading-snug xl:text-[1.5rem]">{brand.description}</p>
      </Tile>

      <Tile span="col-span-2 md:col-span-5 xl:col-span-3" className="p-3">
        <nav aria-label="Pie de página">
          <NavList />
        </nav>
      </Tile>

      <div className="col-span-2 grid grid-cols-3 gap-3 md:col-span-7 xl:col-span-3">
        {SOCIALS.map(({ label, href, Icon }) => (
          <a
            key={label}
            data-cell
            href={href}
            {...external}
            aria-label={label}
            className="d3-btn min-h-[92px] !rounded-[26px] bg-superficie-clara !px-0"
          >
            <Icon aria-hidden="true" className="h-6 w-6" />
          </a>
        ))}
        <ul data-cell className="col-span-3 rounded-[30px] bg-superficie-clara px-6 py-4 text-[0.9375rem] font-semibold">
          {[
            { text: contact.phoneDisplay, href: contact.phoneHref },
            { text: topbar.email, href: contact.emailHref },
            { text: topbar.supportLabel, href: links.whatsapp, out: true },
          ].map((r) => (
            <li key={r.text}>
              <a href={r.href} {...(r.out ? external : {})} className="flex min-h-[40px] items-center hover:underline">
                {r.text}
              </a>
            </li>
          ))}
          <li className="flex min-h-[40px] items-center leading-tight">{topbar.hours}</li>
        </ul>
      </div>
      <p className="col-span-2 px-3 pb-20 pt-3 text-[0.9375rem] text-cafe-700 md:col-span-12 xl:pb-24 xl:text-right xl:pr-24">{brand.copyright}</p>
    </footer>
  )
}
