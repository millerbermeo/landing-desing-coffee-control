import { ArrowDown, MapPin, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, links, smart, topbar } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import BeanTile from './parts/BeanTile.jsx'
import { Bars, Gauge, Roast, Route, Seals, Stack } from './parts/Minis.jsx'
import Pricing from './parts/Pricing.jsx'
import Schedule from './parts/Schedule.jsx'
import { Arrow, CopyPhone, Label, Tile, WhatsAppLink, external, scrollToCell } from './parts/ui.jsx'

// El recorrido real de un lote en el sistema
const FLOW = ['Ingreso', 'Análisis', 'Laboratorio', 'Liquidación', 'Despacho']

/** Mapa de Colombia del sitio original, con un punto que late sobre Pitalito. */
function Map() {
  return (
    <div aria-hidden="true" className="d3-map mix-blend-multiply" style={{ backgroundImage: bg(img.colombiaMap) }}>
      <span className="d3-pin" />
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="d3-grid">
      <Tile
        span="col-span-2 md:col-span-12 xl:col-span-8 xl:row-span-2"
        tone="espresso"
        className="flex flex-col p-6 sm:p-10 xl:min-h-[min(calc(100svh-1.5rem),53.75rem)] xl:p-11"
      >
        <span aria-hidden="true" className="d3-clip">
          <span className="d3-dots" />
        </span>
        <p className="d3-pop-sm relative flex items-center gap-2.5 self-start rounded-full border border-pergamino-200/30 bg-cafe-950/40 py-2 pl-3 pr-4 text-[0.9375rem] font-bold text-pergamino-200 xl:text-[1rem]">
          <i aria-hidden="true" className="h-2 w-2 rounded-full bg-pergamino-300" />
          {hero.eyebrow}
        </p>
        <h1 className="d3-type d3-pop relative mt-6 text-balance text-[clamp(2.875rem,12.5vw,5.5rem)] text-pergamino-100 xl:text-[min(6.9vw,13.5svh,8.25rem)]">
          <span data-title>{hero.title}</span>
        </h1>
        <ol aria-label="Recorrido de un lote en el sistema" className="d3-flow d3-pop-sm relative mt-7">
          {FLOW.map((step, i) => (
            <li key={step} style={{ '--i': i }}>
              {step}
            </li>
          ))}
        </ol>
        {/* En pantallas anchas la ilustración llena el hueco junto al texto */}
        <div className="relative mt-8 xl:mt-auto xl:grid xl:grid-cols-[6fr_7fr] xl:items-end xl:gap-x-4 xl:pt-7 2xl:grid-cols-[5fr_7fr]">
          <div>
            <p className="d3-pop-sm max-w-[40rem] text-pretty text-[1.0625rem] leading-[1.65] text-cafe-100 xl:text-[clamp(0.9375rem,1.15vw,1.1875rem)]">
              {hero.body}
            </p>
            <div className="d3-pop relative z-10 mt-7 flex flex-wrap gap-3 xl:w-max">
              <PageLink page="inicio" section={hero.ctaPrimary.section} data-magnet className="d3-btn flex-1 bg-pergamino-200 text-cafe-950 sm:flex-none">
                {hero.ctaPrimary.label}
                <ArrowDown aria-hidden="true" size="1.1875rem" strokeWidth={2.6} />
              </PageLink>
              <WhatsAppLink href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
                {hero.ctaSecondary.label}
              </WhatsAppLink>
            </div>
          </div>
          <Img asset={img.heroDevices} alt="" eager className="d3-par d3-pop -mr-9 mb-7 hidden h-auto w-[calc(100%+2.5rem)] max-w-[56.25rem] justify-self-end xl:block" />
        </div>
      </Tile>

      <Tile span="col-span-1 md:col-span-6 xl:col-span-4" tone="white" className="min-h-[14.375rem]">
        <div className="d3-clip">
          <Map />
        </div>
        <p className="d3-chip d3-pop absolute bottom-3 left-3 !bg-cafe-900 !text-pergamino-100 sm:bottom-4 sm:left-4">
          <MapPin aria-hidden="true" size="1rem" className="shrink-0 text-pergamino-300" />
          {contact.location}
        </p>
      </Tile>

      <BeanTile span="col-span-1 md:col-span-6 xl:col-span-4" />

      <Tile span="col-span-2 md:col-span-12 xl:hidden" tone="sand" className="grid place-items-center px-5 py-10">
        <Img asset={img.heroDevices} eager className="d3-par d3-pop h-auto w-full max-w-[45rem]" />
      </Tile>

      <Tile as="a" href={links.whatsapp} {...external} span="col-span-1 md:col-span-6" tone="leaf" className="d3-support flex min-h-[11.875rem] flex-col justify-between gap-6 p-5 xl:p-8">
        <span className="flex items-start justify-between">
          <span className="d3-rings d3-pop">
            <WhatsAppIcon aria-hidden="true" className="h-10 w-10 xl:h-12 xl:w-12" />
          </span>
          <Arrow className="bg-claro/15" />
        </span>
        <span>
          <span className="block text-[0.9375rem] font-bold text-hoja-200">Escríbenos por WhatsApp</span>
          <span className="d3-type d3-pop-sm mt-1 block text-[1.625rem] xl:text-[2.5rem]">{topbar.supportLabel}</span>
        </span>
      </Tile>

      <Tile as="a" href={contact.phoneHref} span="col-span-1 md:col-span-6" tone="honey" className="d3-phone flex min-h-[11.875rem] flex-col justify-between gap-6 p-5 xl:p-8">
        <span className="flex items-start justify-between">
          <Img asset={img.mascotFace} alt="" className="d3-face d3-pop h-14 w-auto xl:h-16" />
          <Arrow className="bg-cafe-950/10" />
        </span>
        <span>
          <span className="block text-[0.9375rem] font-bold text-cafe-700">{callUs.phoneLabel}</span>
          <span className="d3-type d3-pop-sm mt-1 block text-[1.25rem] tabular-nums xl:text-[clamp(1.75rem,2.6vw,2.5rem)]">{contact.phoneDisplay}</span>
        </span>
      </Tile>
    </section>
  )
}

const byKey = Object.fromEntries(features.items.map((f) => [f.key, f]))

function Copy({ item, className = '', big = false, tag = 'text-cafe-700' }) {
  const n = features.items.indexOf(item) + 1
  return (
    <div className={className}>
      <p aria-hidden="true" className={`mb-2 text-[0.875rem] font-bold tabular-nums ${tag}`}>
        0{n} <span className="opacity-60">/ 0{features.items.length}</span>
      </p>
      <h3 className={`d3-type ${big ? 'text-[2.25rem] xl:text-[clamp(2.25rem,3.6vw,3.5rem)]' : 'text-[2rem] xl:text-[clamp(1.875rem,2.5vw,2.5rem)]'}`}>
        {item.title}
      </h3>
      <p className="mt-3 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.6]">{item.body}</p>
    </div>
  )
}

const Photo = ({ k, className = '' }) => <Img asset={img.features[k]} className={`d3-par d3-pop h-auto ${className}`} />

const feature = (key) => ({ id: `d3-f-${key}`, 'data-feature': key })

/* Seis piezas distintas: cada una con su foto y su mini animación. */
function Features() {
  return (
    <section id="caracteristicas" aria-labelledby="d3-caracteristicas" className="d3-features">
      <Label n="01">Características</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12 xl:col-span-4" tone="cafe" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
          <h2 id="d3-caracteristicas" className="d3-type d3-pop-sm text-[2.5rem] md:text-[3.25rem] xl:text-[min(3.3vw,3.625rem)]">
            <span className="block">{features.titleTop}</span>
            <span className="mt-1 block text-pergamino-200">{features.titleBottom}</span>
          </h2>
          <ul className="d3-index flex flex-wrap gap-2">
            {features.items.map((f) => (
              <li key={f.key}>
                <button type="button" data-go={f.key} onClick={() => scrollToCell(document.getElementById(`d3-f-${f.key}`))}>
                  {f.title}
                </button>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile as="article" {...feature('inventarios')} span="col-span-2 md:col-span-12 xl:col-span-8" className="flex flex-col gap-7 p-7 sm:flex-row sm:items-center xl:min-h-[21.25rem] xl:p-10">
          <Copy item={byKey.inventarios} big className="sm:flex-1" />
          <div className="flex items-end justify-center gap-5">
            <Photo k="inventarios" className="w-[10.625rem] xl:w-[14.375rem]" />
            <Stack />
          </div>
        </Tile>

        <Tile as="article" {...feature('trazabilidad')} span="col-span-2 md:col-span-6 xl:col-span-4 xl:row-span-2" tone="espresso" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
          <Copy item={byKey.trazabilidad} tag="text-pergamino-200" />
          <Route />
          <Photo k="trazabilidad" className="mx-auto w-[14.375rem] xl:w-[16.875rem]" />
        </Tile>

        <Tile as="article" {...feature('liquidacion')} span="col-span-2 md:col-span-6 xl:col-span-4" tone="sand" className="flex flex-col justify-between gap-6 p-7 xl:p-8">
          <Copy item={byKey.liquidacion} />
          <div className="flex items-end justify-between gap-4">
            <div className="w-[46%]">
              <Gauge />
            </div>
            <Photo k="liquidacion" className="-mb-2 w-[45%] max-w-[11.25rem]" />
          </div>
        </Tile>

        <Tile as="article" {...feature('cafeteros')} span="col-span-2 md:col-span-6 xl:col-span-4 xl:row-span-2" tone="honey" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
          <Photo k="cafeteros" className="mx-auto w-[14.375rem] xl:w-[16.875rem]" />
          <Seals />
          <Copy item={byKey.cafeteros} />
        </Tile>

        <Tile as="article" {...feature('transformacion')} span="col-span-2 md:col-span-6 xl:col-span-4" tone="sack" className="flex flex-col justify-between gap-6 p-7 xl:p-8">
          <div className="flex items-center justify-between gap-4">
            <Roast />
            <Photo k="transformacion" className="w-[48%] min-w-0 max-w-[11.25rem]" />
          </div>
          <Copy item={byKey.transformacion} />
        </Tile>

        <Tile as="article" {...feature('ventas')} span="col-span-2 md:col-span-12" className="flex flex-col gap-4 p-7 xl:min-h-[20.625rem] xl:flex-row xl:items-center xl:p-10">
          <Copy item={byKey.ventas} big className="xl:w-[40%] xl:shrink-0" />
          {/* El campero cruza la pieza de lado a lado */}
          <div className="relative min-h-[11.875rem] flex-1 self-stretch">
            <span aria-hidden="true" className="d3-road" />
            <div data-jeep className="absolute bottom-3 left-0 w-[13.125rem] xl:w-[16.875rem]">
              <Img asset={img.features.ventas} className="h-auto w-full" />
            </div>
          </div>
          <div className="hidden xl:block">
            <Bars />
          </div>
        </Tile>
      </div>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" aria-labelledby="d3-futuro">
      <Label n="03">Reportes</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12 xl:col-span-7 xl:row-span-2" tone="sand" className="grid place-items-center p-7 xl:p-10">
          <Img asset={img.mascotDashboard} className="d3-par d3-pop h-auto w-full max-w-[38.75rem]" />
        </Tile>
        <Tile span="col-span-2 md:col-span-12 xl:col-span-5" tone="cherry" className="flex flex-col justify-between gap-10 p-7 xl:p-9">
          <p className="d3-pop flex items-end gap-4">
            <span className="d3-type text-[6rem] !leading-[0.8] text-pergamino-200 tabular-nums xl:text-[8rem]">
              {future.stat.prefix}
              <span data-count={future.stat.value}>{future.stat.value}</span>
            </span>
            <span className="max-w-[12ch] text-[1rem] font-bold leading-tight">{future.stat.label}</span>
          </p>
          <h2 id="d3-futuro" className="d3-type d3-pop-sm text-balance text-[clamp(2.25rem,3.4vw,3.5rem)]">
            {future.title}
          </h2>
        </Tile>
        <Tile span="col-span-2 md:col-span-12 xl:col-span-5" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
          <p className="text-pretty text-[1.0625rem] leading-[1.65]">{future.body}</p>
          <WhatsAppLink href={future.cta.href} className="sm:self-start">
            {future.cta.label}
          </WhatsAppLink>
        </Tile>
      </div>
    </section>
  )
}

function Video() {
  return (
    <section id="video" aria-labelledby="d3-video">
      <Label n="04">En video</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12 xl:col-span-5" tone="sack" className="flex flex-col justify-between gap-8 p-7 xl:p-9">
          <h2 id="d3-video" className="d3-type d3-pop-sm text-balance text-[clamp(2.25rem,3.3vw,3.25rem)]">
            {automate.title}
          </h2>
          <p className="text-pretty text-[1.0625rem] leading-[1.65]">{automate.body}</p>
        </Tile>
        <Tile as="figure" span="col-span-2 md:col-span-12 xl:col-span-7" tone="espresso" flat className="flex flex-col overflow-hidden">
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="d3-video aspect-video w-full flex-1 overflow-hidden"
            posterClassName="sepia-[0.35]"
            overlayClassName="bg-gradient-to-t from-cafe-950/70 via-cafe-950/25 to-cafe-900/40"
            playButton={
              <span data-pulse className="block">
                <span className="grid h-24 w-24 place-items-center rounded-[1.875rem] bg-pergamino-200 text-cafe-950 shadow-2xl transition-transform duration-500 [transition-timing-function:var(--spring)] group-hover:rotate-6 group-hover:scale-125 group-active:scale-90 motion-reduce:transition-none">
                  <Play className="h-9 w-9 translate-x-[0.125rem] fill-current" />
                </span>
              </span>
            }
          />
          <figcaption className="px-7 py-4 font-semibold text-cafe-100">{automate.videoTitle}</figcaption>
        </Tile>
      </div>
    </section>
  )
}

// Las fotos miden 474 px: a cuatro columnas casi no se amplían.
const SMART_SPAN = 'col-span-2 md:col-span-6 xl:col-span-4'

const CAPTIONS = {
  inventarios: 'El café de cada línea y bodega, al día.',
  analitica: 'Factor, taza y reportes para decidir.',
  organizacion: 'Compras, caja y asociados en un lugar.',
  trazabilidad: 'Cada lote, de la compra al despacho.',
}

function Smart() {
  return (
    <section id="inteligente" aria-labelledby="d3-inteligente" className="d3-smart">
      <Label n="05">En la operación</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12 xl:col-span-4 xl:row-span-2" tone="burlap" className="flex flex-col justify-end p-3 pt-24">
          <div className="d3-pop rounded-[1.375rem] bg-cafe-950 p-6 text-claro">
            <h2 id="d3-inteligente" className="d3-type text-balance text-[clamp(2rem,2.7vw,3rem)] text-pergamino-200">
              {smart.title}
            </h2>
            <ul aria-hidden="true" className="mt-5">
              {smart.items.map((item) => (
                <li key={item.key} data-peek={item.key} className="d3-peek">
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
        </Tile>
        {smart.items.map((item) => (
          <Tile key={item.key} as="figure" data-smart={item.key} span={`d3-photo ${SMART_SPAN}`} tone="espresso" className="min-h-[15.625rem] xl:min-h-[18.125rem]">
            <div className="d3-clip">
              <Img asset={img.smart[item.key]} className="h-full w-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-cafe-950/55 to-transparent to-60%" />
            </div>
            <figcaption className="absolute inset-x-3 bottom-3 rounded-[1.125rem] bg-superficie-clara px-4 py-3 text-cafe-950">
              <span className="d3-type block text-[1.25rem] xl:text-[1.5rem]">{item.title}</span>
              <span className="mt-1 block text-[0.875rem] font-semibold leading-snug text-cafe-700">{CAPTIONS[item.key]}</span>
            </figcaption>
          </Tile>
        ))}
      </div>
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" aria-labelledby="d3-llamanos">
      <Label n="06">Hablemos</Label>
      <div className="d3-grid">
        <Tile span="col-span-2 md:col-span-12 xl:col-span-8" className="flex flex-col justify-between gap-8 p-7 xl:p-10">
          <h2 id="d3-llamanos" className="d3-type d3-pop-sm text-pretty text-[clamp(1.75rem,3vw,3rem)] !leading-[1.1]">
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <WhatsAppLink href={callUs.cta.href} className="w-full sm:w-auto">
              {callUs.cta.label}
            </WhatsAppLink>
            <p className="font-semibold text-cafe-700">{callUs.note}</p>
          </div>
        </Tile>
        <Tile span="col-span-2 md:col-span-6 xl:col-span-4" tone="sack" className="p-6 xl:p-8">
          <Schedule />
        </Tile>
        <Tile span="col-span-2 md:col-span-6 xl:col-span-4" tone="sand" className="grid min-h-[15rem] items-end justify-items-center px-5 pt-6">
          <div data-ring className="d3-pop w-full max-w-[14.625rem] origin-bottom">
            <Img asset={img.mascotPhone} className="h-auto w-full" />
          </div>
        </Tile>
        <Tile data-phone span="col-span-2 md:col-span-12 xl:col-span-8" tone="sun" className="flex min-h-[15rem] flex-col justify-between gap-6 p-6 xl:p-9">
          <span className="flex items-center justify-between gap-4">
            <span className="text-[1.25rem] font-bold xl:text-[1.5rem]">{callUs.phoneLabel}</span>
            <Arrow className="bg-cafe-950 text-pergamino-200" />
          </span>
          <a
            href={contact.phoneHref}
            className="d3-type d3-pop block whitespace-nowrap text-[9.6vw] tabular-nums after:absolute after:inset-0 after:rounded-[var(--radius)] md:text-[7vw] xl:text-[min(5.9vw,6.5rem)]"
          >
            {contact.phoneDisplay}
          </a>
          <CopyPhone className="self-start bg-cafe-950 text-pergamino-100" />
        </Tile>
        <Tile span="col-span-2 md:col-span-12" className="grid place-items-center px-6 py-10">
          <Img asset={img.coffeeStages} className="d3-par d3-pop h-auto w-full max-w-[53.75rem]" />
        </Tile>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="d3-sections">
      <Hero />
      <Features />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </div>
  )
}
