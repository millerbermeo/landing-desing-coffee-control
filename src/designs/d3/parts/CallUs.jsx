import { Clock, MapPin, Phone } from 'lucide-react'
import { callUs, contact } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import { ArrowChip, Chip, ColombiaMap, EXT, GRID, Tile, WRAP, cx } from './ui.jsx'

export default function CallUs() {
  return (
    <section id="llamanos" aria-labelledby="d3-call-title" className={cx(WRAP, 'mt-20 lg:mt-28')}>
      <div className={GRID}>
        {/* Titular (los tramos resaltados van en verde, como en el sitio original) */}
        <Tile material="white" className="col-span-2 flex flex-col p-6 sm:p-10 md:col-span-6 lg:col-span-8 lg:min-h-[400px] lg:p-12">
          <h2
            id="d3-call-title"
            className="max-w-[26ch] font-gabarito text-[clamp(1.75rem,3.3vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em]"
          >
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
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-auto lg:pt-8">
            <p className="text-[17px] font-semibold text-cafe-900 lg:text-[18px]">{callUs.note}</p>
            <p className="inline-flex items-center gap-2 rounded-full bg-cafe-900/[0.06] px-3.5 py-2 text-[15px] font-semibold text-cafe-900">
              <Clock size={16} aria-hidden="true" className="shrink-0" />
              {contact.hours}
            </p>
          </div>
        </Tile>

        {/* Mapa de Colombia en granos de café */}
        <Tile material="white" className="col-span-1 flex min-h-[236px] flex-col gap-2 p-2.5 md:col-span-3 md:min-h-[300px] lg:col-span-4 lg:p-4">
          <div className="relative min-h-0 flex-1">
            <ColombiaMap className="d3-zoom absolute inset-y-0 left-1/2 h-full -translate-x-1/2" />
          </div>
          <Chip icon={MapPin} className="w-fit">
            {contact.location}
          </Chip>
        </Tile>

        {/* El cafetero al teléfono: se asoma por encima de su baldosa */}
        <Tile material="pergamino" clip={false} className="col-span-1 min-h-[236px] md:col-span-3 md:min-h-[300px] lg:col-span-3 lg:min-h-[280px]">
          <Img
            asset={img.mascotPhone}
            className="d3-zoom absolute bottom-0 left-1/2 h-auto w-[104%] max-w-none origin-bottom -translate-x-1/2 md:h-[104%] md:w-auto lg:h-full xl:h-[112%]"
          />
        </Tile>

        {/* Teléfono, enorme */}
        <Tile
          as="a"
          href={contact.phoneHref}
          material="espresso"
          className="col-span-2 flex flex-col justify-between gap-8 p-6 sm:p-10 md:col-span-6 lg:col-span-9 lg:min-h-[280px] lg:p-12"
        >
          <span className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 text-[18px] font-semibold text-pergamino-200 lg:text-[20px]">
              <Phone size={20} aria-hidden="true" />
              {callUs.phoneLabel}
            </span>
            <ArrowChip className="bg-white/10" />
          </span>
          <span className="whitespace-nowrap font-gabarito text-[clamp(2.1rem,10.4vw,4.6rem)] font-black leading-[0.9] tracking-[-0.035em] text-pergamino-100 lg:text-[clamp(4.4rem,7.4vw,6.6rem)]">
            {contact.phoneDisplay}
          </span>
        </Tile>

        {/* WhatsApp */}
        <Tile
          as="a"
          href={callUs.cta.href}
          {...EXT}
          material="lima"
          className="col-span-2 flex min-h-[150px] flex-col justify-between gap-6 p-6 md:col-span-2 lg:col-span-4 lg:min-h-[220px] lg:p-8"
        >
          <span className="flex items-start justify-between">
            <WhatsAppIcon size={44} aria-hidden="true" />
            <ArrowChip className="bg-cafe-950/10" />
          </span>
          <span className="font-gabarito text-[1.7rem] font-bold leading-[1.02] tracking-[-0.015em] lg:text-[2.1rem]">{callUs.cta.label}</span>
        </Tile>

        {/* El café en cada etapa */}
        <Tile material="white" className="col-span-2 grid min-h-[130px] place-items-center p-5 md:col-span-4 lg:col-span-8 lg:min-h-[220px] lg:p-10">
          <Img asset={img.coffeeStages} className="d3-zoom h-auto w-full max-w-[780px]" />
        </Tile>
      </div>
    </section>
  )
}
