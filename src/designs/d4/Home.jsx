import { ArrowDown, Play } from 'lucide-react'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import Pricing from './parts/Pricing.jsx'
import { Button, Container, Foliage, Layer, Stamp, WhatsAppButton, rows } from './parts/ui.jsx'

// La composición de cada escena es su estado final. motion.js la recorre con el
// scroll (data-pin) y mueve sus capas con el cursor (data-depth).

export function HangingLeaves({ depth = 0.5, className = 'h-[max(120px,12.5vw)]' }) {
  return (
    <Layer depth={depth} className="pointer-events-none absolute -inset-x-[4%] -top-4 mix-blend-multiply">
      <div
        aria-hidden="true"
        data-leaves
        className={`origin-top bg-top bg-repeat-x ${className}`}
        style={{ backgroundImage: bg(img.foliage), backgroundSize: 'max(100%, 980px) auto' }}
      />
    </Layer>
  )
}

/* ── Escena 1 ────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="inicio" data-pin="hero" className="d4-scene z-[1]" style={{ '--len': 'calc(var(--stage-h) * 2.9)' }}>
      <div className="d4-stage bg-fique-400">
        <Layer depth={-0.25} className="absolute -inset-[5%]">
          <div data-hero-back className="d4-burlap h-full w-full" />
        </Layer>
        <HangingLeaves />
        <Container className="relative flex h-full flex-col pb-14 pt-[136px] sm:pt-[170px] lg:pb-6 lg:pt-[min(9.6vw,13svh)] xl:pb-8">
          <Layer depth={0.22}>
            <div data-hero-title>
              <p data-hero-in className="d4-type w-max max-w-full bg-cereza-700 px-3 py-2 text-[6.2vw] text-pergamino-100 sm:text-[2rem] lg:text-[min(2.1vw,3.6svh,2.25rem)]">
                {hero.eyebrow}
              </p>
              <Stamp as="h1" lines={rows(hero.title, 2)} className="mt-2 text-[18.5vw] text-cafe-950 sm:text-[17vw] lg:text-[min(8.8vw,14svh,11rem)]" />
            </div>
          </Layer>
          <div className="mt-7 grid flex-1 items-end gap-x-10 gap-y-10 lg:mt-0 lg:grid-cols-12">
            <Layer depth={0.45} className="relative z-10 lg:col-span-6">
              <div data-hero-copy>
                <div data-hero-in className="d4-label d4-copy">
                  <p className="font-medium">{hero.body}</p>
                </div>
                <div data-hero-in className="mt-6 flex flex-wrap gap-4">
                  <Button page="inicio" section={hero.ctaPrimary.section} wrapClassName="flex-1 sm:flex-none">
                    {hero.ctaPrimary.label}
                    <ArrowDown aria-hidden="true" size={20} strokeWidth={3} />
                  </Button>
                  <WhatsAppButton href={hero.ctaSecondary.href} wrapClassName="flex-1 sm:flex-none">
                    {hero.ctaSecondary.label}
                  </WhatsAppButton>
                </div>
              </div>
            </Layer>
            <Layer depth={0.95} className="lg:absolute lg:bottom-[2svh] lg:right-6 lg:w-[min(43vw,63svh)]">
              <div data-hero-art>
                <Img data-hero-in asset={img.heroDevices} eager className="h-auto w-full" />
              </div>
            </Layer>
          </div>
        </Container>
        <span className="d4-shade" />
      </div>
    </section>
  )
}

/* ── Escena 2 · Recorrido horizontal ─────────────────────────────────────── */
function Journey() {
  return (
    <section id="caracteristicas" data-pin="journey" className="d4-scene d4-over d4-journey z-[2]">
      <div className="d4-stage bg-hoja-900 pb-14 text-pergamino-100 lg:pb-0">
        <Foliage data-canopy className="absolute left-0 top-0 h-[84px] w-[200vw] lg:h-[17svh] lg:w-[240vw]" />
        <Container className="pt-[124px] lg:hidden">
          <Stamp lines={[features.titleTop, features.titleBottom]} className="text-[12.8vw] [&>span:last-child]:text-pergamino-300" />
        </Container>
        <ul data-track className="d4-track relative mt-8 gap-4 px-5 lg:mt-0 lg:gap-0 lg:px-0">
          <li aria-hidden="true" className="hidden h-full w-max flex-col justify-center pl-16 pr-[16vw] pt-[12svh] lg:flex">
            <p className="d4-type text-[min(9vw,10rem)]">
              {features.titleTop}
              <span className="block text-pergamino-300">{features.titleBottom}</span>
            </p>
          </li>
          {features.items.map((item, i) => (
            <li
              key={item.key}
              data-stop
              className="relative w-[84vw] max-w-[420px] bg-hoja-800 p-6 lg:flex lg:h-full lg:w-max lg:min-w-[60vw] lg:max-w-none lg:flex-col lg:justify-center lg:bg-transparent lg:p-0 lg:pr-[17vw] lg:pt-[15svh]"
            >
              <h3 data-plane="-1" className={`d4-type text-[10.2vw] text-pergamino-300 sm:text-[3.4rem] lg:text-[min(12.5vw,30svh,14rem)] ${i % 2 ? 'lg:ml-[6vw]' : ''}`}>
                {item.title}
              </h3>
              <div className="lg:-mt-[5svh] lg:flex lg:items-end lg:gap-8">
                <div data-plane="1.6" className="relative z-10 my-4 lg:my-0 lg:shrink-0">
                  <Layer depth={0.8}>
                    <Img asset={img.features[item.key]} className="mx-auto h-auto w-[72%] lg:w-[min(27vw,42svh)]" />
                  </Layer>
                </div>
                <div data-plane="0.5" className="lg:pb-2">
                  <p className="max-w-[24rem] text-[1.0625rem] font-medium leading-[1.6] lg:text-[clamp(1.0625rem,1.35vw,1.375rem)]">{item.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <span className="d4-shade" />
      </div>
    </section>
  )
}

/* ── Escena 4 · Futuro ───────────────────────────────────────────────────── */
function Future() {
  return (
    <section id="futuro" data-pin="future" className="d4-scene z-[4]" style={{ '--len': 'calc(var(--stage-h) * 3.1)' }}>
      <div className="d4-stage bg-cereza-800 text-pergamino-100">
        <Layer depth={-0.35} className="lg:absolute lg:inset-0">
          <Container className="pt-20 lg:pt-[7svh]">
            <div data-future-title>
              <Stamp lines={rows(future.title, 2)} className="text-[15vw] lg:text-[min(9vw,15svh,11.5rem)]" />
            </div>
          </Container>
        </Layer>
        <Container className="relative flex flex-col gap-10 pb-20 pt-6 lg:h-full lg:flex-row lg:items-end lg:justify-between lg:pb-0 lg:pt-0">
          <Layer depth={0.9} className="lg:order-2 lg:w-[min(43vw,67svh)]">
            <div data-future-art>
              <Img asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[560px] lg:-mb-[5svh] lg:max-w-none" />
            </div>
          </Layer>
          <Layer depth={0.4} className="relative z-10 lg:mb-[5svh] lg:w-1/2">
            <div data-future-copy>
              <div className="d4-label d4-copy">
                <p className="font-medium">{future.body}</p>
              </div>
              <WhatsAppButton href={future.cta.href} wrapClassName="mt-6 w-[calc(100%-7px)] sm:w-auto">
                {future.cta.label}
              </WhatsAppButton>
            </div>
          </Layer>
        </Container>
        <span className="d4-shade" />
      </div>
    </section>
  )
}

/* ── Escena 5 · El telón se abre y aparece la pantalla ───────────────────── */
function Cinema() {
  return (
    <section id="video" data-pin="cinema" className="d4-scene d4-over z-[5]" style={{ '--len': 'calc(var(--stage-h) * 3)' }}>
      <div className="d4-stage bg-cafe-950 text-pergamino-100">
        <Container className="grid items-center gap-x-14 gap-y-9 py-20 lg:h-full lg:grid-cols-12 lg:py-0">
          <div data-cinema-copy className="lg:col-span-4">
            <h2 className="d4-type text-[13vw] text-pergamino-300 sm:text-[4.5rem] lg:text-[min(5.2vw,10svh,5.75rem)]">{automate.title}</h2>
            <p className="mt-6 leading-[1.65] text-cafe-100 lg:text-[clamp(0.9375rem,1.1vw,1.125rem)]">{automate.body}</p>
          </div>
          <div className="d4-3d lg:col-span-8">
            <figure data-screen>
              <div className="border-[6px] border-cafe-800 lg:border-[10px]">
                <VideoEmbed
                  id={automate.youtubeId}
                  title={automate.videoTitle}
                  className="aspect-video w-full overflow-hidden bg-cafe-900"
                  overlayClassName="bg-cafe-950/25"
                  playButton={
                    <span className="grid h-24 w-24 place-items-center bg-pergamino-300 text-cafe-950 transition-transform duration-300 ease-out group-hover:scale-125 group-active:scale-90 motion-reduce:transition-none lg:h-32 lg:w-32">
                      <Play className="h-10 w-10 translate-x-[2px] fill-current lg:h-14 lg:w-14" />
                    </span>
                  }
                />
              </div>
              <figcaption className="mt-4 text-cafe-200">{automate.videoTitle}</figcaption>
            </figure>
          </div>
        </Container>
        {['left', 'right'].map((side) => (
          <div
            key={side}
            aria-hidden="true"
            data-curtain={side}
            className={`d4-curtain d4-burlap pointer-events-none absolute -top-2 bottom-0 z-40 w-[51%] ${side === 'left' ? 'left-0 origin-top-left' : 'right-0 origin-top-right'}`}
          >
            <span className="d4-folds" />
          </div>
        ))}
        <span className="d4-shade" />
      </div>
    </section>
  )
}

/* ── Escena 6 · Las fotos caen sobre la pared ────────────────────────────── */
function Wall() {
  return (
    <section id="inteligente" data-pin="wall" className="d4-scene d4-over z-[6]" style={{ '--len': 'calc(var(--stage-h) * 4)' }}>
      <div className="d4-stage bg-cafe-700">
        <Container className="grid items-center gap-x-14 gap-y-10 py-20 lg:h-full lg:grid-cols-12 lg:py-0">
          <div data-wall-title className="relative z-10 lg:col-span-5">
            <h2 className="d4-type text-[12vw] text-pergamino-300 sm:text-[4.75rem] lg:text-[min(4.9vw,14svh,5.25rem)]">{smart.title}</h2>
          </div>
          <ul className="d4-3d grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-x-6 lg:gap-y-5">
            {smart.items.map((item, i) => (
              <li key={item.key} data-photo={i} className={i % 2 ? 'lg:translate-y-6' : ''}>
                <Layer depth={0.25 + i * 0.16}>
                  <figure data-hang className="bg-fondo-fique p-3 pb-0 shadow-[0_30px_44px_-24px_rgb(var(--cafe-950)/0.9)]">
                    <Img asset={img.smart[item.key]} className="aspect-[474/273] h-auto w-full object-cover" />
                    <figcaption className="d4-type px-1 py-3.5 text-[1.75rem] text-cafe-950 lg:text-[min(2.3vw,4.4svh)]">{item.title}</figcaption>
                  </figure>
                </Layer>
              </li>
            ))}
          </ul>
        </Container>
        <span className="d4-shade" />
      </div>
    </section>
  )
}

/* ── Escena final ────────────────────────────────────────────────────────── */
function CallUs() {
  return (
    <section id="llamanos" className="d4-scene d4-over z-[7] overflow-clip bg-fondo-fique">
      <Layer depth={-0.5} className="absolute -inset-[3%] mix-blend-multiply">
        <div
          aria-hidden="true"
          className="hidden h-full w-full bg-no-repeat lg:block"
          style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: 'max(100%, 1300px) auto', backgroundPosition: 'right top' }}
        />
      </Layer>
      <Container className="relative pb-20 pt-20 lg:min-h-[var(--stage-h)] lg:pb-16 lg:pt-[9svh]">
        <h2 className="d4-type max-w-[15em] text-[11.5vw] !leading-[0.95] sm:text-[3.75rem] lg:text-[min(4.9vw,9.4svh,5.5rem)]">
          {callUs.parts.map((part, i) =>
            part.highlight ? (
              <span key={i} className="text-hoja-800">
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </h2>
        <p data-fade className="mt-5 text-[1.125rem] font-semibold">
          {callUs.note}
        </p>
        <div className="mt-10 flex flex-col gap-6 lg:mt-[5svh] lg:flex-row lg:items-end lg:gap-12">
          <Layer depth={0.9} className="shrink-0">
            <div data-ring className="origin-bottom">
              <Img asset={img.mascotPhone} className="h-auto w-[170px] lg:w-[min(234px,30svh)]" />
            </div>
          </Layer>
          <div className="min-w-0">
            <p className="d4-type text-[2rem] text-cereza-700">{callUs.phoneLabel}</p>
            <Layer depth={0.35}>
              <a
                data-phone
                href={contact.phoneHref}
                className="d4-type mt-1 block w-max whitespace-nowrap text-[12.4vw] tabular-nums transition-transform duration-500 [transition-timing-function:var(--out)] hover:scale-[1.03] active:scale-[0.98] lg:text-[min(9.6vw,10rem)]"
              >
                {contact.phoneDisplay}
              </a>
            </Layer>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-10 lg:mt-[5svh] lg:flex-row lg:items-center lg:justify-between">
          <WhatsAppButton href={callUs.cta.href} wrapClassName="w-[calc(100%-7px)] sm:w-auto sm:self-start lg:self-auto">
            {callUs.cta.label}
          </WhatsAppButton>
          <Img data-fade asset={img.coffeeStages} className="h-auto w-full max-w-[560px]" />
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <Pricing />
      <Future />
      <Cinema />
      <Wall />
      <CallUs />
    </>
  )
}
