import { MapPin, Play } from 'lucide-react'
import { automate, callUs, contact, future, smart } from '../../../data/content.js'
import { bg, img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import VideoEmbed from '../../../shared/VideoEmbed.jsx'
import { Container, Glass, Glow, SectionTitle, Spotlight, WhatsAppButton } from './ui.jsx'

const BODY = 'text-[16px] leading-[1.7] text-cafe-100/90 sm:text-[17px]'

// ── Prepara tu empresa para el futuro ────────────────────────────────────────
export function Future() {
  return (
    <section id="futuro" aria-labelledby="d2-future-title" className="relative py-20 lg:py-28">
      <Container className="relative grid items-center gap-x-12 gap-y-12 lg:grid-cols-2">
        <div className="relative">
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-[-3rem] lg:w-[calc(100%+3rem)] lg:max-w-none">
            {/* Resplandor y anillos de radar detrás del cafetero */}
            <Glow pulse className="left-1/2 top-1/2 h-[128%] w-[128%] -translate-x-1/2 -translate-y-1/2" strength={0.34} />
            {[62, 86, 112].map((size) => (
              <span
                key={size}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-pergamino-200/[0.16]"
                style={{ width: `${size}%` }}
              />
            ))}
            <Img asset={img.mascotDashboard} className="relative h-auto w-full drop-shadow-[0_36px_44px_rgba(0,0,0,0.5)]" />
          </div>
        </div>

        <div>
          <SectionTitle id="d2-future-title" bottom={future.title} />
          <p className={`mt-6 max-w-[34rem] ${BODY}`}>{future.body}</p>
          <WhatsAppButton href={future.cta.href} className="mt-8">
            {future.cta.label}
          </WhatsAppButton>
        </div>
      </Container>
    </section>
  )
}

// ── Automatiza procesos (video) ──────────────────────────────────────────────
function PlayButton() {
  return (
    <span className="relative grid h-16 w-16 place-items-center sm:h-24 sm:w-24">
      <span className="d2-ring absolute inset-0 rounded-full border border-pergamino-200" />
      <span className="d2-ring d2-ring-b absolute inset-0 rounded-full border border-pergamino-200" />
      <span className="relative grid h-full w-full place-items-center rounded-full bg-pergamino-200 text-cafe-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_0_8px_rgba(250,233,153,0.16),0_24px_50px_-10px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <Play aria-hidden="true" className="h-6 w-6 translate-x-0.5 fill-current sm:h-8 sm:w-8" />
      </span>
    </span>
  )
}

export function Video() {
  return (
    <section id="video" aria-labelledby="d2-video-title" className="relative py-20 lg:py-28">
      <Container className="relative">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <SectionTitle id="d2-video-title" bottom={automate.title} className="lg:col-span-6" />
          <p className={`lg:col-span-6 ${BODY}`}>{automate.body}</p>
        </div>

        <div className="relative -mx-2 mt-10 sm:mx-0 lg:mt-16">
          <Glow className="left-1/2 top-1/2 h-[125%] w-[112%] max-w-[150vw] -translate-x-1/2 -translate-y-1/2" color="238,194,58" strength={0.26} />
          <div className="relative rounded-[22px] border border-pergamino-200/20 bg-white/[0.04] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_60px_120px_-50px_rgba(0,0,0,0.95)] sm:rounded-[34px] sm:p-3">
            <VideoEmbed
              id={automate.youtubeId}
              title={automate.videoTitle}
              className="aspect-video w-full overflow-hidden rounded-[17px] bg-[#0E0907] sm:rounded-[24px]"
              posterClassName="scale-[1.02]"
              overlayClassName="bg-gradient-to-t from-[#150E0B]/85 via-[#150E0B]/25 to-[#150E0B]/10"
              playButton={<PlayButton />}
            />
          </div>
          <p className="relative mt-5 text-center text-[15px] font-medium text-cafe-100/85">{automate.videoTitle}</p>
        </div>
      </Container>
    </section>
  )
}

// ── Tu comercializadora inteligente ──────────────────────────────────────────
function SmartCard({ item }) {
  return (
    <li className="group relative aspect-[474/273] overflow-hidden rounded-[26px] border border-white/10 bg-[#1B120E] lg:even:-mt-28">
      <Img
        asset={img.smart[item.key]}
        alt={img.smart[item.key].alt}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#150E0B] via-[#150E0B]/30 to-transparent" />
      <span aria-hidden="true" className="absolute inset-0 rounded-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" />
      <h3 className="d2-display absolute inset-x-0 bottom-0 p-5 text-[1.2rem] font-medium leading-tight text-cafe-50 sm:p-7 sm:text-[1.5rem]">
        {item.title}
      </h3>
    </li>
  )
}

export function Smart() {
  return (
    <section id="inteligente" aria-labelledby="d2-smart-title" className="relative py-20 lg:py-28">
      <Glow className="right-[-18%] top-[10%] h-[760px] w-[760px]" color="154,111,72" strength={0.24} />
      <Glow className="left-[-16%] top-[-8%] h-[560px] w-[560px]" strength={0.1} />
      <Container className="relative">
        <SectionTitle id="d2-smart-title" bottom={smart.title} className="lg:max-w-[calc(50%-0.75rem)]" />
        {/* Dos columnas desfasadas: las fotos, grandes y completas */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-14">
          {smart.items.map((item) => (
            <SmartCard key={item.key} item={item} />
          ))}
        </ul>
      </Container>
    </section>
  )
}

// ── Llámenos ─────────────────────────────────────────────────────────────────
export function CallUs() {
  return (
    <section id="llamanos" aria-labelledby="d2-call-title" className="relative py-20 lg:py-28">
      <Container>
        <Spotlight>
          <Glass gold className="overflow-hidden rounded-[30px] sm:rounded-[40px]">
            <span aria-hidden="true" className="d2-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_85%_10%,#000,transparent)]" />

            <div className="relative grid gap-x-8 gap-y-12 p-5 pt-7 sm:p-10 lg:grid-cols-12 lg:p-14">
              <div className="lg:col-span-7">
                <h2 id="d2-call-title" className="d2-display text-[clamp(1.15rem,1.9vw,1.6rem)] font-light leading-[1.4] tracking-[-0.015em] text-cafe-50">
                  {callUs.parts.map((part, i) =>
                    part.highlight ? (
                      <strong key={i} className="font-semibold text-hoja-400">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </h2>

                <p className="mt-6 inline-flex items-center gap-3 text-[16px] font-semibold text-cafe-100/90">
                  <span className="relative grid h-2.5 w-2.5 shrink-0 place-items-center">
                    <span aria-hidden="true" className="d2-ring absolute inset-0 rounded-full bg-hoja-400" />
                    <span aria-hidden="true" className="relative h-2.5 w-2.5 rounded-full bg-hoja-400" />
                  </span>
                  {callUs.note}
                </p>

                <div className="mt-10">
                  <p className="text-[15px] font-semibold text-cafe-100/90">{callUs.phoneLabel}</p>
                  <a
                    href={contact.phoneHref}
                    className="d2-display d2-gold-text mt-2 inline-block whitespace-nowrap rounded-lg text-[clamp(1.4rem,7vw,3.6rem)] font-semibold leading-[1.1] lg:text-[clamp(2.4rem,4.1vw,3.7rem)]"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>

                <WhatsAppButton href={callUs.cta.href} className="mt-8">
                  {callUs.cta.label}
                </WhatsAppButton>
              </div>

              {/* El cafetero al teléfono, con una postal del mapa de Colombia detrás */}
              <div className="relative mx-auto h-[300px] w-full max-w-[400px] sm:h-[360px] lg:col-span-5 lg:h-full lg:min-h-[380px] lg:max-w-none">
                <Glow className="right-0 top-1/2 h-[96%] w-[84%] -translate-y-1/2" strength={0.26} />
                <figure className="absolute left-0 top-0 w-[46%] max-w-[230px] -rotate-[5deg] rounded-[18px] bg-[#FFFDF7] p-2 pb-0 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] lg:left-[3%] lg:w-[48%]">
                  <div
                    aria-hidden="true"
                    className="d2-map aspect-[4/5] w-full rounded-[12px] bg-white"
                    style={{ backgroundImage: bg(img.colombiaMap) }}
                  />
                  <figcaption className="flex items-center justify-center gap-1.5 px-1 py-2.5 text-center text-[11.5px] font-bold leading-tight text-cafe-800 sm:text-[12.5px]">
                    <MapPin size={13} aria-hidden="true" className="shrink-0 text-cereza-500" />
                    {contact.location}
                  </figcaption>
                </figure>
                <Img
                  asset={img.mascotPhone}
                  className="absolute bottom-0 right-0 h-[84%] w-auto drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)] lg:right-[1%] lg:h-[88%] lg:max-h-[380px]"
                />
              </div>
            </div>

            <div className="relative px-6 pb-8 sm:px-10 sm:pb-10 lg:px-14 lg:pb-12">
              <div aria-hidden="true" className="d2-hairline" />
              <Img asset={img.coffeeStages} className="mx-auto mt-8 h-auto w-full max-w-[720px]" />
            </div>
          </Glass>
        </Spotlight>
      </Container>
    </section>
  )
}
