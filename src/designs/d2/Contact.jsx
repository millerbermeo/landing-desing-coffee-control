import { FileDown } from 'lucide-react'
import { contactPage } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { Container, Masked, WhatsAppLink, external } from './parts/ui.jsx'

function Line({ children }) {
  return (
    <li>
      <div data-rule className="h-px origin-left bg-cafe-700" />
      <div className="flex min-h-[72px] items-center text-[1.125rem] font-semibold text-cafe-50 lg:text-[1.375rem]">{children}</div>
    </li>
  )
}

export default function Contact() {
  return (
    <div className="overflow-x-clip pb-28 pt-[132px] lg:pb-52 lg:pt-[20svh]">
      <Container>
        <h1 className="d2-type cc-line-mask overflow-clip whitespace-nowrap text-[10.6vw] text-cafe-50 lg:text-[11.2vw] min-[1680px]:text-[11.7rem]">
          <span data-line className="block">
            {contactPage.title}
          </span>
        </h1>
        <p data-hero-fade className="mt-6 max-w-[22rem] text-[1.375rem] leading-snug text-pergamino-200 lg:ml-auto lg:mt-10 lg:max-w-[30rem] lg:text-[2rem]">
          {contactPage.subtitle}
        </p>
      </Container>

      <Masked className="my-16 h-[26vw] max-h-[380px] min-h-[150px] lg:my-28">
        <div
          data-mask-img
          aria-hidden="true"
          className="h-full w-full bg-[length:100%_auto] bg-top bg-no-repeat max-lg:bg-[length:820px_auto]"
          style={{ backgroundImage: bg(img.burlap), backgroundSize: 'cover' }}
        />
      </Masked>

      <Container as="ul" className="grid gap-x-20 gap-y-20 lg:grid-cols-2">
        {contactPage.cards.map((card, i) => (
          <li key={card.key} className={i ? 'lg:mt-[12vw]' : ''}>
            <h2 className="d2-type cc-line-mask overflow-clip text-[9vw] text-pergamino-200 sm:text-[3.5rem] lg:text-[min(4.1vw,4.75rem)]">
              <span data-line className={`block ${i ? '' : 'd2-thin'}`}>
                {card.title}
              </span>
            </h2>
            <ul className="mt-10">
              <Line>{card.location}</Line>
              <Line>
                <a href={card.phoneHref} className="py-3">
                  <span className="d2-ul">{card.phoneDisplay}</span>
                </a>
              </Line>
              <Line>
                <a href={card.emailHref} className="min-w-0 py-3">
                  <span className="d2-ul">
                    {card.email.split('@')[0]}@<wbr />
                    {card.email.split('@')[1]}
                  </span>
                </a>
              </Line>
              <Line>
                <a href={card.download.href} {...external} className="flex items-center gap-3 py-3">
                  <FileDown aria-hidden="true" size={22} className="shrink-0 text-pergamino-200" />
                  <span className="d2-ul">{card.download.label}</span>
                </a>
              </Line>
            </ul>
            <WhatsAppLink href={card.cta.href} className="mt-8 w-full sm:w-auto">
              {card.cta.label}
            </WhatsAppLink>
          </li>
        ))}
      </Container>
    </div>
  )
}
