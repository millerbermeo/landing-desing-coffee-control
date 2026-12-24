import { Fragment } from 'react'
import { automate, callUs, contact, features, future, hero, pricing, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import { CoffeeBeanIcon, WhatsAppIcon } from '../../shared/icons.jsx'
import { Play } from 'lucide-react'
import Pricing from './parts/Pricing.jsx'
import { BODY, Btn, Burlap, Caps, FitLine, Garland, H2, Ribbon, Stamp, WRAP, splitBalanced } from './parts/ui.jsx'

const wa = <WhatsAppIcon size={26} aria-hidden="true" />

// ── Héroe: el titular estampado sobre el costal ─────────────────────────────
function Hero() {
  const lines = splitBalanced(hero.title)
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <Burlap />
      <Garland />
      <div className={`${WRAP} pb-16 pt-[clamp(6.25rem,10.2vw,10.75rem)] lg:pb-24`}>
        <p className="d4-stencil d4-ink-sm text-[clamp(1.375rem,2.2vw,2rem)] tracking-[0.07em] text-cereza-700">{hero.eyebrow}</p>
        <h1 className="d4-stencil d4-display d4-ink d4-press mt-2 text-[13.2vw] leading-[0.84]">
          {lines.map((line, i) => (
            <Fragment key={line}>
              {/* espacio real entre renglones: así el titular se lee "…sirve Coffee…" para buscadores y lectores */}
              {i > 0 ? ' ' : null}
              <FitLine fitKey={line}>
                <Caps>{line}</Caps>
              </FitLine>
            </Fragment>
          ))}
        </h1>

        <div className="mt-7 grid gap-x-12 gap-y-14 lg:mt-9 lg:grid-cols-12">
          <div className="flex flex-col gap-y-8 lg:col-span-5">
            <div className="flex flex-wrap gap-x-6 gap-y-5 pr-2">
              <Btn page="inicio" section={hero.ctaPrimary.section} size="lg">
                {hero.ctaPrimary.label}
              </Btn>
              <Btn href={hero.ctaSecondary.href} tone="green" size="lg" icon={wa}>
                {hero.ctaSecondary.label}
              </Btn>
            </div>
            {/* El texto corrido va sobre una etiqueta de papel: el fique queda para el esténcil */}
            <p className="mr-[6px] border-[3px] border-cafe-950 bg-[#FFF9EA] px-5 py-5 text-[1.0625rem] leading-[1.6] shadow-[6px_6px_0_#241815] sm:px-7 sm:py-6 sm:text-[1.125rem]">
              {hero.body}
            </p>
            <div className="mt-auto hidden items-center gap-10 pb-6 pl-3 pt-4 lg:flex">
              <Stamp top="100%" bottom="Digital" rotate={-7} className="text-[1.25rem] text-cereza-600" />
              <Stamp top="Tiempo real" rotate={4} className="text-[0.95rem] text-cafe-950" />
            </div>
          </div>

          <div className="relative mr-4 lg:col-span-7 lg:mr-5 lg:self-start">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 border-[3px] border-cafe-950 bg-pergamino-300 lg:translate-x-5 lg:translate-y-5" />
            <div className="relative border-[3px] border-cafe-950 bg-[#FFF9EA] p-3 sm:p-5 lg:p-6">
              <Img asset={img.heroDevices} eager className="h-auto w-full" />
            </div>
            <div className="absolute -right-3 -top-8 z-10 lg:hidden">
              <Stamp top="100%" bottom="Digital" rotate={7} className="bg-[#FFF9EA] text-[1rem] text-cereza-600" ink={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Características: tablero duro de 6 celdas ───────────────────────────────
function Features() {
  return (
    <section id="caracteristicas" className="py-16 lg:py-28">
      <div className={WRAP}>
        <h2 className="d4-stencil d4-display">
          <span className="block text-[clamp(1.625rem,3.2vw,2.75rem)] text-cafe-700">{features.titleTop}</span>
          <span className="mt-1 block text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.86]">{features.titleBottom}</span>
        </h2>

        <ul className="mr-[6px] mt-10 grid border-l-[3px] border-t-[3px] border-cafe-950 shadow-[6px_6px_0_#241815] sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.items.map((item) => (
            <li key={item.key} className="d4-feat flex flex-col border-b-[3px] border-r-[3px] border-cafe-950 bg-[#FFF9EA]">
              <div className="d4-feat__photo d4-burlap relative aspect-[16/11] border-b-[3px] border-cafe-950">
                <Img asset={img.features[item.key]} className="absolute inset-0 h-full w-full object-contain px-6 pb-3 pt-5" />
              </div>
              <div className="flex-1 px-5 pb-8 pt-6 sm:px-7">
                <h3 className="d4-feat__title d4-stencil d4-display">{item.title}</h3>
                <p className={`mt-3 ${BODY}`}>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ── Futuro: la mascota enorme sobre el bloque amarillo ──────────────────────
function Future() {
  return (
    <section id="futuro" className="relative overflow-hidden border-b-[3px] border-cafe-950 bg-pergamino-300">
      <div className={`${WRAP} grid items-center gap-x-12 gap-y-6 pb-16 pt-10 lg:grid-cols-12 lg:pb-0 lg:pt-0`}>
        <div className="relative lg:col-span-7 lg:self-end lg:pt-14">
          <p aria-hidden="true" className="d4-stencil d4-display absolute inset-x-0 top-[6%] text-[40vw] leading-[0.8] text-pergamino-400 lg:top-[12%]">
            <FitLine>300%</FitLine>
          </p>
          <Img asset={img.mascotDashboard} className="relative mx-auto h-auto w-full max-w-[760px]" />
        </div>
        <div className="lg:col-span-5 lg:py-24">
          <h2 className={H2}>{future.title}</h2>
          <p className={`mt-6 max-w-[34rem] ${BODY}`}>{future.body}</p>
          <div className="mt-8">
            <Btn href={future.cta.href} tone="green" size="lg" icon={wa}>
              {future.cta.label}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Video: rotulado como la etiqueta de un guacal ───────────────────────────
function Video() {
  return (
    <section id="video" className="py-16 lg:py-28">
      <div className={`${WRAP} grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-center`}>
        <div className="lg:col-span-5">
          <h2 className={H2}>{automate.title}</h2>
          <p className={`mt-6 max-w-[34rem] ${BODY}`}>{automate.body}</p>
        </div>

        <figure className="mr-[6px] border-[3px] border-cafe-950 bg-[#FFF9EA] shadow-[6px_6px_0_#241815] lg:col-span-7">
          <figcaption className="d4-stencil border-b-[3px] border-cafe-950 bg-pergamino-300 px-4 py-3 text-[1.375rem] leading-[1.02] sm:px-5 sm:text-[1.625rem]">
            {automate.videoTitle}
          </figcaption>
          <div className="p-3 sm:p-4">
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden border-[3px] border-cafe-950 bg-cafe-950"
              overlayClassName="bg-cafe-950/25"
              playButton={
                <span className="d4-btn h-[72px] w-[72px] sm:h-[92px] sm:w-[92px]">
                  <span className="d4-btn__face h-full bg-pergamino-300 text-cafe-950">
                    <Play size={36} className="translate-x-0.5 fill-current" />
                  </span>
                </span>
              }
            />
          </div>
          <div aria-hidden="true" className="d4-stripes mx-3 mb-3 sm:mx-4 sm:mb-4" />
        </figure>
      </div>
    </section>
  )
}

// ── Inteligente: 4 fotos enmarcadas con rótulo en esténcil ──────────────────
const CAPTION_TONES = [
  'bg-pergamino-300 text-cafe-950',
  'bg-cereza-600 text-[#FFF9EA]',
  'bg-hoja-800 text-[#FFF9EA]',
  'bg-cafe-950 text-pergamino-200',
]
const CAPTION_CREASE = ['#f5d766', '#a3161a', '#186a3b', '#241815']

function Smart() {
  return (
    <section id="inteligente" className="relative isolate border-y-[3px] border-cafe-950 py-16 lg:py-28">
      <Burlap />
      <div className={WRAP}>
        <h2 className="d4-stencil d4-display d4-ink text-[clamp(2.25rem,10.4vw,8rem)] leading-[0.86]">{smart.title}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-9 pr-[6px] sm:grid-cols-2 lg:mt-14 lg:gap-y-12">
          {smart.items.map((item, i) => (
            <li key={item.key}>
              <figure className="border-[3px] border-cafe-950 bg-[#FFF9EA] shadow-[6px_6px_0_#241815]">
                <Img asset={img.smart[item.key]} className="aspect-[474/273] w-full object-cover" />
                <figcaption
                  className={`flex items-center justify-between gap-4 border-t-[3px] border-cafe-950 px-4 py-3 sm:px-6 sm:py-4 ${CAPTION_TONES[i % 4]}`}
                  style={{ '--bean-crease': CAPTION_CREASE[i % 4] }}
                >
                  <span className="d4-stencil d4-display text-[clamp(2rem,3.6vw,3.25rem)]">{item.title}</span>
                  <CoffeeBeanIcon size={30} className="shrink-0" />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ── Llámanos: el teléfono, enorme, como el número de lote de un costal ──────
function CallUs() {
  const [lead, ...rest] = callUs.parts
  return (
    <section id="llamanos" className="d4-on-dark bg-hoja-800 text-[#FFF9EA]">
      <div className={`${WRAP} py-16 lg:py-28`}>
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2>
              <span className="d4-stencil d4-display block text-[clamp(4.5rem,13vw,11rem)] leading-[0.8] text-pergamino-300">{lead.text}</span>
              <span className="mt-5 block max-w-[40rem] text-[clamp(1.375rem,2.3vw,2rem)] font-semibold leading-[1.3]">
                {rest.map((part) =>
                  part.highlight ? (
                    <mark key={part.text} className="bg-pergamino-300 px-[0.25em] text-cafe-950 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                      {part.text}
                    </mark>
                  ) : (
                    part.text
                  ),
                )}
              </span>
            </h2>
          </div>

          <div className="relative mr-[6px] lg:col-span-5">
            <div className="relative aspect-[5/4] overflow-hidden border-[3px] border-cafe-950 bg-white shadow-[6px_6px_0_#241815]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-no-repeat"
                style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: '350% auto', backgroundPosition: '100% 0' }}
              />
              <Img asset={img.mascotPhone} className="absolute bottom-0 left-[5%] h-[74%] w-auto" />
            </div>
          </div>
        </div>

        <div className="mt-14 border-t-[3px] border-[#FFF9EA]/40 pt-8 lg:mt-20 lg:pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <p className="d4-stencil text-[clamp(1.5rem,2.6vw,2.25rem)] tracking-[0.06em] text-pergamino-300">{callUs.phoneLabel}</p>
            <p className="text-[1.0625rem] font-semibold sm:text-[1.1875rem]">{callUs.note}</p>
          </div>
          <a
            href={contact.phoneHref}
            className="d4-stencil d4-display mt-3 block text-[11.5vw] leading-[0.82] tracking-normal text-[#FFF9EA] hover:text-pergamino-300"
          >
            <FitLine>{contact.phoneDisplay}</FitLine>
          </a>
        </div>

        <div className="mt-10 grid items-center gap-x-14 gap-y-10 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Btn href={callUs.cta.href} tone="green" size="lg" icon={wa} className="w-full sm:w-auto">
              {callUs.cta.label}
            </Btn>
          </div>
          <div className="mr-[6px] border-[3px] border-cafe-950 bg-[#FFF9EA] px-4 py-4 shadow-[6px_6px_0_#241815] sm:px-8 sm:py-6 lg:col-span-7">
            <Img asset={img.coffeeStages} className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const planFacts = [
    ...pricing.plans.map((plan) => plan.name),
    pricing.license,
    `${pricing.totalFeatures} características`,
  ]
  return (
    <>
      <Hero />
      <Ribbon items={features.items.map((item) => item.title)} />
      <Features />
      <Ribbon items={planFacts} reverse duration={34} className="bg-cereza-600 text-[#FFF9EA]" crease="#a3161a" bean="text-pergamino-300" />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </>
  )
}
