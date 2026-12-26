import { lazy, useEffect, useRef, useState } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import { PageLink } from '../../app/AppContext.jsx'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import Scene3D from '../../shared/three/Scene3D.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import roastPoster from './three/tueste.webp'
import Pricing from './parts/Pricing.jsx'
import { Container, Folio, Grain, Headline, Masked, Roll, WhatsAppLink } from './parts/ui.jsx'

const RoastScene = lazy(() => import('./three/RoastScene.jsx'))

// Las animaciones están en motion.js; aquí solo hay marcas (data-…).

const two = (n) => String(n).padStart(2, '0')

function Hero() {
  return (
    <section id="inicio" className="d2-hero relative overflow-x-clip pt-[6rem] lg:pt-[13svh]">
      {/* Grano recién tostado: arriba en pantallas angostas, detrás del título en escritorio */}
      <div data-roast className="d2-roast">
        <Scene3D scene={RoastScene} poster={roastPoster} className="relative h-full w-full" />
      </div>
      <Container className="relative">
        <p data-hero-fade className="flex items-center gap-3 text-[1.0625rem] font-bold text-pergamino-200 lg:text-[1.25rem]">
          <Grain className="h-5 w-4" />
          {hero.eyebrow}
        </p>
        <div data-hero-title>
          <Headline
            as="h1"
            text={hero.title}
            rows={3}
            className="d2-sombra mt-5 text-[10.9vw] text-cafe-50 lg:text-[min(8.6vw,14.5svh,10rem)]"
            indents={['0px', '7vw', '0px']}
            slides={[-1, 1.4, -0.6]}
          />
        </div>
        <div className="mt-9 grid gap-x-10 gap-y-8 lg:mt-[6svh] lg:grid-cols-12 lg:items-start">
          <p data-hero-fade className="max-w-[40rem] border-t border-cafe-700 pt-5 text-[1.0625rem] leading-[1.7] lg:col-span-6 lg:text-[1.125rem]">
            {hero.body}
          </p>
          <div data-hero-fade className="order-first flex flex-wrap content-start gap-3 lg:order-none lg:col-span-5 lg:col-start-8 lg:justify-end lg:border-t lg:border-cafe-700 lg:pt-5">
            <PageLink page="inicio" section={hero.ctaPrimary.section} data-iman className="d2-btn d2-btn-sun flex-1 sm:flex-none">
              <Roll>{hero.ctaPrimary.label}</Roll>
              <ArrowDown aria-hidden="true" size="1.125rem" strokeWidth={2.75} />
            </PageLink>
            <WhatsAppLink data-iman href={hero.ctaSecondary.href} className="flex-1 sm:flex-none">
              {hero.ctaSecondary.label}
            </WhatsAppLink>
          </div>
        </div>
      </Container>

      {/* La ilustración ocupa su pliego de fique y aparece con máscara */}
      <Container className="mt-14 lg:mt-24">
        <Masked className="rounded-[0.875rem]">
          <figure className="cc-claro d2-fique relative overflow-clip rounded-[0.875rem] bg-fique-300 text-cafe-950" style={{ backgroundImage: bg(img.burlap) }}>
            <div className="grid place-items-center px-4 py-10 lg:px-16 lg:py-16">
              <Img data-mask-img asset={img.heroDevices} eager className="h-auto w-full max-w-[61.25rem]" />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-cafe-950 px-5 py-5 text-cafe-50 lg:px-10">
              <p className="flex items-center gap-4">
                <span className="d2-type text-[2.25rem] text-pergamino-200 lg:text-[3rem]">
                  {hero.stat.value}
                  {hero.stat.suffix}
                </span>
                <span className="font-bold">{hero.stat.label}</span>
              </p>
              <p className="text-cafe-200">{contact.location}</p>
            </figcaption>
          </figure>
        </Masked>
      </Container>
    </section>
  )
}

/* ── Dos cintas cruzadas: aceleran e inclinan según la velocidad del scroll ─ */
function Kinetic() {
  const words = features.items.map((f) => f.title)
  const row = (solid) => (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span
            className={`d2-type whitespace-nowrap px-[2.4vw] text-[10vw] !leading-[1.5] lg:text-[5.6vw] ${i % 2 ? 'd2-thin' : ''} ${
              solid ? '' : i % 2 ? 'd2-outline' : 'text-pergamino-200'
            }`}
          >
            {w}
          </span>
          <Grain className={`h-[5vw] w-[3.8vw] rotate-[24deg] lg:h-[2.8vw] lg:w-[2.1vw] ${solid ? '' : 'text-cafe-400'}`} />
        </span>
      ))}
    </div>
  )
  return (
    // La caja se inclina con el scroll: el recorte va fuera para que no ensanche la página
    <div aria-hidden="true" className="overflow-x-clip">
      <div data-kinetic className="overflow-clip py-20 lg:py-32">
        {[0, 1].map((r) => (
          <div key={r} className={r ? 'd2-cinta d2-cinta-noche' : 'd2-cinta d2-cinta-miel'}>
            <div data-belt={r ? -1 : 1} className="flex w-max">
              {row(!r)}
              {row(!r)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Índice: la foto queda fija y cambia con la fila que se está leyendo ──── */
function Features() {
  const [active, setActive] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index)))
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    list.current.querySelectorAll('[data-index]').forEach((row) => watcher.observe(row))
    return () => watcher.disconnect()
  }, [])

  return (
    <section id="caracteristicas" className="d2-s-brasa relative py-20 lg:py-32">
      <Container>
        <Folio n="01" className="mb-8 text-pergamino-200">
          Lo que hace
        </Folio>
        <h2 className="d2-type text-[7.4vw] text-cafe-50 lg:text-[min(5.6vw,6rem)]">
          <span data-lines className="d2-thin block">
            {features.titleTop}
          </span>
          <span data-lines className="block text-pergamino-200">
            {features.titleBottom}
          </span>
        </h2>

        <div className="mt-12 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-x-14">
          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
            <div className="d2-placa d2-visor overflow-clip rounded-[0.875rem]">
              {features.items.map((item, i) => (
                <div key={item.key} data-on={i === active} className="d2-foto absolute inset-0 grid place-items-center p-8">
                  <Img asset={img.features[item.key]} alt="" className="h-full w-full object-contain" />
                </div>
              ))}
              <p className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-cafe-950 px-6 py-4 font-bold text-cafe-50">
                <span>{features.items[active].title}</span>
                <span className="tabular-nums text-pergamino-200">
                  {two(active + 1)} / {two(features.items.length)}
                </span>
              </p>
            </div>
          </div>

          <ul ref={list} className="lg:col-span-7">
            {features.items.map((item, i) => (
              <li key={item.key} data-index={i} data-on={i === active} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} className="d2-row">
                <div data-rule className="h-px origin-left bg-cafe-700" />
                <div className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-4 py-8 lg:grid-cols-[4.5rem_1fr] lg:items-start lg:py-14">
                  <span aria-hidden="true" className="d2-type d2-row-num hidden text-[1rem] tabular-nums lg:block lg:pt-4">
                    {two(i + 1)}
                  </span>
                  <h3 className="min-w-0">
                    <span className="cc-line-mask block overflow-clip">
                      <span data-line className="block">
                        <span className="d2-row-title d2-type block text-[7.4vw] sm:text-[2.75rem] lg:text-[clamp(2.25rem,3.6vw,4rem)]">{item.title}</span>
                      </span>
                    </span>
                  </h3>
                  <div className="d2-placa w-[26vw] max-w-[10.625rem] rounded-[0.625rem] p-2 lg:hidden">
                    <Img asset={img.features[item.key]} alt="" className="aspect-square h-auto w-full object-contain" />
                  </div>
                  <p className="col-span-2 max-w-[34rem] text-[1.0625rem] leading-[1.75] lg:col-span-1 lg:col-start-2">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" className="relative overflow-x-clip py-24 lg:py-40">
      <Container>
        <Folio n="03" className="mb-8 text-pergamino-200">
          Más productividad
        </Folio>
        <Headline
          text={future.title}
          rows={3}
          className="text-[9.3vw] text-cafe-50 lg:text-[min(7.4vw,8.25rem)]"
          indents={['0px', '14vw', '4vw']}
          slides={[0.8, -1.2, 1]}
        />
        <div className="mt-14 grid gap-x-14 gap-y-12 lg:mt-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Masked className="d2-placa rounded-[0.875rem]">
              <div className="p-5 lg:px-12 lg:py-10">
                <Img data-mask-img asset={img.mascotDashboard} className="mx-auto h-auto w-full max-w-[40rem]" />
              </div>
            </Masked>
          </div>
          <div className="lg:col-span-5">
            <p className="flex items-end gap-5 border-b border-cafe-700 pb-6">
              <span className="d2-type whitespace-nowrap text-[5.5rem] !leading-[0.85] text-pergamino-200 lg:text-[min(8.5rem,9vw)]">
                {future.stat.prefix}
                <span data-count={future.stat.value} className="tabular-nums">
                  {future.stat.value}
                </span>
              </span>
              <span className="max-w-[11rem] pb-1 font-bold leading-snug text-cafe-50">{future.stat.label}</span>
            </p>
            <p data-lines className="mt-7 text-[1.0625rem] leading-[1.8] lg:text-[1.125rem]">
              {future.body}
            </p>
            <WhatsAppLink data-fade href={future.cta.href} className="mt-9 w-full sm:w-auto">
              {future.cta.label}
            </WhatsAppLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

// El texto se reparte: la primera frase abre y las demás van numeradas.
const [LEAD, ...STEPS] = automate.body.split(/(?<=\.)\s+/)

function Video() {
  return (
    <section id="video" className="d2-s-brasa relative overflow-x-clip py-24 lg:py-40">
      <Container>
        <Folio n="04" className="mb-8 text-pergamino-200">
          Del ingreso a la liquidación
        </Folio>
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Headline text={automate.title} rows={3} className="text-[8.9vw] text-cafe-50 lg:text-[min(5.4vw,6rem)]" thinFirst={false} slides={[-0.3, 0.4, -0.2]} />
          </div>
          <p data-lines className="text-[1.125rem] leading-[1.75] text-cafe-50 lg:col-span-4">
            {LEAD}
          </p>
        </div>

        <figure className="mt-12 lg:mt-20">
          <div data-zoom>
            <Masked className="rounded-[0.875rem]">
              <VideoEmbed
                id={automate.youtubeId}
                title={automate.videoTitle}
                className="aspect-video w-full overflow-hidden rounded-[0.875rem] bg-cafe-900"
                overlayClassName="d2-velo"
                playButton={
                  <span className="d2-play">
                    <Play aria-hidden="true" className="h-7 w-7 translate-x-[0.125rem] fill-current lg:h-9 lg:w-9" />
                  </span>
                }
              />
            </Masked>
          </div>
          <figcaption className="mt-4 text-cafe-300">{automate.videoTitle}</figcaption>
        </figure>

        {STEPS.length ? (
          <ol className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] lg:mt-20">
            {STEPS.map((step, i) => (
              <li key={step} data-fade>
                <div className="mb-5 flex items-center gap-4 text-pergamino-200">
                  <span aria-hidden="true" className="d2-type d2-thin text-[2.5rem]">
                    {two(i + 1)}
                  </span>
                  <span aria-hidden="true" data-rule className="h-px flex-1 origin-left bg-cafe-600" />
                </div>
                <p className="leading-[1.75]">{step}</p>
              </li>
            ))}
          </ol>
        ) : null}
      </Container>
    </section>
  )
}

/* ── Galería: en escritorio avanza de lado mientras se baja ──────────────── */
function Smart() {
  return (
    <section id="inteligente" data-galeria className="d2-s-caoba relative">
      <div className="d2-galeria-marco overflow-x-clip py-24 lg:py-28">
        <Container>
          <Folio n="05" className="mb-6 text-pergamino-200">
            De un vistazo
          </Folio>
          <Headline text={smart.title} rows={2} className="text-[6.3vw] text-pergamino-200 lg:text-[min(4.6vw,8svh,5.25rem)]" indents={['0px', '9vw']} />
        </Container>
        <Container className="mt-12 lg:mt-[6svh]">
          <div data-pista className="d2-pista">
            {smart.items.map((item, i) => (
              <figure key={item.key} className="d2-lamina">
                <div className="aspect-[474/273] overflow-clip rounded-[0.875rem]">
                  <Img asset={img.smart[item.key]} className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-cafe-600 pt-4">
                  <span className={`d2-type text-[clamp(1.375rem,6vw,2rem)] text-cafe-50 sm:text-[clamp(1.25rem,2.4vw,2.25rem)] ${i % 2 ? '' : 'd2-thin'}`}>{item.title}</span>
                  <span aria-hidden="true" className="d2-type text-[0.875rem] tabular-nums text-pergamino-200">
                    {two(i + 1)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div aria-hidden="true" className="d2-pista-barra mt-10">
            <span data-pista-barra />
          </div>
        </Container>
      </div>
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
        <Folio n="06" className="mb-10 text-pergamino-200">
          Atención al cliente
        </Folio>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
          <h2 data-lines className="d2-type text-[1.75rem] !font-[300] !leading-[1.28] text-cafe-50 sm:text-[2.25rem] lg:col-span-9 lg:text-[min(3.6vw,4rem)]">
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
            <Masked asset={img.mascotPhone} className="w-[10.625rem] lg:w-[14.625rem]" imgClassName="h-auto w-full" />
          </div>
        </div>

        <div className="mt-14 border-y border-cafe-700 py-8 lg:mt-20 lg:py-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
            <p className="text-[1.25rem] font-bold text-pergamino-200">{callUs.phoneLabel}</p>
            <p>
              {callUs.note} <span className="text-cafe-300">{contact.hours}</span>
            </p>
          </div>
          <a
            data-phone
            href={contact.phoneHref}
            aria-label={contact.phoneDisplay}
            className="d2-type mt-4 block whitespace-nowrap py-2 text-[7.8vw] text-cafe-50 transition-colors hover:text-pergamino-200 lg:mt-6 lg:text-[min(8.5vw,calc((100vw-7.5rem)/10.8))] min-[1680px]:text-[8.8rem]"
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
          <Img data-fade asset={img.coffeeStages} className="h-auto w-full max-w-[38.75rem]" />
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
