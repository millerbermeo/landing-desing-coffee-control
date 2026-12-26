import { lazy } from 'react'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import cherryPoster from './three/cereza.webp'
import Pricing from './parts/Pricing.jsx'
import { Chapter, Container, CopyButton, SectionTitle, WhatsAppLink } from './parts/ui.jsx'

const CherryScene = lazy(() => import('./three/CherryScene.jsx'))
const BeansScene = lazy(() => import('./three/BeansScene.jsx'))

// Momentos de la maduración que se nombran junto a la cereza.
const STAGES = ['Verde', 'Pintón', 'Madura', 'Tostado']

// Palabras clave de cada característica, sacadas de su propio texto.
const TAGS = {
  inventarios: ['Compras digitales', 'Tiempo real', 'Desde cualquier lugar'],
  trazabilidad: ['Costos', 'Movimientos', 'Pruebas de calidad'],
  liquidacion: ['Precio por línea', 'Factor', 'Bonificaciones y descuentos'],
  cafeteros: ['Fincas', 'Sellos de calidad', 'Cupo en kilos'],
  transformacion: ['Mermas', 'Inventarios', 'Gastos de patios'],
  ventas: ['Ponderados', 'Anuncios a clientes', 'Líneas'],
}

// El recorrido que cuenta el texto del video.
const FLOW = [
  { title: 'Ingreso y destare', body: 'Tulas y costales descontados al instante.' },
  { title: 'Análisis de factor', body: 'Se genera de forma digital.' },
  { title: 'Laboratorio y taza', body: 'El catador pone las notas y el puntaje sale solo.' },
  { title: 'Liquidación', body: 'Con el factor y las variables de precios.' },
]

const SMART_BODY = {
  inventarios: 'El estado de tu inventario en tiempo real, desde cualquier lugar.',
  analitica: 'Más de 20 reportes para decidir con datos.',
  organizacion: 'Toda la información ordenada en un solo lugar.',
  trazabilidad: 'Cada lote, desde la compra hasta la venta.',
}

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
        <div data-beans className="d1-hero-beans pointer-events-none absolute inset-0">
          <Scene3D scene={BeansScene} className="absolute inset-0" />
        </div>
        <Container className="relative grid items-center gap-x-10 pb-4 pt-[8.25rem] lg:h-full lg:grid-cols-12 lg:pb-[5.25rem] lg:pt-[8vw]">
          <div className="relative z-20 lg:col-span-5">
            <div data-hero-head className="lg:w-max" style={{ transformOrigin: '0 0' }}>
              <p data-hero-eyebrow className="d1-italic text-[1.375rem] text-cafe-600 lg:w-max lg:text-[clamp(1rem,1.6vw,1.5rem)]">
                {hero.eyebrow}
              </p>
              <h1 className="d1-display-xl mt-2 text-[12vw] text-cafe-950 sm:text-[11vw] lg:mt-1 lg:text-[min(4.7vw,4.75rem)]">
                {twoLines(hero.title).map((line) => (
                  <span key={line} className="cc-line-mask block overflow-clip">
                    <span data-hero-line className="block lg:w-max lg:whitespace-nowrap">
                      {line}{' '}
                    </span>
                  </span>
                ))}
              </h1>
            </div>
            <p data-hero-body className="mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.65] lg:text-[clamp(1rem,1.25vw,1.1875rem)]">
              {hero.body}
            </p>
            <div data-hero-cta className="d1-hero-cta mt-8 flex flex-wrap gap-3 lg:mt-7 lg:w-max">
              <PageLink page="inicio" section={hero.ctaPrimary.section} className="d1-btn d1-btn-ink flex-1 sm:flex-none">
                {hero.ctaPrimary.label}
                <ArrowDown aria-hidden="true" size="1.125rem" strokeWidth={2.5} />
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
              className="mx-auto h-auto w-full max-w-[40rem] lg:max-w-[min(100%,calc((100svh-4.25rem)*1.05))]"
            />
          </div>
        </Container>
        {/* La cereza cuelga de la guirnalda y madura con el scroll */}
        <div data-cherry className="d1-cherry pointer-events-none absolute z-10">
          <div data-cherry-in className="h-full">
            <Scene3D scene={CherryScene} poster={cherryPoster} className="relative h-full w-full" />
          </div>
          {/* Solo en la portada fija: cuenta qué le pasa a la cereza */}
          <div data-gauge aria-hidden="true" className="d1-gauge">
            <ol>
              {STAGES.map((stage, i) => (
                <li key={stage} data-gauge-stage className={i ? '' : 'is-on'}>
                  {stage}
                </li>
              ))}
            </ol>
            <p>Desliza y mírala madurar</p>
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
              className="block h-[min(31vw,54svh,33.75rem)] w-[min(31vw,54svh,33.75rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pergamino-200"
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

          <Container className="relative flex h-full flex-col justify-center gap-[clamp(1.25rem,4.5svh,3.5rem)] pb-[4svh] pt-[5svh]">
            <header className="w-[46vw] max-w-[38.75rem]">
              <Chapter n="1">El día a día</Chapter>
              <h2 className="mt-3 text-cafe-950">
                <span className="d1-display block text-[clamp(1.75rem,2.9vw,2.75rem)]">{features.titleTop}</span>
                <span className="d1-italic block text-[clamp(1.25rem,1.9vw,1.75rem)] text-cafe-600">{features.titleBottom}</span>
              </h2>
            </header>

            <ul className="relative grid w-[46vw] max-w-[38.75rem] items-center">
              {features.items.map((item, i) => (
                <li key={item.key} data-step className="col-start-1 row-start-1">
                  <p data-step-num aria-hidden="true" className="d1-num">
                    {String(i + 1).padStart(2, '0')}
                    <span> / {String(features.items.length).padStart(2, '0')}</span>
                  </p>
                  <h3 className="d1-display-xl cc-line-mask mt-2 overflow-clip pb-[0.08em] text-[clamp(3rem,min(6.2vw,11svh),6rem)] text-cafe-950">
                    <span data-step-title className="block">
                      {item.title}
                    </span>
                  </h3>
                  <div data-step-body>
                    <p className="d1-lead mt-4 max-w-[32rem] text-[clamp(1.125rem,1.6vw,1.5rem)] text-cafe-800">{item.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {TAGS[item.key].map((tag) => (
                        <li key={tag} className="d1-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

            <ol className="d1-index relative w-[46vw] max-w-[38.75rem]" aria-label="Ir a una característica">
              {features.items.map((item, i) => (
                <li key={item.key}>
                  <button type="button" data-index={i} aria-current={i ? undefined : 'step'}>
                    <span aria-hidden="true" className="d1-index-line">
                      <span data-index-fill />
                    </span>
                    {item.title}
                  </button>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </div>

      <Container className="d1-feature-list pt-16">
        <Chapter n="1" className="mb-4">El día a día</Chapter>
        <SectionTitle top={features.titleTop} bottom={features.titleBottom} />
        <ul className="mt-10 grid gap-x-12 gap-y-14 sm:grid-cols-2">
          {features.items.map((item, i) => (
            <li key={item.key} className={i % 2 ? 'sm:mt-20' : ''}>
              <div className="relative grid max-w-[26.25rem] place-items-center py-4">
                <span
                  data-pop
                  aria-hidden="true"
                  className={`absolute aspect-square w-[74%] max-w-[18.125rem] rounded-full bg-pergamino-200 ${i % 2 ? 'left-0' : 'right-0'}`}
                />
                <Img data-float asset={img.features[item.key]} className="relative h-auto w-[68%] max-w-[16.875rem]" />
              </div>
              <p aria-hidden="true" className="d1-num mt-4">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 data-rise className="d1-display mt-1 text-[2.5rem] text-cafe-950">
                {item.title}
              </h3>
              <p data-fade className="mt-3 text-[1.0625rem] leading-[1.62]">
                {item.body}
              </p>
              <ul data-fade className="mt-4 flex flex-wrap gap-2">
                {TAGS[item.key].map((tag) => (
                  <li key={tag} className="d1-tag">
                    {tag}
                  </li>
                ))}
              </ul>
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
    <section id="futuro" className="relative mt-[var(--sec)]">
      <div data-band aria-hidden="true" className="d1-band absolute inset-0 origin-bottom" />
      <Container className="d1-sec relative">
        <Chapter n="3">Lo que viene</Chapter>
        <h2 data-rise className="d1-display-xl mt-5 max-w-[15ch] text-balance text-[12vw] text-cafe-950 sm:text-[8.5vw] lg:text-[min(6.2vw,6.5rem)]">
          {future.title}
        </h2>
        <div className="mt-10 grid items-center gap-x-16 gap-y-10 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Img data-float asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[35rem]" />
          </div>
          <div className="lg:col-span-6">
            <p data-words className="d1-lead text-[1.3125rem] text-cafe-950 lg:text-[clamp(1.3125rem,1.65vw,1.6875rem)]">
              {future.body}
            </p>
            <p data-fade className="mt-8 flex items-center gap-5 border-t border-cafe-900/20 pt-6">
              <span className="d1-display-xl text-[4.5rem] lining-nums tabular-nums text-cafe-950 lg:text-[6rem]">
                {future.stat.prefix}
                <span data-count>{future.stat.value}</span>
              </span>
              <span className="d1-italic max-w-[12rem] text-[1.25rem] leading-[1.25] text-cafe-800 lg:text-[1.5rem]">{future.stat.label}</span>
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

/* ── Escena 5 · Video: la sala a media luz ───────────────────────────────── */
function Video() {
  return (
    <section id="video" className="d1-sec overflow-x-clip">
      <div className="px-3 lg:px-4">
        <div className="d1-night cc-oscuro rounded-[1.75rem] py-14 text-claro lg:rounded-[2.5rem] lg:py-24">
          <Container>
            <Chapter n="4">En acción</Chapter>
            <div className="mt-5 grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
              <h2 data-rise className="d1-display text-balance text-[clamp(2.375rem,4.6vw,4.25rem)] text-pergamino-100 lg:col-span-6">
                {automate.title}
              </h2>
              <p data-fade className="text-[1.0625rem] leading-[1.75] text-claro-2 lg:col-span-6 lg:text-[1.125rem]">
                {automate.body}
              </p>
            </div>
            <figure data-zoom className="mx-auto mt-10 max-w-[65rem] lg:mt-14">
              <VideoEmbed
                id={automate.youtubeId}
                title={automate.videoTitle}
                className="d1-screen aspect-video w-full overflow-hidden rounded-[1.25rem] bg-cafe-900 lg:rounded-[1.75rem]"
                posterClassName="sepia-[.35]"
                overlayClassName="bg-gradient-to-t from-cafe-950/80 via-cafe-900/35 to-cafe-900/20"
                playButton={
                  <span className="d1-play grid h-20 w-20 place-items-center rounded-full bg-pergamino-200 text-cafe-950 transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none lg:h-28 lg:w-28">
                    <Play className="h-7 w-7 translate-x-[0.125rem] fill-current lg:h-9 lg:w-9" />
                  </span>
                }
              />
              <figcaption className="d1-italic mt-5 text-center text-[1.125rem] text-claro-2 lg:text-[1.3125rem]">
                {automate.videoTitle}
              </figcaption>
            </figure>
            <ol className="mx-auto mt-10 grid max-w-[65rem] gap-x-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {FLOW.map((step, i) => (
                <li key={step.title} data-fade>
                  <div className="d1-flow">
                    <span aria-hidden="true" className="d1-num !text-pergamino-200">
                      {i + 1}
                    </span>
                    <h3 className="d1-display mt-2 text-[1.375rem] text-pergamino-100">{step.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-claro-2">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </div>
    </section>
  )
}

/* ── Escena 6 · El titular acompaña a la izquierda mientras pasan las fotos ─ */
function Smart() {
  return (
    <section id="inteligente" className="relative overflow-x-clip pb-[var(--sec)]">
      <Container className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="d1-smart-title">
            <Chapter n="5">Tu empresa</Chapter>
            <h2 data-rise className="d1-display-xl mt-5 text-balance text-[12vw] text-cafe-950 sm:text-[8.5vw] lg:text-[min(4.8vw,4.75rem)]">
              {smart.title}
            </h2>
            <p data-fade className="mt-6 max-w-[26rem] text-[1.0625rem] leading-[1.7] lg:text-[1.1875rem]">
              Lo que compras, procesas y vendes queda en un mismo sistema, listo para consultarlo cuando lo necesites.
            </p>
            <PageLink data-fade page="inicio" section="precios" className="d1-btn d1-btn-line mt-7">
              Ver los planes
              <ArrowUpRight aria-hidden="true" size="1.125rem" strokeWidth={2.5} />
            </PageLink>
          </div>
        </div>
        <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:pb-12 lg:col-span-7">
          {smart.items.map((item, i) => (
            <li key={item.key} data-drift={i % 2 ? 0.5 : 0.2} className={`w-full ${i % 2 ? 'sm:translate-y-12' : ''}`}>
              <figure data-tilt className="d1-card group h-full overflow-hidden rounded-[1.5rem] bg-cafe-900 text-pergamino-100">
                <div className="aspect-[474/340] overflow-hidden">
                  <div data-inner className="h-full w-full scale-[1.08]">
                    <Img
                      asset={img.smart[item.key]}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
                    />
                  </div>
                </div>
                <figcaption className="px-6 pb-6 pt-5">
                  <span className="d1-display block text-[1.625rem]">{item.title}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-[1.55] text-claro-2">{SMART_BODY[item.key]}</span>
                </figcaption>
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
    <section id="llamanos" className="relative overflow-clip pb-[var(--sec)]">
      {/* Mapa de Colombia del sitio original, arriba a la derecha */}
      <div
        aria-hidden="true"
        data-map
        className="absolute inset-0 hidden bg-cover bg-no-repeat mix-blend-multiply [mask-image:linear-gradient(to_left,black_34%,transparent_42%)] lg:block"
        style={{ backgroundImage: bg(img.colombiaMap), backgroundPosition: 'right top' }}
      />
      <Container className="relative">
        <Chapter n="6">Hablemos</Chapter>
        <h2 className="d1-display mt-5 max-w-[50rem] text-[clamp(1.875rem,3.4vw,3.125rem)] !leading-[1.18] text-cafe-950" data-fade>
          {callUs.parts.map((part, i) =>
            part.highlight ? (
              <span key={i} className="d1-italic text-hoja-700">
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </h2>
        <p data-fade className="d1-italic mt-5 text-[1.25rem] text-cafe-700 lg:text-[1.375rem]">
          {callUs.note}
        </p>

        <div className="d1-phone mt-10 grid items-end gap-x-10 gap-y-6 rounded-[2rem] p-6 sm:p-9 lg:mt-14 lg:grid-cols-[auto_1fr] lg:px-14 lg:py-10">
          <div data-ring className="w-[8.125rem] origin-bottom lg:w-[13.125rem]">
            <Img asset={img.mascotPhone} className="h-auto w-full" />
          </div>
          <div className="min-w-0">
            <p className="text-[1.125rem] font-extrabold text-cafe-800 lg:text-[1.25rem]">{callUs.phoneLabel}</p>
            <a
              data-phone
              href={contact.phoneHref}
              className="d1-display-xl group mt-1 block w-max max-w-full whitespace-nowrap text-[10.4vw] lining-nums text-cafe-950 sm:text-[9vw] lg:text-[min(7.4vw,6.75rem)]"
            >
              <span data-rise className="block">
                {contact.phoneDisplay}
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block h-[0.1875rem] origin-left scale-x-0 bg-cereza-600 transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <WhatsAppLink href={callUs.cta.href} className="w-full sm:w-auto">
                {callUs.cta.label}
              </WhatsAppLink>
              <CopyButton value={contact.phoneDisplay} label="Copiar número" className="w-full sm:w-auto" />
            </div>
          </div>
        </div>
        <Img data-fade asset={img.coffeeStages} className="mx-auto mt-12 h-auto w-full max-w-[38.75rem] mix-blend-multiply lg:mt-16" />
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
