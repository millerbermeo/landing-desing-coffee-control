import { lazy } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import cherryPoster from './three/cereza.webp'
import Pricing from './parts/Pricing.jsx'
import { Container, SectionTitle, WhatsAppLink } from './parts/ui.jsx'

const CherryScene = lazy(() => import('./three/CherryScene.jsx'))

// Los movimientos de cada escena están en motion.js; aquí solo hay marcas
// (data-…) para que los encuentre.

/** La guirnalda cuelga detrás del contenido y su blanco se funde con el papel. */
export function Garland() {
  return (
    <div aria-hidden="true" className="d1-garland-wrap pointer-events-none absolute inset-x-0 top-0">
      <div data-garland className="origin-top">
        <div data-garland-drop className="d1-garland" style={{ backgroundImage: bg(img.foliage) }} />
      </div>
    </div>
  )
}

// Parte el titular en dos renglones de largo parecido.
function twoLines(text) {
  const words = text.split(' ')
  let best = 1
  let gap = Infinity
  for (let i = 1; i < words.length; i += 1) {
    const diff = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length)
    if (diff < gap) [gap, best] = [diff, i]
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

/* ── Escena 1 · Portada ──────────────────────────────────────────────────────
   Empieza como una portada: titular enorme al centro y la ilustración asomando
   abajo. Con el scroll cada pieza viaja a su sitio en la composición final, que
   es la que se ve sin animaciones. */
function Hero() {
  return (
    <section id="inicio" className="d1-hero relative">
      <div data-hero-stage className="d1-hero-stage relative overflow-clip bg-fondo-cosecha">
        <Garland />
        <Container className="relative grid items-center gap-x-10 pb-4 pt-[132px] lg:h-full lg:grid-cols-12 lg:pb-[84px] lg:pt-[8vw]">
          <div className="relative z-20 lg:col-span-5">
            <div data-hero-head className="lg:w-max" style={{ transformOrigin: '0 0' }}>
              <p data-hero-eyebrow className="d1-italic text-[1.375rem] text-cafe-600 lg:text-[clamp(1rem,1.6vw,1.5rem)]">
                {hero.eyebrow}
              </p>
              <h1 className="d1-display-xl mt-2 text-[12vw] text-cafe-950 sm:text-[11vw] lg:mt-1 lg:text-[min(4.7vw,4.75rem)]">
                {twoLines(hero.title).map((line) => (
                  <span key={line} className="cc-line-mask block overflow-clip">
                    <span data-hero-line className="block lg:whitespace-nowrap">
                      {line}{' '}
                    </span>
                  </span>
                ))}
              </h1>
            </div>
            <p data-hero-body className="mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.65] lg:text-[clamp(1rem,1.25vw,1.1875rem)]">
              {hero.body}
            </p>
            <div data-hero-cta className="mt-8 lg:mt-6 flex flex-wrap gap-3 lg:w-max">
              <PageLink page="inicio" section={hero.ctaPrimary.section} className="d1-btn d1-btn-ink flex-1 sm:flex-none">
                {hero.ctaPrimary.label}
                <ArrowDown aria-hidden="true" size={18} strokeWidth={2.5} />
              </PageLink>
              <WhatsAppLink href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
                {hero.ctaSecondary.label}
              </WhatsAppLink>
            </div>
          </div>

          <div data-hero-art className="mt-10 lg:col-span-7 lg:mt-0">
            <Img
              data-hero-art-in
              asset={img.heroDevices}
              eager
              className="mx-auto h-auto w-full max-w-[640px] lg:max-w-[min(100%,calc((100svh-68px)*1.05))]"
            />
          </div>
        </Container>
        {/* La cereza cuelga de la guirnalda y madura con el scroll */}
        <div data-cherry className="d1-cherry pointer-events-none absolute z-10">
          <div data-cherry-in className="h-full">
            <Scene3D scene={CherryScene} poster={cherryPoster} className="relative h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Escena 2 · La rueda ─────────────────────────────────────────────────────
   Las seis fotos van montadas en una rueda que gira con el scroll; el texto
   cambia cuando cada una llega al frente. En móvil es una lista. */
const STEP = 360 / features.items.length

function Features() {
  return (
    <section id="caracteristicas" className="relative">
      <div className="d1-wheel-scene">
        <div data-wheel-stage className="d1-wheel-stage">
          <div aria-hidden="true" className="absolute left-[66vw] top-1/2">
            <span
              data-wheel-disc
              className="block h-[min(31vw,54svh,540px)] w-[min(31vw,54svh,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pergamino-200"
            />
          </div>
          <div data-wheel className="d1-wheel" aria-hidden="true">
            <svg
              viewBox="-100 -100 200 200"
              className="absolute h-[calc(var(--r)*2)] w-[calc(var(--r)*2)] -translate-x-1/2 -translate-y-1/2 overflow-visible text-cafe-400"
            >
              <circle r="100" fill="none" stroke="currentColor" strokeWidth="0.35" strokeDasharray="2 2.4" strokeLinecap="round" />
            </svg>
            {features.items.map((item, i) => {
              const angle = ((180 - i * STEP) * Math.PI) / 180
              return (
                <div key={item.key} className="d1-wheel-item" style={{ '--cos': Math.cos(angle), '--sin': Math.sin(angle) }}>
                  <Img data-wheel-img asset={img.features[item.key]} alt="" className="h-full w-full object-contain" />
                </div>
              )
            })}
          </div>

          <Container className="relative flex h-full flex-col">
            <SectionTitle top={features.titleTop} bottom={features.titleBottom} className="pt-[6svh] [&>span:first-child]:!text-[clamp(1.75rem,2.7vw,2.625rem)] [&>span:last-child]:!text-[clamp(1.375rem,2vw,2rem)]" />
            <ul className="relative grid w-[46vw] max-w-[620px] flex-1 items-center pb-[9svh]">
              {features.items.map((item) => (
                <li key={item.key} data-step className="col-start-1 row-start-1">
                  <h3 className="d1-display-xl cc-line-mask overflow-clip text-[clamp(3.25rem,6.4vw,6.25rem)] text-cafe-950">
                    <span data-step-title className="block">
                      {item.title}
                    </span>
                  </h3>
                  <p data-step-body className="mt-6 max-w-[30rem] text-[clamp(1.0625rem,1.5vw,1.375rem)] leading-[1.6]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </div>

      <Container className="d1-feature-list pt-16">
        <SectionTitle top={features.titleTop} bottom={features.titleBottom} />
        <ul className="mt-10 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {features.items.map((item, i) => (
            <li key={item.key} className={i % 2 ? 'sm:mt-20' : ''}>
              <div className="relative grid max-w-[420px] place-items-center py-4">
                <span
                  data-pop
                  aria-hidden="true"
                  className={`absolute aspect-square w-[74%] max-w-[290px] rounded-full bg-pergamino-200 ${i % 2 ? 'left-0' : 'right-0'}`}
                />
                <Img data-float asset={img.features[item.key]} className="relative h-auto w-[68%] max-w-[270px]" />
              </div>
              <h3 data-rise className="d1-display mt-5 text-[2.5rem] text-cafe-950">
                {item.title}
              </h3>
              <p data-fade className="mt-3 text-[1.0625rem] leading-[1.62]">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ── Escena 4 · Futuro: el texto se enciende palabra por palabra ─────────── */
function Future() {
  return (
    <section id="futuro" className="relative mt-16 lg:mt-20">
      <div data-band aria-hidden="true" className="absolute inset-0 origin-bottom bg-pergamino-200" />
      <Container className="relative py-16 lg:py-20">
        <h2
          data-rise
          className="d1-display-xl text-balance text-[12.4vw] text-cafe-950 sm:text-[9vw] lg:text-[min(6.4vw,7rem)]"
        >
          {future.title}
        </h2>
        <div className="mt-8 grid items-center gap-x-12 gap-y-10 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Img data-float asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[600px]" />
          </div>
          <div className="lg:col-span-6">
            <p data-words className="d1-lead text-[1.375rem] text-cafe-950 lg:text-[clamp(1.375rem,1.8vw,1.875rem)]">
              {future.body}
            </p>
            <WhatsAppLink data-fade href={future.cta.href} className="mt-8 w-full sm:w-auto">
              {future.cta.label}
            </WhatsAppLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ── Escena 5 · Video ────────────────────────────────────────────────────── */
function Video() {
  return (
    <section id="video" className="overflow-x-clip py-16 lg:py-24">
      <Container>
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 data-rise className="d1-display text-balance text-[clamp(2.5rem,5vw,4.75rem)] text-cafe-950 lg:col-span-6">
            {automate.title}
          </h2>
          <p data-fade className="text-[1.0625rem] leading-[1.68] lg:col-span-6 lg:text-[1.1875rem]">
            {automate.body}
          </p>
        </div>
        <figure data-zoom className="mx-auto mt-10 max-w-[980px] lg:mt-12">
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="aspect-video w-full overflow-hidden rounded-[28px] bg-cafe-950"
            overlayClassName="bg-cafe-950/30"
            playButton={
              <span className="grid h-20 w-20 place-items-center rounded-full bg-pergamino-200 text-cafe-950 transition-transform duration-500 ease-out group-hover:scale-125 group-active:scale-95 motion-reduce:transition-none lg:h-28 lg:w-28">
                <Play className="h-7 w-7 translate-x-[2px] fill-current lg:h-9 lg:w-9" />
              </span>
            }
          />
          <figcaption className="d1-italic mt-5 text-center text-[1.125rem] text-cafe-700 lg:text-[1.3125rem]">
            {automate.videoTitle}
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

/* ── Escena 6 · El titular acompaña a la izquierda mientras pasan las fotos ─ */
function Smart() {
  return (
    <section id="inteligente" className="relative overflow-x-clip pb-20 lg:pb-28">
      <Container className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2
            data-rise
            className="d1-smart-title d1-display-xl text-balance text-[12.4vw] text-cafe-950 sm:text-[9vw] lg:text-[min(4.8vw,4.75rem)]"
          >
            {smart.title}
          </h2>
        </div>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-7">
          {smart.items.map((item, i) => (
            <li key={item.key} data-drift={i % 2 ? 0.5 : 0.2} className={`w-full max-w-[474px] ${i % 2 ? 'sm:translate-y-12' : ''}`}>
              <figure className="group overflow-hidden rounded-[22px] bg-cafe-900 text-pergamino-100">
                <div className="aspect-[474/290] overflow-hidden">
                  <div data-inner className="h-full w-full scale-[1.08]">
                    <Img
                      asset={img.smart[item.key]}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </div>
                </div>
                <figcaption className="d1-display px-5 py-4 text-[1.5rem] xl:text-[1.75rem]">{item.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ── Escena final · Llámenos ─────────────────────────────────────────────── */
function CallUs() {
  return (
    <section id="llamanos" className="relative overflow-clip pb-20 lg:pb-20">
      {/* Mapa de Colombia del sitio original, arriba a la derecha */}
      <div
        aria-hidden="true"
        data-map
        className="absolute inset-0 hidden bg-cover bg-no-repeat mix-blend-multiply [mask-image:linear-gradient(to_left,black_36%,transparent_44%)] lg:block"
        style={{ backgroundImage: bg(img.colombiaMap), backgroundPosition: 'right top' }}
      />
      <Container className="relative lg:pt-10">
        <h2 className="d1-display max-w-[54rem] text-[clamp(1.875rem,3.6vw,3.375rem)] !leading-[1.14] text-cafe-950" data-fade>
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
        <p data-fade className="d1-italic mt-5 text-[1.25rem] text-cafe-700 lg:text-[1.5rem]">
          {callUs.note}
        </p>

        <div className="mt-10 grid items-end gap-x-12 gap-y-6 lg:mt-12 lg:grid-cols-[auto_1fr]">
          <div data-ring className="w-[150px] origin-bottom lg:w-[234px]">
            <Img asset={img.mascotPhone} className="h-auto w-full" />
          </div>
          <div className="min-w-0">
            <p className="text-[1.125rem] font-bold lg:text-[1.375rem]">{callUs.phoneLabel}</p>
            <a
              data-phone
              href={contact.phoneHref}
              className="d1-display-xl group mt-1 block w-max max-w-full whitespace-nowrap text-[12.6vw] lining-nums text-cafe-950 lg:text-[min(9.4vw,8.75rem)]"
            >
              <span data-rise className="block">
                {contact.phoneDisplay}
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block h-[3px] origin-left scale-x-0 bg-cereza-600 transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-10 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <WhatsAppLink data-fade href={callUs.cta.href} className="w-full sm:w-auto sm:self-start lg:self-auto">
            {callUs.cta.label}
          </WhatsAppLink>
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
      <Features />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </>
  )
}
