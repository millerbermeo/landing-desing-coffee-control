import { Play } from 'lucide-react'
import { automate, callUs, contact, features, future, hero, smart } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import Pricing from './parts/Pricing.jsx'
import { Bean, Button, Container, Count } from './parts/ui.jsx'

/* Una línea, dos botones juntos, una imagen. Un grano rueda por debajo del titular. */
function Hero() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center px-6 pb-16 pt-[104px] text-center sm:px-10 lg:pb-6 lg:pt-[96px]">
      <p data-hero-fade className="text-[1.125rem] font-semibold text-cereza-600">
        {hero.eyebrow}
      </p>
      <h1 data-hero-title className="d5-type mt-4 text-[14.5vw] sm:text-[11vw] lg:whitespace-nowrap lg:text-[min(5.9vw,7.5rem)]">
        {hero.title}
      </h1>
      <div aria-hidden="true" data-hero-route className="relative mt-7 w-full max-w-[1200px] xl:max-w-[min(1200px,calc(100%-88px))] overflow-hidden py-3 lg:mt-5">
        <div data-hero-dots className="d5-dots-x w-full" />
        <span data-hero-bean className="absolute right-0 top-1/2 -mt-[14px]">
          <Bean size={20} />
        </span>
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
        <Img asset={img.heroDevices} eager className="mx-auto h-auto w-full max-w-[620px] lg:h-[min(calc(100svh-400px),40vw,730px)] lg:w-auto lg:max-w-none" />
      </div>
    </div>
  )
}

/* El párrafo se enciende de una vez, palabra por palabra, y la cifra llega a 100 */
function Hundred() {
  return (
    <Container className="flex flex-col justify-center py-24 lg:min-h-[100svh]">
      <Count stat={hero.stat} className="-ml-[0.04em] text-[34vw] lg:text-[min(27vw,46svh)]" labelClassName="text-[1.5rem] lg:max-w-[7em] lg:text-[clamp(1.5rem,2.3vw,2.5rem)]" />
      <p data-words className="mt-12 text-[1.375rem] font-medium leading-[1.45] tracking-[-0.015em] lg:ml-auto lg:mt-[7svh] lg:w-[62%] lg:text-[clamp(1.375rem,1.95vw,2rem)]">
        {hero.body}
      </p>
    </Container>
  )
}

function Tour() {
  return (
    <section id="caracteristicas" className="d5-tour">
      <div className="flex flex-col py-24 lg:py-0 lg:pt-[5svh]">
        <Container>
          <h2 data-rise className="d5-type text-[10.5vw] sm:text-[4rem] lg:text-[min(3vw,3rem)]">
            {features.titleTop} <span className="text-cereza-600">{features.titleBottom}</span>
          </h2>
        </Container>
        <Container className="mt-14 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
          <ul className="d5-panels w-full gap-x-16 gap-y-16 sm:grid sm:grid-cols-2 [&>li+li]:mt-16 sm:[&>li+li]:mt-0">
            {features.items.map((item) => (
              <li key={item.key} data-panel className="d5-panel">
                <div data-panel-img>
                  <Img asset={img.features[item.key]} className="h-auto w-full max-w-[460px] lg:max-w-[628px]" />
                </div>
                <div>
                  <h3 data-panel-title className="d5-type mt-6 text-[2.75rem]">
                    {item.title}
                  </h3>
                  <p data-panel-body className="mt-4 max-w-[30rem] text-[1.125rem] text-cafe-700">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
        <Container className="d5-stops pb-[64px]">
          <div className="relative">
            <span aria-hidden="true" className="d5-dots-x absolute left-0 top-[20px] w-[calc(100%*5/6)]" />
            <ol className="relative grid grid-cols-6">
              {features.items.map((item) => (
                <li key={item.key}>
                  <button type="button" data-stop className="d5-stop block w-full text-left">
                    <span className="block py-[17px]">
                      <span className="block h-[10px] w-[10px] rounded-full bg-cereza-600 ring-[6px] ring-fondo-ruta" />
                    </span>
                    <span className="d5-stop-label block text-[1.0625rem] font-semibold">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <span aria-hidden="true" data-tour-bean className="pointer-events-none absolute -left-[8px] top-[4px]">
              <Bean size={26} />
            </span>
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
          <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:text-[min(4vw,4.25rem)]">
            {future.title}
          </h2>
          <Count stat={future.stat} className="mt-8 -ml-[0.04em] text-[30vw] sm:text-[13rem] lg:text-[min(16vw,28svh)]" labelClassName="max-w-[7em] text-[1.25rem] lg:text-[clamp(1.25rem,1.7vw,1.875rem)]" />
          <p data-fade className="mt-9 max-w-[36rem] text-[1.125rem] text-cafe-700">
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
      <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:col-span-7 lg:text-[min(5vw,5.25rem)]">
          {automate.title}
        </h2>
        <p data-fade className="text-[1.125rem] text-cafe-700 lg:col-span-5 lg:pt-2">
          {automate.body}
        </p>
      </Container>
      <Container className="mt-14 lg:mt-20">
        <figure data-film className="mx-auto max-w-[1280px]">
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="aspect-video w-full overflow-hidden rounded-[20px] bg-cafe-950 lg:rounded-[32px]"
            overlayClassName="bg-cafe-950/10"
            playButton={
              <span className="grid h-20 w-20 place-items-center rounded-full bg-cereza-600 text-fondo-ruta transition-transform duration-500 [transition-timing-function:var(--out)] group-hover:scale-125 group-active:scale-90 motion-reduce:transition-none lg:h-28 lg:w-28">
                <Play aria-hidden="true" className="h-8 w-8 translate-x-[2px] fill-current lg:h-11 lg:w-11" />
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
  { '--y': '12%', '--l': 'max(3.5vw, 50vw - 900px)' },
  { '--y': '32%', '--r': 'max(6vw, 50vw - 860px)' },
  { '--y': '53%', '--l': 'max(6vw, 50vw - 860px)' },
  { '--y': '74%', '--r': 'max(4.5vw, 50vw - 900px)' },
]

/* El titular se queda quieto en el centro y las fotos pasan a los lados. La
   última sigue a la vista cuando termina la sección */
function Smart() {
  return (
    <section id="inteligente" className="d5-drift relative py-24 lg:py-0">
      <div className="d5-drift-title flex items-center px-6 sm:px-10 lg:justify-center lg:py-24">
        <h2 data-rise className="d5-type text-[11vw] sm:text-[4rem] lg:max-w-[34vw] lg:text-center lg:text-[min(3.9vw,5rem)]">
          {smart.title}
        </h2>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-12 px-6 sm:grid-cols-2 sm:px-10 lg:mx-auto lg:mt-0 lg:max-w-[1160px]">
        {smart.items.map((item, i) => (
          <li key={item.key} data-drift={i} style={DRIFT[i]} className={`group ${i % 2 ? 'ml-10 sm:ml-0 sm:mt-16' : 'mr-10 sm:mr-0'}`}>
            <figure>
              <div className="overflow-hidden rounded-[16px]">
                <Img
                  asset={img.smart[item.key]}
                  className="aspect-[474/300] h-auto w-full object-cover transition-transform duration-700 [transition-timing-function:var(--out)] group-hover:scale-[1.06]"
                />
              </div>
              <figcaption className="d5-type mt-4 text-[1.75rem]">{item.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" className="flex items-center py-24 lg:py-20">
      <Container className="lg:text-center">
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
        <div data-fade className="mt-14 lg:mt-[8svh]">
          <Img asset={img.mascotPhone} className="h-auto w-[130px] lg:mx-auto lg:w-[150px]" />
          <p className="mt-6 text-[1.125rem] font-semibold">{callUs.phoneLabel}</p>
        </div>
        <a data-phone href={contact.phoneHref} aria-label={contact.phoneDisplay} className="d5-num mt-5 block w-max !tracking-[-0.045em] text-[10.8vw] transition-colors duration-300 hover:text-cereza-600 lg:mx-auto lg:text-[min(10.8vw,11rem)]">
          {[...contact.phoneDisplay].map((c, i) => (
            <span key={i} aria-hidden="true" data-digit className="inline-block whitespace-pre">
              {c}
            </span>
          ))}
        </a>
        <div data-fade className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center lg:mt-[8svh] lg:justify-center lg:gap-10">
          <Button whatsapp href={callUs.cta.href} wrapClassName="w-full sm:w-auto">
            {callUs.cta.label}
          </Button>
          <p className="font-medium text-cafe-700">{callUs.note}</p>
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
        <Img data-fade asset={img.coffeeStages} className="mx-auto h-auto w-full max-w-[620px]" />
      </Container>
    </>
  )
}
