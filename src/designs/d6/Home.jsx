import { Calculator, FileDown, FlaskConical, Laptop, MonitorSmartphone, Package, Phone, ReceiptText, RefreshCw, Route, Scale, Sprout, Timer, Truck, Warehouse } from 'lucide-react'
import { automate, callUs, contact, features, future, hero, links, smart, vitrina, whatsappWith } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import { PageLink } from '../../app/AppContext.jsx'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import { WhatsAppIcon, YouTubeIcon } from '../../shared/icons.jsx'
import CallMe from './parts/CallMe.jsx'
import Pricing from './parts/Pricing.jsx'
import Tabs from './parts/Tabs.jsx'
import { Button, Container, Note, Pill, Sign, Tick, Title, Waves, external } from './parts/ui.jsx'

const POINT_ICONS = { digital: Laptop, tiempo: Timer, dispositivos: MonitorSmartphone, trazabilidad: Route }

function Hero() {
  const copy = vitrina.hero
  return (
    <section id="inicio" className="d6-hero relative isolate">
      <span aria-hidden="true" className="d6-leaves absolute inset-0 -z-10" style={{ backgroundImage: bg(img.leavesA) }} />
      <Waves className="-z-10 text-pergamino-500" />
      <Container className="grid items-center gap-x-6 gap-y-10 pb-14 pt-10 lg:grid-cols-[1.02fr_1fr] lg:pb-16 lg:pt-12">
        <div>
          <div data-hero>
            <Pill>{hero.eyebrow}</Pill>
          </div>
          <Title as="h1" data-hero text={hero.title} hi={copy.highlight} className="mt-4 text-[2.625rem] sm:text-[3.5rem] xl:text-[4rem]" />
          <p data-hero className="mt-5 max-w-[36rem] text-[1.0625rem] text-cafe-800">
            {hero.body}
          </p>
          <ul className="mt-7 grid max-w-[36rem] grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
            {copy.points.map(({ key, label }) => {
              const Icon = POINT_ICONS[key]
              return (
                <li key={key} data-hero-point className="text-[0.9375rem] font-medium leading-snug">
                  <span aria-hidden="true" className="mb-2.5 grid h-11 w-14 place-items-center rounded-[12px] bg-pergamino-200 text-cafe-900">
                    <Icon size={23} strokeWidth={2} />
                  </span>
                  {label}
                </li>
              )
            })}
          </ul>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <Button page="inicio" section={hero.ctaPrimary.section} className="flex-1 sm:min-w-[170px] sm:flex-none">
              {hero.ctaPrimary.label}
            </Button>
            <Button tone="wa" href={hero.ctaSecondary.href} className="flex-1 sm:min-w-[170px] sm:flex-none">
              {hero.ctaSecondary.label}
            </Button>
          </div>
          <ul data-hero className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] text-cafe-700">
            {copy.checks.map((label) => (
              <li key={label} className="flex items-center gap-2">
                <Tick className="bg-cafe-700 text-claro" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[620px] pt-16 lg:max-w-none lg:pt-10">
          <span aria-hidden="true" data-hero-disc className="absolute left-[9%] top-[16%] aspect-square w-[84%] rounded-full bg-pergamino-400 lg:top-[11%]" />
          <div className="relative lg:-mx-[5%]">
            <div data-hero-art data-depth="10">
              <Img asset={img.mascotDashboard} eager className="h-auto w-full" />
            </div>
            {/* El 82 % deja el globo justo encima del sombrero y tapa entero el ícono que hay ahí */}
            <div data-hero-bubble data-depth="16" className="d6-bubble absolute bottom-[82%] left-[2%] w-[210px] sm:w-[236px]">
              <p className="text-[1.25rem] font-bold leading-tight">{copy.bubble.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-cafe-700">{copy.bubble.text}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function CallBand() {
  return (
    <section aria-label={vitrina.callMe.title} className="cc-oscuro relative isolate overflow-hidden bg-cafe-950 py-12 text-claro">
      <Waves className="-z-10 text-pergamino-200" />
      <Container className="grid items-center gap-x-12 gap-y-10 xl:grid-cols-[1fr_auto]">
        <CallMe />
        <ul className="grid grid-cols-3 divide-x divide-claro/20 border-claro/20 xl:border-l">
          {vitrina.stats.map(({ value, suffix, label }) => (
            <li key={label} className="px-3 text-center sm:px-6 xl:w-[128px] xl:px-3">
              <p className="text-[1.75rem] font-bold leading-none tabular-nums text-pergamino-400 sm:text-[2rem]">
                <span data-count={value}>{value}</span>
                {suffix}
              </p>
              <p className="mt-2 text-[0.875rem] leading-snug text-claro-2">{label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

const MODULES = {
  inventarios: { Icon: Warehouse, tone: 'cafe' },
  trazabilidad: { Icon: Route, tone: 'miel' },
  liquidacion: { Icon: Calculator, tone: 'cereza' },
  cafeteros: { Icon: Sprout, tone: 'miel' },
  transformacion: { Icon: RefreshCw, tone: 'cereza' },
  ventas: { Icon: Truck, tone: 'cafe' },
}

function Modules() {
  const copy = vitrina.modules
  return (
    <section id="modulos" className="pt-20 lg:pt-28">
      <Container>
        <div data-reveal className="mx-auto max-w-[46rem] text-center">
          <Pill>{copy.eyebrow}</Pill>
          <Title text={`${features.titleTop} ${features.titleBottom}`} hi={features.titleBottom} className="mt-4 text-[2.125rem] sm:text-[2.75rem]" />
        </div>
        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item) => {
            const { Icon, tone } = MODULES[item.key]
            return (
              <li key={item.key} data-reveal className="d6-module group">
                <Sign icon={Icon} tone={tone} className="text-[1.3125rem]">
                  {item.title}
                </Sign>
                <div className="relative mt-6 grid h-[230px] w-full place-items-center">
                  <span aria-hidden="true" className="d6-blob absolute inset-y-1 left-1/2 w-[250px] -translate-x-1/2 bg-pergamino-200" />
                  <Img asset={img.features[item.key]} className="relative h-[218px] w-auto transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04] motion-reduce:transition-none" />
                </div>
                <p className="mt-6 flex-1 text-cafe-700">{item.body}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <PageLink page="inicio" section="video" className="d6-chip bg-cereza-600/10 text-cereza-600 hover:bg-cereza-600 hover:text-claro">
                    <YouTubeIcon aria-hidden="true" className="h-[18px] w-[18px]" />
                    {copy.video}
                  </PageLink>
                  <a href={whatsappWith(copy.message(item.title))} {...external} className="d6-chip bg-hoja-100 text-hoja-800 hover:bg-hoja-700 hover:text-blanco">
                    <WhatsAppIcon aria-hidden="true" className="h-[18px] w-[18px]" />
                    {copy.ask}
                    <span className="sr-only"> sobre {item.title}</span>
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
        <div data-reveal className="mt-8 flex flex-col gap-6 rounded-[20px] border-2 border-pergamino-200 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-8">
          <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] bg-pergamino-200 text-cafe-900">
            <FileDown size={28} />
          </span>
          <div className="flex-1">
            <h3 className="text-[1.375rem] font-semibold leading-tight">{vitrina.proposal.title}</h3>
            <p className="mt-1 text-cafe-700">{vitrina.proposal.body}</p>
          </div>
          <Button href={links.propuestaComercial}>Descargar propuesta comercial</Button>
          <Note className="hidden xl:block">{vitrina.proposal.note}</Note>
        </div>
      </Container>
    </section>
  )
}

function Smart() {
  return (
    <section id="inteligente" className="py-20 lg:py-28">
      <Container>
        <div data-reveal className="mx-auto mb-12 max-w-[46rem] text-center">
          <Title text={smart.title} hi="inteligente" className="text-[2.125rem] sm:text-[2.75rem]" />
        </div>
        <Tabs />
      </Container>
    </section>
  )
}

function Future() {
  const copy = vitrina.future
  return (
    <section id="futuro" className="relative isolate bg-pergamino-400">
      <Waves className="-z-10 text-cafe-950" />
      <Container className="grid items-center gap-x-14 gap-y-10 py-16 lg:grid-cols-2 lg:py-20">
        <div data-pop className="relative lg:-ml-10">
          <Img asset={img.heroDevices} className="h-auto w-full" />
        </div>
        <div data-reveal>
          <Title text={future.title} hi={copy.highlight} className="d6-hi-light text-[2.125rem] sm:text-[2.75rem]" />
          <p className="mt-5 text-[1.0625rem] text-cafe-900">{future.body}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-cafe-950/20">
            {copy.points.map((label) => (
              <li key={label} className="flex items-center gap-2.5 font-semibold leading-snug sm:block sm:px-4 sm:first:pl-0">
                <Tick className="bg-cafe-950 text-pergamino-200 sm:mb-2" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
            <Button tone="wa" href={future.cta.href}>
              {future.cta.label}
            </Button>
            <Note className="hidden sm:block">{copy.note}</Note>
          </div>
        </div>
      </Container>
    </section>
  )
}

const STEP_ICONS = { ingreso: Package, factor: Scale, laboratorio: FlaskConical, liquidacion: ReceiptText }

function Automate() {
  const copy = vitrina.automate
  return (
    <section id="video" className="py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
          <div data-reveal>
            <Pill>{copy.eyebrow}</Pill>
            <Title text={automate.title} hi={copy.highlight} className="mt-4 text-[2.125rem] sm:text-[2.75rem]" />
            <p className="mt-5 text-[1.0625rem] text-cafe-700">{copy.intro}</p>
          </div>
          <figure data-reveal className="relative">
            <span aria-hidden="true" className="d6-blob absolute -inset-x-3 -bottom-6 -top-6 bg-pergamino-200 sm:-inset-x-8" />
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden rounded-[20px] bg-cafe-950 ring-[6px] ring-superficie-clara"
              overlayClassName="bg-cafe-950/10"
              playButton={
                <span className="grid h-[68px] w-24 place-items-center rounded-[20px] bg-cereza-600 text-claro transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <YouTubeIcon className="h-9 w-9" />
                </span>
              }
            />
          </figure>
        </div>
        <ol className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map(({ key, title, body }, i) => {
            const Icon = STEP_ICONS[key]
            return (
              <li key={key} data-reveal className="d6-step">
                <div className="flex items-start justify-between">
                  <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-pergamino-200 text-cafe-900">
                    <Icon size={30} strokeWidth={1.9} />
                  </span>
                  <span aria-hidden="true" className="text-[1.0625rem] font-bold tabular-nums text-cafe-600">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.25rem] font-semibold leading-tight">{title}</h3>
                <p className="mt-2 text-cafe-700">{body}</p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" className="cc-oscuro relative isolate bg-cafe-950 text-claro">
      <Waves className="-z-10 text-pergamino-200" />
      <Container className="grid items-end gap-x-14 gap-y-10 pt-14 lg:grid-cols-[auto_1fr] lg:pt-16">
        <div data-pop className="order-2 mx-auto w-[210px] lg:order-1 lg:mx-0 lg:w-[250px]">
          <Img asset={img.mascotPhone} className="h-auto w-full" />
        </div>
        <div data-reveal className="order-1 lg:order-2 lg:pb-16">
          <h2 className="d6-title max-w-[24em] text-[1.625rem] !leading-[1.25] sm:text-[2.125rem]">
            {callUs.parts.map((part, i) => (
              <span key={i} className={part.highlight ? 'text-pergamino-400' : undefined}>
                {part.text}
              </span>
            ))}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button tone="wa" href={callUs.cta.href}>
              {callUs.cta.label}
            </Button>
            <a href={contact.phoneHref} className="d6-btn d6-btn-claro">
              <Phone aria-hidden="true" size={18} strokeWidth={2.4} />
              <span>{contact.phoneDisplay}</span>
            </a>
          </div>
          <p className="mt-5 text-claro-2">{callUs.note}</p>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <CallBand />
      <Modules />
      <Smart />
      <Future />
      <Automate />
      <Pricing />
      <CallUs />
    </>
  )
}
