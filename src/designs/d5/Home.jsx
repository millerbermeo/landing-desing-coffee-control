import { MapPin, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import Features from './parts/Features.jsx'
import Pricing from './parts/Pricing.jsx'
import { ColombiaMap, MobileStop, Pin, WhatsAppButton, Wrap, btn } from './parts/ui.jsx'

// Vista Inicio. Cada <section> es una parada de la ruta (data-route-section);
// los ids son los que usan los enlaces y el riel de la derecha.

function Hero() {
  return (
    <section id="inicio" data-route-section className="relative overflow-hidden">
      <div aria-hidden="true" className="d5-garland" style={{ backgroundImage: bg(img.foliage) }} />
      <Wrap className="pb-6 pt-6 lg:pb-28 lg:pt-3">
        {/* Aquí nace la ruta: justo bajo la guirnalda */}
        <span aria-hidden="true" data-route-start className="d5-anchor -top-7" />
        <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <p className="d5-display text-[1.375rem] !font-semibold text-cereza-600 lg:text-[1.625rem]">{hero.eyebrow}</p>
            <h1 className="d5-display relative mt-3 text-[clamp(3.25rem,15.5vw,5rem)] lg:mt-4 lg:text-[clamp(4.25rem,7.3vw,6.6rem)] min-[1700px]:text-[7.5rem]">
              <Pin cap />
              {hero.title}
            </h1>
            <p className="mt-6 max-w-[35rem] text-[1.0625rem] leading-[1.6] text-cafe-800 lg:mt-7 lg:text-lg lg:leading-[1.65]">
              {hero.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PageLink page="inicio" section={hero.ctaPrimary.section} className={btn('primary', 'px-8')}>
                {hero.ctaPrimary.label}
              </PageLink>
              <WhatsAppButton href={hero.ctaSecondary.href}>{hero.ctaSecondary.label}</WhatsAppButton>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Img
              asset={img.heroDevices}
              eager
              className="mx-auto h-auto w-[112%] max-w-none -translate-x-[5%] sm:w-full sm:translate-x-0 lg:w-[126%] lg:translate-x-0"
            />
          </div>
        </div>
      </Wrap>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" data-route-section className="relative overflow-hidden py-20 lg:py-28">
      <Wrap>
        <Pin className="top-3" />
        <div className="grid items-center gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5">
            <MobileStop />
            <h2 className="d5-display text-[clamp(2.5rem,11vw,3.75rem)] lg:text-[clamp(3.25rem,5.2vw,5rem)]">
              {future.title}
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.6] text-cafe-800 lg:text-lg lg:leading-[1.65]">
              {future.body}
            </p>
            <WhatsAppButton href={future.cta.href} className="mt-8">
              {future.cta.label}
            </WhatsAppButton>
          </div>
          <div className="relative lg:order-1 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[84%] -translate-x-1/2 -translate-y-[46%] rounded-full bg-pergamino-200"
            />
            <Img asset={img.mascotDashboard} className="relative mx-auto h-auto w-full max-w-[720px]" />
          </div>
        </div>
      </Wrap>
    </section>
  )
}

function Video() {
  return (
    <section
      id="video"
      data-route-section
      data-route-tone="dark"
      className="d5-dark relative bg-cafe-950 py-20 text-white lg:py-28"
    >
      <Wrap>
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5 xl:col-span-4">
            <MobileStop />
            <h2 className="d5-display relative text-[clamp(2.5rem,11vw,3.75rem)] lg:text-[clamp(3rem,4.6vw,4.5rem)]">
              <Pin cap />
              {automate.title}
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.6] text-cafe-100 lg:text-lg lg:leading-[1.65]">
              {automate.body}
            </p>
          </div>
          <div className="lg:col-span-7 xl:col-span-8">
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden rounded-[24px] bg-black ring-1 ring-white/20 lg:rounded-[32px]"
              overlayClassName="bg-cafe-950/25"
              playButton={
                <span className="grid h-20 w-20 place-items-center rounded-full bg-cereza-600 text-white shadow-[0_0_0_10px_rgba(255,255,255,0.22)] transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:h-24 lg:w-24">
                  <Play size={34} className="translate-x-0.5 fill-current" />
                </span>
              }
            />
          </div>
        </div>
      </Wrap>
    </section>
  )
}

const SMART_SPAN = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

function Smart() {
  return (
    <section id="inteligente" data-route-section className="relative py-20 lg:py-28">
      <Wrap>
        <MobileStop />
        <h2 className="d5-display relative text-[clamp(2.5rem,11vw,3.75rem)] lg:text-[clamp(3.25rem,5.2vw,5rem)]">
          <Pin cap />
          {smart.title}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {smart.items.map((item, i) => (
            <li key={item.key} className={SMART_SPAN[i % SMART_SPAN.length]}>
              <figure className="relative overflow-hidden rounded-[24px] bg-cafe-100 lg:rounded-[32px]">
                <Img
                  asset={img.smart[item.key]}
                  className="aspect-[474/273] h-auto w-full object-cover lg:aspect-auto lg:h-[clamp(300px,28vw,400px)]"
                />
                <figcaption className="d5-display absolute bottom-4 left-4 rounded-full bg-white px-5 py-2.5 text-[1.375rem] !leading-none text-cafe-950 lg:bottom-5 lg:left-5 lg:text-[1.625rem]">
                  {item.title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}

function CallUs() {
  return (
    <section
      id="llamanos"
      data-route-section
      data-route-tone="dark"
      className="d5-dark d5-dark--cereza relative overflow-hidden bg-cereza-700 py-20 text-white lg:py-28"
    >
      <Wrap>
        <div className="grid items-center gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MobileStop />
            <h2 className="d5-display relative text-[clamp(2rem,8.4vw,2.75rem)] !leading-[1.04] lg:text-[clamp(2.5rem,3.7vw,3.5rem)]">
              <Pin cap />
              {callUs.parts.map((part, i) =>
                part.highlight ? (
                  <span key={i} className="text-pergamino-200">
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
            </h2>
            <p className="mt-6 text-[1.125rem] font-medium text-white lg:text-xl">{callUs.note}</p>
          </div>

          {/* Postal: las imágenes de fondo blanco van juntas en un panel blanco */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[10/11] w-full max-w-[430px] overflow-hidden rounded-[28px] bg-white text-cafe-950 shadow-[0_40px_70px_-40px_rgba(0,0,0,0.75)] lg:ml-auto lg:mr-0 lg:rotate-2">
              <ColombiaMap className="absolute right-[4%] top-[3%] w-[50%]" />
              <Img asset={img.mascotPhone} className="absolute bottom-[21%] left-[5%] h-auto w-[52%]" />
              <p className="d5-label absolute bottom-[23%] right-[6%] max-w-[36%] text-right text-[0.9375rem] leading-tight">
                <MapPin size={20} aria-hidden="true" className="mb-1.5 ml-auto text-cereza-600" />
                {contact.location}
              </p>
              <Img asset={img.coffeeStages} className="absolute inset-x-[5%] bottom-[3%] h-auto w-[90%]" />
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <p className="d5-display text-[1.375rem] !font-semibold text-pergamino-200 lg:text-[1.75rem]">{callUs.phoneLabel}</p>
          <a
            href={contact.phoneHref}
            className="d5-num mt-2 inline-block whitespace-nowrap rounded-xl text-[clamp(2.75rem,15.2vw,5.75rem)] text-white hover:text-pergamino-200 lg:text-[clamp(6rem,14.4vw,13.25rem)]"
          >
            {contact.phoneDisplay}
          </a>
          <div className="mt-8 lg:mt-10">
            <WhatsAppButton href={callUs.cta.href} className="min-h-[60px] px-8 text-[1.125rem]">
              {callUs.cta.label}
            </WhatsAppButton>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </>
  )
}
