import { brand, contact, links, loginLabel, nav, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { NavItem, Socials } from './Frame.jsx'
import { Container, Foliage, external } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="relative z-[8] overflow-clip bg-cafe-950 text-pergamino-100">
      <Foliage data-slide-x className="-mx-[12vw] h-[84px] lg:h-[110px]" />
      <Container className="grid gap-x-12 gap-y-10 pt-12 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-6">
          <Img asset={img.logo} className="h-auto w-[230px] lg:w-[300px]" />
          <p className="mt-8 max-w-[34rem] text-[1.1875rem] font-medium leading-relaxed text-cafe-100">{brand.description}</p>
        </div>
        <nav aria-label="Pie de página" className="lg:col-span-3">
          <ul className="d4-cap text-[1.0625rem]">
            {nav.map((item) => (
              <li key={item.label}>
                <NavItem item={item} className="flex min-h-[46px] items-center aria-[current=page]:text-pergamino-200">
                  <span className="d4-ul">{item.label}</span>
                </NavItem>
              </li>
            ))}
            <li>
              <a href={links.login} {...external} className="flex min-h-[46px] items-center">
                <span className="d4-ul">{loginLabel}</span>
              </a>
            </li>
          </ul>
        </nav>
        <ul className="font-medium lg:col-span-3">
          <li>
            <a href={contact.phoneHref} className="flex min-h-[44px] items-center">
              <span className="d4-ul">{contact.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={contact.emailHref} className="flex min-h-[44px] items-center">
              <span className="d4-ul">{topbar.email}</span>
            </a>
          </li>
          <li>
            <a href={links.whatsapp} {...external} className="flex min-h-[44px] items-center">
              <span className="d4-ul">{topbar.supportLabel}</span>
            </a>
          </li>
          <li className="flex min-h-[44px] items-center">{topbar.hours}</li>
          <li className="-ml-3">
            <Socials />
          </li>
        </ul>
      </Container>
      <div className="d4-burlap mt-12 overflow-x-auto [scrollbar-width:none] lg:mt-12 lg:overflow-clip">
        <Container className="w-[820px] py-7 lg:w-full lg:py-10">
          <Img data-caravan asset={img.mascotTimeline} className="h-auto w-full" />
        </Container>
      </div>
      <Container className="pb-28 pt-6 text-[0.9375rem] text-cafe-200 lg:pb-[104px] lg:text-center">{brand.copyright}</Container>
    </footer>
  )
}
