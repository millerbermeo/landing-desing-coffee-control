import { automate, future, smart } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import VideoEmbed from '../../../shared/VideoEmbed.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { Play } from 'lucide-react'
import { ArrowChip, EXT, GRID, Tile, WRAP, cx } from './ui.jsx'

const H2 = 'text-balance font-gabarito text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1] tracking-[-0.025em]'

// ── Prepara tu empresa para el futuro ────────────────────────────────────────
export function Future() {
  return (
    <section id="futuro" aria-labelledby="d3-future-title" className={cx(WRAP, 'mt-24 lg:mt-36')}>
      <div className={GRID}>
        {/* La mascota, enorme: se asoma por encima de su baldosa */}
        <Tile
          material="hoja"
          clip={false}
          className="col-span-2 aspect-[10/9] md:col-span-6 md:aspect-[16/11] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[456px] xl:min-h-[600px]"
        >
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <span className="absolute left-1/2 top-[18%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-hoja-800/55 md:w-[70%] lg:top-[10%] lg:w-[88%]" />
          </span>
          <Img
            asset={img.mascotDashboard}
            className="d3-zoom absolute bottom-0 left-1/2 h-auto w-[100%] max-w-none origin-bottom -translate-x-1/2 md:w-[76%] lg:w-[98%] xl:w-[104%]"
          />
        </Tile>

        {/* En portátil (1024–1279) el texto baja a una baldosa ancha de dos columnas */}
        <Tile
          material="white"
          className="col-span-2 p-6 sm:p-10 md:col-span-6 lg:order-last lg:col-span-12 lg:grid lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-10 lg:p-12 xl:order-none xl:col-span-5 xl:block"
        >
          <h2 id="d3-future-title" className={H2}>
            {future.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-cafe-900 lg:mt-1 lg:text-[17px] xl:mt-5">{future.body}</p>
        </Tile>

        {/* 300 %: la única baldosa cereza de la vista */}
        <Tile material="cereza" className="col-span-1 flex min-h-[168px] flex-col justify-between p-5 md:col-span-3 md:p-7 lg:col-span-5 lg:min-h-[220px] lg:p-8 xl:col-span-2 xl:min-h-[200px] xl:p-6">
          <p className="font-gabarito text-[clamp(2.9rem,13vw,4rem)] font-black leading-[0.85] tracking-[-0.04em] lg:text-[4.5rem] xl:text-[3.75rem]">
            300%
          </p>
          <p className="text-[15px] font-semibold leading-snug lg:text-[17px] xl:text-[15px]">más productividad para tu empresa</p>
        </Tile>

        <Tile
          as="a"
          href={future.cta.href}
          {...EXT}
          material="lima"
          className="col-span-1 flex min-h-[168px] flex-col justify-between p-5 md:col-span-3 md:p-7 lg:col-span-5 lg:min-h-[220px] lg:p-8 xl:col-span-3 xl:min-h-[200px] xl:p-6"
        >
          <span className="flex items-start justify-between">
            <WhatsAppIcon size={38} aria-hidden="true" />
            <ArrowChip className="bg-cafe-950/10" />
          </span>
          <span className="font-gabarito text-[1.6rem] font-bold leading-none tracking-[-0.015em] lg:text-[1.9rem]">{future.cta.label}</span>
        </Tile>
      </div>
    </section>
  )
}

// ── Automatiza procesos (video) ──────────────────────────────────────────────
export function Video() {
  return (
    <section id="video" aria-labelledby="d3-video-title" className={cx(WRAP, 'mt-20 lg:mt-28')}>
      <div className={GRID}>
        <Tile
          material="pergamino"
          className="col-span-2 p-6 sm:p-10 md:col-span-6 lg:col-span-12 lg:grid lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-10 lg:p-12 xl:col-span-5 xl:block"
        >
          <h2 id="d3-video-title" className={H2}>
            {automate.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-cafe-900 lg:mt-1 lg:text-[17px] xl:mt-5">{automate.body}</p>
        </Tile>

        <div className="d3-tile col-span-2 md:col-span-6 lg:col-span-12 xl:col-span-7">
          <VideoEmbed
            id={automate.youtubeId}
            title={automate.videoTitle}
            className="aspect-video w-full overflow-hidden rounded-[24px] bg-cafe-900 lg:rounded-[32px] xl:aspect-auto xl:h-full xl:min-h-[420px]"
            overlayClassName="bg-gradient-to-t from-cafe-950/70 via-cafe-950/10 to-transparent"
            playButton={
              <span className="flex flex-col items-center gap-4">
                <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-pergamino-200 text-cafe-950 ring-8 ring-white/20 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:h-24 lg:w-24">
                  <Play size={30} className="translate-x-0.5 fill-current" />
                </span>
              </span>
            }
          />
        </div>
      </div>
    </section>
  )
}

// ── Tu comercializadora inteligente ──────────────────────────────────────────
const SMART_SPAN = [
  'col-span-2 md:col-span-4 lg:col-span-4',
  'col-span-1 md:col-span-2 lg:col-span-3',
  'col-span-1 md:col-span-2 lg:col-span-3',
  'col-span-2 md:col-span-4 lg:col-span-4',
]

export function Smart() {
  return (
    <section id="inteligente" aria-labelledby="d3-smart-title" className={cx(WRAP, 'mt-20 lg:mt-28')}>
      <div className={GRID}>
        {/* Un costal con la marca estampada */}
        <Tile material="burlap" className="col-span-2 flex flex-col justify-between gap-10 p-7 sm:p-10 md:col-span-6 lg:col-span-5 lg:row-span-2 lg:p-10 xl:p-12">
          <Img asset={img.logo} alt="" className="h-auto w-[150px] lg:w-[190px]" />
          <h2 id="d3-smart-title" className={cx(H2, 'break-words lg:text-[clamp(1.9rem,3.1vw,2.9rem)]')}>
            {smart.title}
          </h2>
        </Tile>

        {smart.items.map((item, i) => (
          <Tile key={item.key} material="espresso" className={cx('h-[168px] sm:h-[240px] lg:h-[272px]', SMART_SPAN[i % SMART_SPAN.length])}>
            <Img asset={img.smart[item.key]} className="d3-zoom absolute inset-0 h-full w-full object-cover" />
            <h3 className="absolute bottom-2.5 left-2.5 right-2.5 lg:bottom-4 lg:left-4 lg:right-4">
              <span className="inline-block max-w-full rounded-full bg-white px-3.5 py-2 font-gabarito text-[1.02rem] font-bold leading-tight text-cafe-950 lg:px-4 lg:text-[1.2rem]">
                {item.title}
              </span>
            </h3>
          </Tile>
        ))}
      </div>
    </section>
  )
}
