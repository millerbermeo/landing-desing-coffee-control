import { ArrowDown, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import Pricing from './parts/Pricing.jsx'
import { Container, RouteLine, SectionTitle, WhatsAppLink } from './parts/ui.jsx'

/* ── Héroe ───────────────────────────────────────────────────────────────────
   Bajo la guirnalda: un titular de lado a lado, como el de una portada. La
   ilustración ocupa siete columnas, sale hasta el borde de la pantalla y cuelga
   sobre la regla de la sección siguiente. */
function Hero() {
  return (
    <section id="inicio" className="relative overflow-x-clip">
      <Container className="pt-8 md:pt-10 lg:pt-14">
        <p className="d1-italic d1-rise text-[1.375rem] text-cafe-600 md:text-[1.625rem] lg:text-[1.875rem]">{hero.eyebrow}</p>
        <h1
          className="d1-display-xl d1-rise mt-2 text-balance text-[11.6vw] text-cafe-950 sm:text-[7.5vw] lg:mt-3 xl:text-[min(7.5vw,6.8rem)]"
          style={{ '--d1-i': 1 }}
        >
          {hero.title}
        </h1>

        <div className="mt-7 grid gap-x-8 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="d1-rise max-w-[36rem] text-[1.0625rem] leading-[1.68] text-cafe-800 lg:text-[1.125rem]"
              style={{ '--d1-i': 2 }}
            >
              {hero.body}
            </p>
            <div className="d1-rise mt-8 flex flex-wrap gap-3" style={{ '--d1-i': 3 }}>
              <PageLink page="inicio" section={hero.ctaPrimary.section} className="d1-btn d1-btn-ink flex-1 sm:flex-none">
                {hero.ctaPrimary.label}
                <ArrowDown aria-hidden="true" size={18} strokeWidth={2.5} />
              </PageLink>
              <WhatsAppLink href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
                {hero.ctaSecondary.label}
              </WhatsAppLink>
            </div>
            <RouteLine className="mt-16 hidden w-[25rem] max-w-full xl:block" />
          </div>

          <div className="relative z-10 mb-8 mt-10 md:mb-12 lg:col-span-7 lg:-mb-24 lg:mt-0">
            <Img
              asset={img.heroDevices}
              eager
              className="d1-arrive h-auto w-[116%] max-w-none sm:w-[108%] lg:-mt-2 lg:w-[calc(100%+3.5rem)]"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ── Características: índice editorial, no tarjetas ──────────────────────── */
function Features() {
  return (
    <section id="caracteristicas" className="relative">
      <Container>
        <div className="border-t border-cafe-200 pt-14 lg:pt-36">
          <SectionTitle top={features.titleTop} bottom={features.titleBottom} />
        </div>

        <ul className="mt-10 grid border-t border-cafe-200 md:grid-cols-2 lg:mt-16">
          {features.items.map((item) => (
            <li
              key={item.key}
              className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-4 border-b border-cafe-200 py-8 md:odd:border-r md:odd:pr-8 md:even:pl-8 lg:gap-x-7 lg:py-10 xl:gap-x-9 xl:odd:pr-12 xl:even:pl-12"
            >
              <Img
                asset={img.features[item.key]}
                className="h-auto w-[30vw] max-w-[124px] transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transform-none md:w-[104px] lg:row-span-2 lg:w-[148px] lg:max-w-none xl:w-[176px]"
              />
              <h3 className="d1-display text-[clamp(1.5rem,7vw,1.875rem)] text-cafe-950 md:text-[1.625rem] lg:self-end lg:text-[2.125rem]">{item.title}</h3>
              <p className="col-span-2 text-[1.0625rem] leading-[1.62] text-cafe-800 lg:col-span-1 lg:col-start-2 lg:self-start">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ── Futuro: la única banda de color (pergamino) ─────────────────────────── */
const leadEnd = future.body.indexOf('. ') + 1
const futureLead = leadEnd > 0 ? future.body.slice(0, leadEnd) : future.body
const futureRest = leadEnd > 0 ? future.body.slice(leadEnd + 1) : ''

function Future() {
  return (
    <section id="futuro" className="mt-24 bg-pergamino-200 lg:mt-36">
      <Container className="pt-14 lg:pt-24">
        <h2 className="d1-display-xl text-balance text-[11vw] text-cafe-950 sm:text-[6.7vw] xl:text-[min(6.7vw,6.05rem)]">
          {future.title}
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-8 lg:mt-12 lg:grid-cols-12">
          {/* La ilustración cuelga fuera de la banda, igual que la del héroe */}
          <div className="relative z-10 lg:col-span-7 lg:-mb-24">
            <Img asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[520px] lg:mx-0 lg:max-w-[720px]" />
          </div>
          <div className="pb-16 lg:col-span-5 lg:self-center lg:pb-32">
            <p className="d1-lead text-[1.375rem] text-cafe-950 lg:text-[1.625rem]">{futureLead}</p>
            {futureRest ? (
              <p className="mt-5 text-[1.0625rem] leading-[1.68] text-cafe-900 lg:text-[1.125rem]">{futureRest}</p>
            ) : null}
            <WhatsAppLink href={future.cta.href} className="mt-8 w-full sm:w-auto">
              {future.cta.label}
            </WhatsAppLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ── Video ───────────────────────────────────────────────────────────────── */
function Video() {
  return (
    <section id="video" className="py-24 lg:pb-36 lg:pt-56">
      <Container className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="d1-display text-balance text-[clamp(2.25rem,3.9vw,3.5rem)] text-cafe-950">{automate.title}</h2>
          <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.68] text-cafe-800 lg:text-[1.125rem]">{automate.body}</p>
        </div>
        <figure className="lg:col-span-8">
          <div className="rounded-[10px] border border-cafe-200 bg-white p-2 sm:p-3">
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden rounded-[4px] bg-cafe-950"
              overlayClassName="bg-cafe-950/25"
              playButton={
                <span className="grid h-16 w-16 place-items-center rounded-full bg-pergamino-200 text-cafe-950 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none lg:h-24 lg:w-24">
                  <Play className="h-6 w-6 translate-x-[2px] fill-current lg:h-8 lg:w-8" />
                </span>
              }
            />
          </div>
          <figcaption className="d1-italic mt-4 text-[1.0625rem] text-cafe-700 lg:text-[1.1875rem]">{automate.videoTitle}</figcaption>
        </figure>
      </Container>
    </section>
  )
}

/* ── Tu comercializadora inteligente: tira de fotos con pie ──────────────── */
// Punto focal de cada foto al recortarla en vertical (dónde está la persona).
const SMART_FOCUS = { inventarios: '22%', analitica: '88%', organizacion: '90%', trazabilidad: '74%' }

function Smart() {
  return (
    <section id="inteligente" className="overflow-x-clip pb-24 lg:pb-36">
      <Container>
        <div className="border-t border-cafe-200 pt-14 lg:pt-20">
          <h2 className="d1-display text-balance text-[clamp(2.125rem,5.6vw,4.75rem)] text-cafe-950 lg:max-w-[14ch]">{smart.title}</h2>
        </div>
        {/* Nace en el margen de la página y sale por el borde derecho de la pantalla */}
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:mr-[calc((min(100vw,1360px)-100vw)/2-2.5rem)] lg:mt-14 lg:grid-cols-4 lg:gap-x-4">
          {smart.items.map((item, i) => (
            <li key={item.key} className={i % 2 ? 'mt-10 lg:mt-20' : ''}>
              <figure className="group">
                <div className="aspect-square overflow-hidden bg-cafe-100">
                  <Img
                    asset={img.smart[item.key]}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                    style={{ objectPosition: `${SMART_FOCUS[item.key] ?? '50%'} 50%` }}
                  />
                </div>
                <figcaption className="d1-display mt-4 border-t border-cafe-900 pt-3 text-[1.25rem] text-cafe-950 sm:text-[1.5rem] lg:mr-6 lg:text-[1.75rem]">
                  {item.title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ── Llámanos ────────────────────────────────────────────────────────────── */
function CallUs() {
  return (
    <section id="llamanos" className="relative overflow-hidden">
      {/* Escritorio: el fondo original (mapa de Colombia arriba a la derecha) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-cover bg-no-repeat mix-blend-multiply lg:block"
        style={{ backgroundImage: bg(img.colombiaMap), backgroundPosition: 'right top' }}
      />
      <Container className="relative pb-20 pt-6 lg:pb-28 lg:pt-28">
        {/* Teléfono: el mismo mapa, recortado como una pieza junto a la mascota */}
        <div className="mb-8 flex items-end justify-between lg:hidden">
          <Img asset={img.mascotPhone} className="h-auto w-[150px]" />
          <div
            aria-hidden="true"
            className="h-[236px] w-[158px] bg-no-repeat mix-blend-multiply"
            style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: '1190px auto', backgroundPosition: '-997px -10px' }}
          />
        </div>

        <h2 className="d1-display max-w-[52rem] text-[clamp(1.875rem,3.7vw,3.25rem)] !leading-[1.12] text-cafe-950">
          {callUs.parts.map((part, i) =>
            part.highlight ? (
              <span key={i} className="text-hoja-700">
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </h2>
        <p className="d1-italic mt-5 text-[1.25rem] text-cafe-700 lg:text-[1.5rem]">{callUs.note}</p>

        <div className="mt-12 flex items-end gap-10 border-t border-cafe-200 pt-10 lg:mt-20 lg:pt-14">
          <Img asset={img.mascotPhone} className="hidden h-auto w-[234px] shrink-0 lg:block" />
          <div className="min-w-0 flex-1">
            <p className="text-[1.125rem] font-bold text-cafe-800 lg:text-[1.375rem]">{callUs.phoneLabel}</p>
            <a
              href={contact.phoneHref}
              className="d1-display-xl mt-1 block whitespace-nowrap text-[12.6vw] lining-nums text-cafe-950 transition-colors hover:text-cafe-700 lg:text-[min(9.6vw,8.75rem)]"
            >
              {contact.phoneDisplay}
            </a>
            <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
              <WhatsAppLink href={callUs.cta.href} className="w-full sm:w-auto sm:self-start lg:self-auto">
                {callUs.cta.label}
              </WhatsAppLink>
              <Img asset={img.coffeeStages} className="h-auto w-full max-w-[520px]" />
            </div>
          </div>
        </div>
      </Container>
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
