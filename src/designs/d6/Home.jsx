import { Phone, Play } from 'lucide-react'
import { automate, callUs, contact, features, future, smart, vitrina } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import VideoEmbed from '../../shared/VideoEmbed.jsx'
import CallMe from './parts/CallMe.jsx'
import Hero from './parts/Hero.jsx'
import Inside from './parts/Inside.jsx'
import Lot from './parts/Lot.jsx'
import Modules from './parts/Modules.jsx'
import Panels from './parts/Panels.jsx'
import Pricing from './parts/Pricing.jsx'
import { Button, Container, Num, Tick } from './parts/ui.jsx'

function Features() {
  return (
    <section id="modulos" className="overflow-x-clip py-20 lg:py-32">
      <Container>
        <h2 data-rise className="d6-title max-w-[14em] text-[2.25rem] sm:text-[3.25rem]">
          {features.titleTop} {features.titleBottom}
        </h2>
        <Modules />
      </Container>
    </section>
  )
}

function Smart() {
  return (
    <section id="inteligente" className="pb-20 lg:pb-32">
      <Container>
        <h2 data-rise className="d6-title text-[2.25rem] sm:text-[3.25rem]">
          {smart.title}
        </h2>
        <Panels />
      </Container>
    </section>
  )
}

function Film() {
  return (
    <section id="video" className="py-20 lg:py-32">
      <Container className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.45fr]">
        <div>
          <h2 data-rise className="d6-title text-[2.25rem] sm:text-[3rem]">
            {automate.title}
          </h2>
          <p data-reveal className="mt-5 text-cafe-700">
            {automate.body}
          </p>
        </div>
        <div data-film>
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="aspect-video w-full overflow-hidden rounded-[24px] bg-cafe-950"
            overlayClassName="bg-cafe-950/10"
            playButton={
              <span className="d6-play grid h-20 w-20 place-items-center rounded-full bg-pergamino-400 text-cafe-950 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none lg:h-24 lg:w-24">
                <Play aria-hidden="true" className="h-8 w-8 translate-x-[2px] fill-current" />
              </span>
            }
          />
        </div>
      </Container>
    </section>
  )
}

function Future() {
  const { value, suffix, label } = vitrina.future
  return (
    <section id="futuro" className="lg:px-6">
      <div className="mx-auto max-w-[1560px] bg-pergamino-400 lg:rounded-[36px]">
        <Container className="grid items-center gap-x-10 gap-y-8 py-16 lg:grid-cols-[1fr_1.15fr] lg:py-20">
          <div>
            <h2 data-rise className="d6-title text-[2.25rem] sm:text-[3rem]">
              {future.title}
            </h2>
            <p data-reveal className="mt-5 text-cafe-950 lg:text-[1.0625rem]">
              {future.body}
            </p>
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button tone="wa" href={future.cta.href}>
                {future.cta.label}
              </Button>
              <p className="flex items-center gap-3 leading-tight">
                <span className="text-[3rem] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                  <Num value={value} />
                  {suffix}
                </span>
                <span className="w-[7.5rem]">{label}</span>
              </p>
            </div>
          </div>
          <div data-drift className="lg:-mb-28 lg:-mr-10 lg:-mt-32">
            <Img asset={img.heroDevices} className="h-auto w-full" />
          </div>
        </Container>
      </div>
    </section>
  )
}

function CallUs() {
  return (
    <section id="llamanos" className="cc-oscuro overflow-clip bg-cafe-950 text-claro">
      <Container className="grid items-end gap-x-16 gap-y-12 pt-20 lg:grid-cols-[1.2fr_1fr] lg:pt-28">
        <div className="lg:self-center lg:pb-28">
          <h2 data-rise className="d6-title max-w-[19em] text-[1.875rem] !leading-[1.15] sm:text-[2.5rem]">
            {callUs.parts.map((part, i) => (
              <span key={i} className={part.highlight ? 'text-pergamino-400' : undefined}>
                {part.text}
              </span>
            ))}
          </h2>
          <a data-reveal href={contact.phoneHref} className="mt-8 inline-flex min-h-[48px] items-center gap-3 text-[1.375rem] font-semibold tabular-nums transition-colors hover:text-pergamino-400">
            <Phone aria-hidden="true" size={22} />
            {contact.phoneDisplay}
          </a>
          <p data-reveal className="mt-1 text-claro-2">
            {callUs.note}
          </p>
        </div>
        <div>
          <div data-pop className="mx-auto -mb-4 w-[190px] lg:ml-0 lg:mr-auto lg:w-[210px]">
            <Img asset={img.mascotPhone} className="h-auto w-full" />
          </div>
          <div className="relative -mx-5 bg-superficie-oscura p-6 pb-12 sm:mx-0 sm:rounded-t-[28px] sm:p-8 lg:pb-12">
            <CallMe />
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
      <Smart />
      <Lot />
      <Inside />
      <Film />
      <Future />
      <Pricing />
      <CallUs />
    </>
  )
}
