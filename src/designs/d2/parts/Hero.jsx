import { ArrowDown } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { hero } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { CoffeeBeanIcon } from '../../../shared/icons.jsx'
import { Reveal } from '../../../shared/motion.jsx'
import { BTN, BTN_GOLD, Container, Glow, WhatsAppButton, cx } from './ui.jsx'

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="d2-hero-title" className="relative">
      {/* Luz cálida de fondo: oro detrás de los equipos, café profundo a la izquierda */}
      <Glow
        pulse
        className="right-[-22%] top-[6%] h-[560px] w-[560px] sm:h-[760px] sm:w-[760px] lg:right-[-8%] lg:top-[-4%] lg:h-[980px] lg:w-[980px]"
        strength={0.24}
      />
      <Glow className="left-[-30%] top-[38%] h-[620px] w-[620px] lg:left-[-14%] lg:h-[820px] lg:w-[820px]" color="154,111,72" strength={0.26} />

      <Container className="relative grid items-center gap-x-6 gap-y-10 pb-12 pt-14 sm:pb-16 sm:pt-16 lg:grid-cols-12 lg:pb-16 lg:pt-20">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-pergamino-200/25 bg-pergamino-200/[0.07] py-1.5 pl-2 pr-4 text-[14px] font-semibold text-pergamino-100">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-pergamino-200 text-cafe-800 [--bean-crease:#FAE999]">
              <CoffeeBeanIcon size={16} />
            </span>
            {hero.eyebrow}
          </p>

          <h1
            id="d2-hero-title"
            className="d2-display d2-gold-text mt-6 text-[clamp(2.05rem,3.4vw,3.05rem)] font-semibold leading-[1.07]"
          >
            {hero.title}
          </h1>

          <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.7] text-cafe-100/90 sm:text-[17px]">{hero.body}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <PageLink page="inicio" section={hero.ctaPrimary.section} className={cx(BTN, BTN_GOLD, 'pr-5')}>
              {hero.ctaPrimary.label}
              <ArrowDown size={18} aria-hidden="true" />
            </PageLink>
            <WhatsAppButton href={hero.ctaSecondary.href} variant="glass">
              {hero.ctaSecondary.label}
            </WhatsAppButton>
          </div>
        </div>

        {/* Los equipos flotan sobre el resplandor y un suelo en perspectiva */}
        <div className="relative lg:col-span-7">
          <Reveal
            y={36}
            scale={0.97}
            duration={1100}
            className="relative -mx-[7%] w-[114%] sm:mx-auto sm:w-full sm:max-w-[640px] lg:mx-0 lg:w-[calc(100%+3.5rem)] lg:max-w-none xl:w-[calc(100%+5.5rem)]"
          >
            <div aria-hidden="true" className="d2-floor">
              <i />
            </div>
            <Glow className="inset-[7%]" strength={0.2} />
            <Glow className="inset-x-[8%] bottom-[-4%] h-[38%]" strength={0.34} />
            <Img asset={img.heroDevices} eager className="d2-float relative h-auto w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)]" />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
