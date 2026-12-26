import { Play } from 'lucide-react'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import Pricing from './parts/Pricing.jsx'
import { Button, Container, CopyButton, Count, Kicker, StillBean } from './parts/ui.jsx'

// El recorrido que resume la cifra: del ingreso al despacho.
const STAGES = ['Ingreso', 'Análisis', 'Laboratorio', 'Liquidación', 'Venta', 'Despacho']

// Datos concretos de cada módulo (todos existen hoy en el sistema).
const FACTS = {
  inventarios: ['Peso neto al instante', 'Tulas y costales', 'Traslados entre bodegas'],
  trazabilidad: ['Kardex de cada ingreso', 'Costos y movimientos', 'Pruebas de calidad'],
  liquidacion: ['Precio base por línea', 'Ajuste por factor', 'Descuentos y retención'],
  cafeteros: ['Perfil e historial', 'Fincas', 'Cupo en kilos'],
  transformacion: ['De verde a seco', 'De seco a excelso', 'Gastos de patios'],
  ventas: ['Factor promedio', 'Compra ponderada', 'Despachos por partes'],
}

const NOTES = {
  inventarios: 'Cuánto café hay, en qué bodega y de qué línea.',
  analitica: 'Reportes al momento para decidir con datos.',
  organizacion: 'La operación reunida en un solo lugar.',
  trazabilidad: 'Cada lote, desde la compra hasta la venta.',
}

const two = (n) => String(n).padStart(2, '0')


/* Una línea, dos botones juntos, una imagen. Un grano rueda por debajo del titular. */
function Hero() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center px-6 pb-16 pt-[6.5rem] text-center sm:px-10 lg:pb-6 lg:pt-[6rem]">
      <p data-hero-fade className="d5-eyebrow">
        {hero.eyebrow}
      </p>
      <h1 data-hero-title className="d5-type d5-hero-title mt-4 text-[14.5vw] sm:text-[11vw] lg:whitespace-nowrap lg:text-[min(6.3vw,8rem)]">
        {hero.title}
      </h1>
      <div aria-hidden="true" data-hero-route className="relative mt-7 w-full max-w-[75rem] xl:max-w-[min(75rem,calc(100%-5.5rem))] overflow-hidden py-3 lg:mt-6">
        <div data-hero-dots className="d5-dots-x w-full" />
        <StillBean />
      </div>
      <div data-hero-fade className="mt-5 flex w-full flex-wrap justify-center gap-3 lg:mt-3">
        <Button page="inicio" section={hero.ctaPrimary.section} wrapClassName="flex-1 sm:flex-none">
          {hero.ctaPrimary.label}
        </Button>
        <Button whatsapp href={hero.ctaSecondary.href} wrapClassName="flex-1 sm:flex-none">
          {hero.ctaSecondary.label}
        </Button>
      </div>
      <div data-hero-art className="mt-8 flex w-full flex-1 items-center lg:mt-4">
        <Img asset={img.heroDevices} eager className="mx-auto h-auto w-full max-w-[38.75rem] lg:h-[min(calc(100svh-26.5rem),40vw,45.625rem)] lg:w-auto lg:max-w-none" />
      </div>
    </div>
  )
}

/* La cifra llega a 100 mientras se encienden las seis etapas del recorrido */
function Hundred() {
  const [lead, ...rest] = hero.body.split(/(?<=\.) /)
  return (
    <Container className="flex flex-col justify-center py-24 lg:min-h-[100svh] lg:py-20">
      <Count stat={hero.stat} className="-ml-[0.04em] text-[34vw] lg:text-[min(25vw,42svh)]" labelClassName="text-[1.5rem] lg:max-w-[7em] lg:text-[clamp(1.5rem,2.3vw,2.5rem)]" />
      <ol data-stages aria-label="Recorrido del café en el sistema" className="d5-stages mt-12 lg:mt-[6svh]">
        {STAGES.map((stage) => (
          <li key={stage} data-on="true">
            {stage}
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-x-16 gap-y-6 lg:mt-[7svh] lg:grid-cols-12">
        <p data-words className="d5-lead lg:col-span-7">
          {lead}
        </p>
        <p data-fade className="max-w-[34rem] text-[1.0625rem] leading-[1.7] text-cafe-700 lg:col-span-4 lg:col-start-9 lg:pt-2">
          {rest.join(' ')}
        </p>
      </div>
    </Container>
  )
}

function Tour() {
  return (
    <section id="caracteristicas" className="d5-tour">
      <div className="flex flex-col py-24 lg:py-0 lg:pt-[5svh]">
        <Container>
          <h2 data-rise className="d5-type text-[10.5vw] sm:text-[4rem] lg:text-[min(2.8vw,2.75rem)]">
            {features.titleTop} <span className="text-cereza-600">{features.titleBottom}</span>
          </h2>
        </Container>
        <Container className="mt-14 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
          <ul className="d5-panels w-full gap-x-16 gap-y-16 sm:grid sm:grid-cols-2 [&>li+li]:mt-16 sm:[&>li+li]:mt-0">
            {features.items.map((item, i) => (
              <li key={item.key} data-panel className="d5-panel">
                <div data-panel-img>
                  <Img asset={img.features[item.key]} className="h-auto w-full max-w-[28.75rem] lg:max-w-[39.25rem]" />
                </div>
                <div>
                  <p data-panel-index aria-hidden="true" className="d5-index mt-8">
                    <b>{two(i + 1)}</b> / {two(features.items.length)}
                  </p>
                  <h3 data-panel-title className="d5-type mt-3 text-[2.75rem]">
                    {item.title}
                  </h3>
                  <p data-panel-body className="mt-4 max-w-[30rem] text-[1.125rem] text-cafe-700">
                    {item.body}
                  </p>
                  <ul data-panel-facts className="d5-facts">
                    {FACTS[item.key].map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Container>
        <Container className="d5-stops pb-[4rem]">
          <div data-tour-line className="relative">
            <span aria-hidden="true" className="d5-dots-x absolute left-0 top-[1.25rem] w-[calc(100%*5/6)]" />
            <span aria-hidden="true" data-tour-fill className="d5-fill" />
            <ol className="relative grid grid-cols-6">
              {features.items.map((item) => (
                <li key={item.key}>
                  <button type="button" data-stop className="d5-stop block w-full text-left">
                    <span className="block py-[1.0625rem]">
                      <span className="block h-[0.625rem] w-[0.625rem] rounded-full bg-cereza-600 ring-[0.375rem] ring-fondo-ruta" />
                    </span>
                    <span className="d5-stop-label block text-[1.0625rem] font-semibold">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  )
}

function Future() {
  return (
    <section id="futuro" className="flex items-center py-24 lg:min-h-[100svh] lg:py-20">
      <Container className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1" data-soft>
          <Img asset={img.mascotDashboard} className="h-auto w-full" />
        </div>
        <div className="order-1 lg:order-2">
          <Kicker>Para crecer</Kicker>
          <h2 data-rise className="d5-type mt-5 text-[11vw] sm:text-[4rem] lg:text-[min(4.4vw,4.75rem)]">
            {future.title}
          </h2>
          <Count stat={future.stat} className="mt-8 -ml-[0.04em] text-[30vw] sm:text-[13rem] lg:text-[min(16vw,28svh)]" labelClassName="max-w-[7em] text-[1.25rem] lg:text-[clamp(1.25rem,1.7vw,1.875rem)]" />
          <p data-fade className="mt-9 max-w-[36rem] text-[1.125rem] leading-[1.7] text-cafe-700">
            {future.body}
          </p>
          <div data-fade className="mt-8">
            <Button whatsapp href={future.cta.href} wrapClassName="w-full sm:w-auto">
              {future.cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Film() {
  return (
    <section id="video" className="py-24 lg:py-32">
      <Container>
        <Kicker className="mb-5">En video</Kicker>
      </Container>
      <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:col-span-7 lg:text-[min(5vw,5.25rem)]">
          {automate.title}
        </h2>
        <p data-fade className="text-[1.125rem] leading-[1.7] text-cafe-700 lg:col-span-5 lg:pt-2">
          {automate.body}
        </p>
      </Container>
      <Container className="mt-14 lg:mt-20">
        <figure data-film className="mx-auto max-w-[80rem]">
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="d5-video aspect-video w-full overflow-hidden rounded-[1.25rem] bg-cafe-100 lg:rounded-[2rem]"
            posterClassName="mix-blend-multiply"
            overlayClassName="d5-video-veil"
            playButton={
              <span className="d5-play">
                <Play aria-hidden="true" className="h-7 w-7 translate-x-[0.125rem] fill-current lg:h-9 lg:w-9" />
              </span>
            }
          />
          <figcaption className="mt-5 text-cafe-700">{automate.videoTitle}</figcaption>
        </figure>
      </Container>
    </section>
  )
}

const DRIFT = [
  { '--y': '8%', '--l': 'max(3.5vw, 50vw - 56.25rem)' },
  { '--y': '25%', '--r': 'max(6vw, 50vw - 53.75rem)' },
  { '--y': '50%', '--l': 'max(6vw, 50vw - 53.75rem)' },
  { '--y': '68%', '--r': 'max(4.5vw, 50vw - 56.25rem)' },
]

/* El titular se queda quieto en el centro y las fotos pasan a los lados. La
   última sigue a la vista cuando termina la sección */
function Smart() {
  return (
    <section id="inteligente" className="d5-drift relative py-24 lg:py-0">
      <div className="d5-drift-title flex flex-col items-start justify-center gap-5 px-6 sm:px-10 lg:items-center lg:py-24">
        <Kicker>Su operación, a la vista</Kicker>
        <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:max-w-[34vw] lg:text-center lg:text-[min(4.6vw,5.75rem)]">
          {smart.title}
        </h2>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-12 px-6 sm:grid-cols-2 sm:px-10 lg:mx-auto lg:mt-0 lg:max-w-[72.5rem]">
        {smart.items.map((item, i) => (
          <li key={item.key} data-drift={i} style={DRIFT[i]} className={`group ${i % 2 ? 'ml-10 sm:ml-0 sm:mt-16' : 'mr-10 sm:mr-0'}`}>
            <figure>
              <div className="d5-photo overflow-hidden rounded-[1.125rem]">
                <Img
                  asset={img.smart[item.key]}
                  className="aspect-[474/300] h-auto w-full object-cover transition-transform duration-700 [transition-timing-function:var(--out)] group-hover:scale-[1.06]"
                />
              </div>
              <figcaption className="d5-caption">
                <span className="d5-type block text-[1.75rem]">{item.title}</span>
                <span className="mt-2 block text-[1rem] leading-[1.5] text-cafe-700">{NOTES[item.key]}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" className="flex items-center py-24 lg:py-14">
      <Container className="lg:text-center">
        <Kicker className="mb-7 lg:justify-center">Hablemos</Kicker>
        <h2 data-rise className="d5-type mx-auto max-w-[24em] text-[8.4vw] !leading-[1.1] !tracking-[-0.035em] sm:text-[2.75rem] lg:text-[min(3.1vw,3.25rem)]">
          {callUs.parts.map((part, i) =>
            part.highlight ? (
              <span key={i} className="text-cereza-600">
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </h2>
        <div data-fade className="mt-14 lg:mt-[4svh]">
          <Img asset={img.mascotPhone} className="h-auto w-[8.125rem] lg:mx-auto lg:w-[9.375rem]" />
          <p className="mt-6 text-[1.125rem] font-semibold">{callUs.phoneLabel}</p>
        </div>
        <a data-phone href={contact.phoneHref} aria-label={contact.phoneDisplay} className="d5-num mt-5 block w-max py-2 !tracking-[-0.045em] text-[10.8vw] transition-colors duration-300 hover:text-cereza-600 lg:mx-auto lg:text-[min(10.8vw,11rem)]">
          {[...contact.phoneDisplay].map((c, i) => (
            <span key={i} aria-hidden="true" data-digit className="inline-block whitespace-pre">
              {c}
            </span>
          ))}
        </a>
        <div data-fade className="mt-6 lg:flex lg:justify-center">
          <CopyButton value={contact.phoneDisplay} label="Copiar número" />
        </div>
        <div data-fade className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center lg:mt-[6svh] lg:justify-center lg:gap-10">
          <Button whatsapp href={callUs.cta.href} wrapClassName="w-full sm:w-auto">
            {callUs.cta.label}
          </Button>
          <p className="font-medium text-cafe-700">
            {callUs.note}
            <span className="block text-[0.9375rem] font-normal">{contact.hours}</span>
          </p>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <section id="inicio">
        <Hero />
        <Hundred />
      </section>
      <Tour />
      <Pricing />
      <Future />
      <Film />
      <Smart />
      <CallUs />
      <Container className="overflow-hidden">
        <Img data-fade asset={img.coffeeStages} className="mx-auto h-auto w-full max-w-[38.75rem]" />
      </Container>
    </>
  )
}
