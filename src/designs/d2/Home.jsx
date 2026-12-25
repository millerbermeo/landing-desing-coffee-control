import { lazy } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import roastPoster from './three/tueste.webp'
import Pricing from './parts/Pricing.jsx'
import { Container, Headline, Masked, Roll, WhatsAppLink } from './parts/ui.jsx'

const RoastScene = lazy(() => import('./three/RoastScene.jsx'))

// Las animaciones están en motion.js; aquí solo hay marcas (data-…).

function Hero() {
  return (
    <section id="inicio" className="relative overflow-x-clip pt-[112px] lg:pt-[13svh]">
      {/* Grano recién tostado, detrás del título */}
      <div data-roast className="d2-roast absolute">
        <Scene3D scene={RoastScene} poster={roastPoster} className="relative h-full w-full" />
      </div>
      <Container className="relative">
        <p data-hero-fade className="text-[1.0625rem] font-semibold text-pergamino-200 lg:text-[1.25rem]">
          {hero.eyebrow}
        </p>
        <div data-hero-title>
          <Headline
            as="h1"
            text={hero.title}
            rows={3}
            className="mt-5 text-[10.9vw] text-cafe-50 lg:mt-5 lg:text-[min(8.6vw,14.5svh,10rem)]"
            indents={['0px', '7vw', '0px']}
            slides={[-1, 1.4, -0.6]}
          />
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-9 lg:mt-[5svh] lg:grid-cols-12">
          <div data-hero-fade className="flex flex-wrap content-start gap-3 lg:col-span-5">
            <PageLink page="inicio" section={hero.ctaPrimary.section} className="d2-btn d2-btn-sun flex-1 sm:flex-none">
              <Roll>{hero.ctaPrimary.label}</Roll>
              <ArrowDown aria-hidden="true" size={18} strokeWidth={2.75} />
            </PageLink>
            <WhatsAppLink href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
              {hero.ctaSecondary.label}
            </WhatsAppLink>
          </div>
          <p data-hero-fade className="max-w-[34rem] text-[1.0625rem] leading-[1.7] lg:col-span-6 lg:col-start-7 lg:text-[1.125rem]">
            {hero.body}
          </p>
        </div>
      </Container>

      {/* La ilustración ocupa el pliego completo y aparece con máscara */}
      <div className="mt-16 lg:mt-20">
        <Masked className="bg-cafe-700">
          <div
            className="relative grid place-items-center overflow-clip bg-cover bg-center px-5 py-14 lg:min-h-[92svh] lg:py-20"
            style={{ backgroundImage: bg(img.burlap) }}
          >
            <Img data-mask-img asset={img.heroDevices} eager className="h-auto w-full max-w-[1050px]" />
          </div>
        </Masked>
      </div>
    </section>
  )
}

/* ── Cinta doble: acelera e inclina según la velocidad del scroll ────────── */
function Kinetic() {
  const words = features.items.map((f) => f.title)
  const row = (outline) => (
    <div className="flex shrink-0">
      {words.map((w, i) => (
        <span
          key={w}
          className={`d2-type whitespace-nowrap px-[2.2vw] text-[15vw] leading-[1.2] lg:text-[9.5vw] ${
            (i % 2 === 0) === outline ? 'd2-outline' : 'text-pergamino-200'
          }`}
        >
          {w}
        </span>
      ))}
    </div>
  )
  return (
    <div data-kinetic aria-hidden="true" className="overflow-clip py-20 lg:py-28">
      {[0, 1].map((r) => (
        <div key={r} data-belt={r ? -1 : 1} className="flex w-max">
          {row(r === 0)}
          {row(r === 0)}
        </div>
      ))}
    </div>
  )
}

/* ── Índice: cada fila descubre su foto junto al cursor ──────────────────── */
function Features() {
  return (
    <section id="caracteristicas" className="relative overflow-x-clip bg-superficie-oscura py-20 lg:py-32">
      <Container>
        <h2 className="grid gap-y-1 text-[1.5rem] font-medium leading-tight text-cafe-50 lg:text-[2.25rem]">
          <span data-lines>{features.titleTop}</span>
          <span data-lines className="text-cafe-300">
            {features.titleBottom}
          </span>
        </h2>
        <ul className="d2-index mt-12 lg:mt-16">
          {features.items.map((item, i) => (
            <li key={item.key} data-index={i} className="d2-row">
              <div data-rule className="h-px origin-left bg-cafe-700" />
              <div className="grid items-center gap-x-10 gap-y-5 py-9 lg:grid-cols-12 lg:py-[3.6vw]">
                <div className="lg:hidden">
                  <Masked asset={img.features[item.key]} className="w-[62vw] max-w-[300px]" imgClassName="h-auto w-full" />
                </div>
                <h3 className="lg:col-span-8">
                  <span className="cc-line-mask block overflow-clip">
                    <span data-line className="block">
                      <span className="d2-row-title d2-type block text-[8.8vw] text-cafe-50 lg:text-[clamp(3rem,5vw,5.75rem)]">
                        {item.title}
                      </span>
                    </span>
                  </span>
                </h3>
                <p className="max-w-[34rem] text-[1.0625rem] leading-[1.7] lg:col-span-4">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      {/* Foto que sigue al cursor (solo con puntero fino) */}
      <div data-peek aria-hidden="true" className="d2-peek pointer-events-none fixed left-0 top-0 z-40">
        <div data-peek-mask className="h-[290px] w-[314px] overflow-clip rounded-[6px]">
          <div data-peek-in className="relative h-full w-full bg-pergamino-200">
            {features.items.map((item) => (
              <Img
                key={item.key}
                data-peek-img
                asset={img.features[item.key]}
                alt=""
                className="absolute inset-0 h-full w-full object-contain p-4"
                style={{ opacity: 0 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" className="relative overflow-x-clip py-24 lg:py-40">
      <Container className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-12">
          <Headline
            text={future.title}
            rows={3}
            className="text-[9.3vw] text-cafe-50 lg:text-[min(8.2vw,9.25rem)]"
            indents={['0px', '14vw', '4vw']}
            slides={[0.8, -1.2, 1]}
          />
        </div>
        <div className="lg:col-span-7 lg:mt-8">
          <Masked className="rounded-[6px] bg-pergamino-200">
            <div className="p-6 lg:px-14 lg:py-10">
              <Img data-mask-img asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[680px]" />
            </div>
          </Masked>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <p data-lines className="text-[1.125rem] leading-[1.75] lg:text-[1.25rem]">
            {future.body}
          </p>
          <WhatsAppLink data-fade href={future.cta.href} className="mt-9 w-full sm:w-auto">
            {future.cta.label}
          </WhatsAppLink>
        </div>
      </Container>
    </section>
  )
}

function Video() {
  return (
    <section id="video" className="relative overflow-x-clip bg-superficie-oscura py-24 lg:py-40">
      <Container className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <Headline
            text={automate.title}
            rows={3}
            className="text-[8.9vw] text-cafe-50 lg:pr-[6vw] lg:text-right lg:text-[min(6.9vw,7.75rem)]"
            thinFirst={false}
            slides={[-0.8, 1.1, -1]}
          />
        </div>
        <p data-lines className="text-[1.0625rem] leading-[1.75] lg:col-span-4 lg:self-end lg:text-[1.125rem]">
          {automate.body}
        </p>
        <figure className="lg:col-span-8 lg:mt-10">
          <Masked className="rounded-[6px]">
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden bg-cafe-900"
              overlayClassName="bg-cafe-950/35"
              playButton={
                <span className="d2-type flex items-center gap-4 rounded-[6px] bg-pergamino-200 px-6 py-5 text-cafe-950 transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none lg:px-9 lg:py-7">
                  <Play className="h-7 w-7 fill-current lg:h-10 lg:w-10" />
                </span>
              }
            />
          </Masked>
          <figcaption className="mt-4 text-cafe-300">{automate.videoTitle}</figcaption>
        </figure>
      </Container>
    </section>
  )
}

const SMART_PLACE = ['lg:col-span-5', 'lg:col-span-5 lg:col-start-8 lg:mt-[8rem]', 'lg:col-span-5 lg:col-start-3 lg:mt-[-2rem]', 'lg:col-span-4 lg:col-start-9 lg:mt-[5rem]']

function Smart() {
  return (
    <section id="inteligente" className="relative overflow-x-clip bg-cafe-700 py-24 lg:py-32">
      {/* Los dos renglones se deslizan en sentidos opuestos sin salirse de la pantalla */}
      <Container>
        <Headline
          text={smart.title}
          rows={2}
          className="text-[6.3vw] text-pergamino-200 lg:text-[min(5.7vw,6.5rem)]"
          indents={['0px', '9vw']}
          slides={[0.5, -0.5]}
        />
      </Container>
      <Container className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
        {smart.items.map((item, i) => (
          <figure key={item.key} className={`w-full max-w-[474px] ${SMART_PLACE[i]}`}>
            <Masked asset={img.smart[item.key]} className="aspect-[474/273] rounded-[6px]" />
            <figcaption className="cc-line-mask mt-5 overflow-clip">
              <span data-line className={`d2-type block text-[clamp(1.5rem,7vw,2rem)] text-cafe-50 sm:text-[clamp(1.375rem,2.1vw,2.25rem)] ${i % 2 ? '' : 'd2-thin'}`}>
                {item.title}
              </span>
            </figcaption>
          </figure>
        ))}
      </Container>
    </section>
  )
}

// La puntuación suelta se queda con la palabra anterior para que nunca abra renglón.
const CALL_PARTS = callUs.parts.reduce((out, part) => {
  const last = out[out.length - 1]
  if (last && /^[.,;:!?]+$/.test(part.text)) last.text += part.text
  else out.push({ ...part })
  return out
}, [])

function CallUs() {
  return (
    <section id="llamanos" className="relative overflow-x-clip py-24 lg:py-40">
      <Container>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <h2
            data-lines
            className="d2-type text-[1.75rem] !font-[300] !leading-[1.22] text-cafe-50 sm:text-[2.25rem] lg:col-span-9 lg:text-[min(3.7vw,4.25rem)]"
          >
            {CALL_PARTS.map((part, i) =>
              part.highlight ? (
                <span key={i} className="font-extrabold text-hoja-400">
                  {part.text}
                </span>
              ) : (
                part.text
              ),
            )}
          </h2>
          <div className="lg:col-span-3 lg:justify-self-end">
            <Masked asset={img.mascotPhone} className="w-[170px] lg:w-[234px]" imgClassName="h-auto w-full" />
          </div>
        </div>

        <div className="mt-14 border-t border-cafe-700 pt-8 lg:mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
            <p className="text-[1.25rem] font-bold text-pergamino-200">{callUs.phoneLabel}</p>
            <p>{callUs.note}</p>
          </div>
          <a
            data-phone
            href={contact.phoneHref}
            aria-label={contact.phoneDisplay}
            className="d2-type mt-4 block whitespace-nowrap text-[7.8vw] text-cafe-50 lg:mt-6 lg:text-[min(8.5vw,calc((100vw-120px)/10.8))] min-[1680px]:text-[8.8rem]"
          >
            <span aria-hidden="true" className="cc-line-mask flex overflow-clip">
              {[...contact.phoneDisplay].map((c, i) => (
                <span key={i} data-digit className="block whitespace-pre">
                  {c}
                </span>
              ))}
            </span>
          </a>
        </div>
        <div className="mt-14 flex flex-col gap-12 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <WhatsAppLink data-fade href={callUs.cta.href} className="w-full sm:w-auto sm:self-start lg:self-auto">
            {callUs.cta.label}
          </WhatsAppLink>
          <Img data-fade asset={img.coffeeStages} className="h-auto w-full max-w-[620px]" />
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Kinetic />
      <Features />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </>
  )
}
