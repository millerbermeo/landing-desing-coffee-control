import { lazy } from 'react'
import { ArrowDown, MapPin, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, links, smart, topbar } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import { Gauge, Roast, Route, Seals, Stack, Bars } from './parts/Minis.jsx'
import Pricing from './parts/Pricing.jsx'
import { Arrow, Tile, WhatsAppLink, external } from './parts/ui.jsx'
import beanPoster from './three/grano.webp'

const BeanScene = lazy(() => import('./three/BeanScene.jsx'))

function Hero() {
  return (
    <section id="inicio" className="d3-grid">
      <Tile
        span="col-span-2 md:col-span-12 xl:col-span-8 xl:row-span-2"
        tone="espresso"
        className="flex flex-col p-7 sm:p-10 xl:min-h-[min(calc(100svh-24px),860px)] xl:p-11"
      >
        <p className="d3-pop-sm text-[1.125rem] font-bold text-pergamino-200 xl:text-[1.25rem]">{hero.eyebrow}</p>
        <h1 className="d3-type d3-pop mt-5 text-balance text-[clamp(3rem,13vw,4.5rem)] text-pergamino-100 xl:mt-7 xl:text-[min(6.6vw,14svh,8.25rem)]">
          <span data-title>{hero.title}</span>
        </h1>
        {/* En pantallas anchas la ilustración llena el hueco junto al texto */}
        <div className="mt-8 xl:mt-auto xl:grid xl:grid-cols-[5fr_7fr] xl:items-end xl:gap-x-3 xl:pt-6 2xl:grid-cols-[4fr_7fr]">
          <div>
            <p className="d3-pop-sm max-w-[42rem] text-[1.0625rem] leading-[1.6] text-cafe-100 xl:text-[clamp(1rem,1.2vw,1.1875rem)]">{hero.body}</p>
            <div className="d3-pop relative z-10 mt-7 flex flex-wrap gap-3 xl:w-max">
              <PageLink page="inicio" section={hero.ctaPrimary.section} className="d3-btn flex-1 bg-pergamino-200 text-cafe-950 sm:flex-none">
                {hero.ctaPrimary.label}
                <ArrowDown aria-hidden="true" size={19} strokeWidth={2.6} />
              </PageLink>
              <WhatsAppLink href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
                {hero.ctaSecondary.label}
              </WhatsAppLink>
            </div>
          </div>
          <Img asset={img.heroDevices} alt="" eager className="d3-pop -mr-9 mb-9 hidden h-auto w-[calc(100%+2.75rem)] max-w-[900px] justify-self-end xl:block" />
        </div>
      </Tile>

      <Tile span="col-span-1 md:col-span-6 xl:col-span-4" tone="leaf" className="min-h-[210px]">
        <div className="d3-clip">
          <div
            data-drift
            aria-hidden="true"
            className="absolute -inset-x-6 -top-4 h-[130%] bg-no-repeat"
            style={{ backgroundImage: bg(img.foliage), backgroundSize: 'auto 620%', backgroundPosition: '18% 0' }}
          />
        </div>
        <p className="d3-pop absolute bottom-3 left-3 flex items-center gap-2 rounded-[16px] bg-superficie-clara px-3 py-2.5 text-[0.8125rem] font-bold leading-tight text-cafe-950 sm:bottom-4 sm:left-4 sm:px-4 sm:text-[0.9375rem]">
          <MapPin aria-hidden="true" size={17} className="shrink-0 text-cereza-500" />
          {contact.location}
        </p>
      </Tile>

      <Tile as="div" data-bean-card span="col-span-1 md:col-span-6 xl:col-span-4" tone="burlap" className="grid min-h-[210px] place-items-center">
        <div className="d3-pop grid h-[62%] max-h-[210px] min-h-[130px] place-items-center rounded-full bg-fondo-bento [aspect-ratio:1]">
          {/* Se asoma un poco del círculo */}
          <Scene3D scene={BeanScene} poster={beanPoster} className="relative h-[138%] w-[138%]" />
        </div>
      </Tile>

      <Tile
        span="col-span-2 md:col-span-12 xl:hidden"
        tone="sand"
        className="grid place-items-center px-5 py-10"
      >
        <Img asset={img.heroDevices} eager className="d3-pop h-auto w-full max-w-[720px]" />
      </Tile>

      <Tile as="a" href={links.whatsapp} {...external} span="col-span-1 md:col-span-6" tone="leaf" className="flex min-h-[190px] flex-col justify-between p-5 xl:p-8">
        <span className="flex items-start justify-between">
          <WhatsAppIcon aria-hidden="true" className="d3-pop h-10 w-10 xl:h-14 xl:w-14" />
          <Arrow className="bg-claro/15" />
        </span>
        <span className="d3-type d3-pop-sm text-[1.625rem] xl:text-[2.5rem]">{topbar.supportLabel}</span>
      </Tile>

      <Tile as="a" href={contact.phoneHref} span="col-span-1 md:col-span-6" className="flex min-h-[190px] flex-col justify-between p-5 xl:p-8">
        <span className="flex items-start justify-between">
          <Img asset={img.mascotFace} alt="" className="d3-pop h-14 w-auto xl:h-20" />
          <Arrow className="bg-cafe-100" />
        </span>
        <span>
          <span className="block text-[0.9375rem] font-bold text-cafe-700 xl:text-[1.0625rem]">{callUs.phoneLabel}</span>
          <span className="d3-type d3-pop-sm block text-[1.25rem] tabular-nums xl:text-[clamp(1.75rem,2.4vw,2.375rem)]">{contact.phoneDisplay}</span>
        </span>
      </Tile>
    </section>
  )
}

const byKey = Object.fromEntries(features.items.map((f) => [f.key, f]))

function Copy({ item, className = '', big = false }) {
  return (
    <div className={className}>
      <h3 className={`d3-type ${big ? 'text-[2.25rem] xl:text-[clamp(2.25rem,3.6vw,3.5rem)]' : 'text-[2rem] xl:text-[clamp(1.875rem,2.5vw,2.5rem)]'}`}>
        {item.title}
      </h3>
      <p className="mt-3 max-w-[34rem] text-[1.0625rem] leading-[1.55]">{item.body}</p>
    </div>
  )
}

const Photo = ({ k, className = '' }) => <Img asset={img.features[k]} className={`d3-pop h-auto ${className}`} />

/* Seis piezas distintas: cada una con su foto y su mini animación. */
function Features() {
  return (
    <section id="caracteristicas" aria-labelledby="d3-caracteristicas" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-4" tone="cafe" className="flex flex-col justify-end p-7 xl:p-9">
        <h2 id="d3-caracteristicas" className="d3-type d3-pop-sm pt-14 text-[2.5rem] md:text-[3.25rem] xl:text-[min(3.3vw,3.625rem)]">
          <span className="block">{features.titleTop}</span>
          <span className="mt-1 block text-pergamino-200">{features.titleBottom}</span>
        </h2>
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-12 xl:col-span-8" className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center xl:min-h-[340px] xl:p-10">
        <Copy item={byKey.inventarios} big className="sm:flex-1" />
        <div className="flex items-end justify-center gap-5">
          <Photo k="inventarios" className="w-[170px] xl:w-[230px]" />
          <Stack />
        </div>
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-6 xl:col-span-4 xl:row-span-2" tone="espresso" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
        <Copy item={byKey.trazabilidad} />
        <Route />
        <Photo k="trazabilidad" className="mx-auto w-[230px] xl:w-[270px]" />
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-6 xl:col-span-4" tone="sand" className="flex flex-col justify-between gap-6 p-7 xl:p-8">
        <Copy item={byKey.liquidacion} />
        <div className="flex items-end justify-between gap-4">
          <div className="w-[46%]">
            <Gauge />
          </div>
          <Photo k="liquidacion" className="-mb-2 w-[45%] max-w-[180px]" />
        </div>
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-6 xl:col-span-4 xl:row-span-2" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
        <Photo k="cafeteros" className="mx-auto w-[230px] xl:w-[270px]" />
        <Seals />
        <Copy item={byKey.cafeteros} />
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-6 xl:col-span-4" className="flex flex-col justify-between gap-6 p-7 xl:p-8">
        <div className="flex items-center justify-between gap-4">
          <Roast size={84} />
          <Photo k="transformacion" className="w-[48%] max-w-[180px]" />
        </div>
        <Copy item={byKey.transformacion} />
      </Tile>

      <Tile as="article" span="col-span-2 md:col-span-12" className="flex flex-col gap-4 p-7 xl:min-h-[330px] xl:flex-row xl:items-center xl:p-10">
        <Copy item={byKey.ventas} big className="xl:w-[40%] xl:shrink-0" />
        {/* El campero cruza la pieza de lado a lado */}
        <div className="relative min-h-[190px] flex-1 self-stretch">
          <span aria-hidden="true" className="absolute inset-x-0 bottom-5 border-t-[3px] border-dashed border-cafe-300" />
          <div data-jeep className="absolute bottom-3 left-0 w-[210px] xl:w-[270px]">
            <Photo k="ventas" className="w-full" />
          </div>
        </div>
        <div className="hidden xl:block">
          <Bars />
        </div>
      </Tile>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-7 xl:row-span-2" tone="sand" className="grid place-items-center p-7 xl:p-10">
        <Img asset={img.mascotDashboard} className="d3-pop h-auto w-full max-w-[620px]" />
      </Tile>
      <Tile span="col-span-2 md:col-span-12 xl:col-span-5" tone="cherry" className="flex flex-col justify-end p-7 xl:p-9">
        <h2 className="d3-type d3-pop-sm pt-12 text-balance text-[clamp(2.5rem,4vw,4rem)]">{future.title}</h2>
      </Tile>
      <Tile span="col-span-2 md:col-span-12 xl:col-span-5" className="flex flex-col justify-between gap-7 p-7 xl:p-9">
        <p className="text-[1.0625rem] leading-[1.6]">{future.body}</p>
        <WhatsAppLink href={future.cta.href} className="sm:self-start">
          {future.cta.label}
        </WhatsAppLink>
      </Tile>
    </section>
  )
}

function Video() {
  return (
    <section id="video" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-5" className="flex flex-col justify-between gap-8 p-7 xl:p-9">
        <h2 className="d3-type d3-pop-sm text-balance text-[clamp(2.25rem,3.3vw,3.25rem)]">{automate.title}</h2>
        <p className="text-[1.0625rem] leading-[1.6]">{automate.body}</p>
      </Tile>
      <Tile as="figure" span="col-span-2 md:col-span-12 xl:col-span-7" tone="espresso" flat className="flex flex-col overflow-hidden">
        <VideoEmbed
          id={automate.youtubeId}
          title={automate.videoTitle}
          className="aspect-video w-full flex-1 overflow-hidden"
          overlayClassName="bg-cafe-950/25"
          playButton={
            <span
              data-pulse
              className="grid h-24 w-24 place-items-center rounded-[30px] bg-pergamino-200 text-cafe-950 transition-transform duration-500 [transition-timing-function:var(--spring)] group-hover:rotate-6 group-hover:scale-125 group-active:scale-90 motion-reduce:transition-none"
            >
              <Play className="h-9 w-9 translate-x-[2px] fill-current" />
            </span>
          }
        />
        <figcaption className="px-7 py-4 font-semibold text-cafe-100">{automate.videoTitle}</figcaption>
      </Tile>
    </section>
  )
}

// Las fotos miden 474 px: a cuatro columnas casi no se amplían.
const SMART_SPAN = 'col-span-2 md:col-span-6 xl:col-span-4'

function Smart() {
  return (
    <section id="inteligente" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-4 xl:row-span-2" tone="burlap" className="flex flex-col justify-end p-3">
        <h2 className="d3-type d3-pop mt-20 rounded-[22px] bg-cafe-950 p-6 text-[clamp(2rem,2.7vw,3rem)] text-pergamino-200">{smart.title}</h2>
      </Tile>
      {smart.items.map((item) => (
        <Tile key={item.key} as="figure" span={`d3-photo ${SMART_SPAN}`} tone="espresso" className="min-h-[230px] xl:min-h-[270px]">
          <div className="d3-clip">
            <Img asset={img.smart[item.key]} className="h-full w-full object-cover" />
          </div>
          <figcaption className="d3-type absolute bottom-3 left-3 rounded-[16px] bg-superficie-clara px-4 py-3 text-[1.25rem] text-cafe-950 xl:text-[1.5rem]">
            {item.title}
          </figcaption>
        </Tile>
      ))}
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" className="d3-grid">
      <Tile span="col-span-2 md:col-span-12 xl:col-span-8" className="flex flex-col justify-between gap-8 p-7 xl:p-10">
        <h2 className="d3-type d3-pop-sm text-[clamp(1.75rem,3vw,3rem)] !leading-[1.08]">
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
      {/* Mapa de Colombia del sitio original, recortado sobre su blanco */}
      <Tile span="col-span-1 md:col-span-6 xl:col-span-4" className="min-h-[220px] xl:min-h-[340px]">
        <div className="d3-clip bg-superficie-clara">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[380px] w-[290px] -translate-x-1/2 -translate-y-1/2 scale-[0.55] bg-no-repeat mix-blend-multiply xl:scale-[0.8]"
            style={{ backgroundImage: bg(img.colombiaMap), backgroundSize: '1920px auto', backgroundPosition: '-1592px -36px' }}
          />
        </div>
      </Tile>
      <Tile span="col-span-1 md:col-span-6 xl:col-span-4" tone="sand" className="grid min-h-[220px] items-end justify-items-center px-5 pt-6">
        <div data-ring className="d3-pop w-full max-w-[234px] origin-bottom">
          <Img asset={img.mascotPhone} className="h-auto w-full" />
        </div>
      </Tile>
      <Tile as="a" href={contact.phoneHref} data-phone span="col-span-2 md:col-span-12 xl:col-span-8" tone="sun" className="flex min-h-[220px] flex-col justify-between p-6 xl:p-9">
        <span className="flex items-start justify-between">
          <span className="text-[1.25rem] font-bold xl:text-[1.5rem]">{callUs.phoneLabel}</span>
          <Arrow className="bg-cafe-950 text-pergamino-200" />
        </span>
        <span className="d3-type d3-pop block whitespace-nowrap text-[10.6vw] tabular-nums md:text-[7vw] xl:text-[min(5.9vw,6.5rem)]">
          {contact.phoneDisplay}
        </span>
      </Tile>
      <Tile span="col-span-2 md:col-span-12" className="grid place-items-center px-6 py-8">
        <Img asset={img.coffeeStages} className="d3-pop h-auto w-full max-w-[760px]" />
      </Tile>
    </section>
  )
}

export default function Home() {
  return (
    <div className="space-y-3">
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
