import { ArrowDown, MapPin } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { contact, hero, links, loginLabel, topbar } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { CoffeeBeanIcon, WhatsAppIcon } from '../../../shared/icons.jsx'
import { ArrowChip, Chip, EXT, GRID, Garland, Tile, WRAP, cx, pill } from './ui.jsx'

// Fila de baldosas pequeñas: 2 por fila en móvil · 3 en tableta · 4 + guirnalda
// a lo ancho en portátil · 2·2·4·2·2 (guirnalda al centro) en escritorio
const SMALL = 'col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-2 min-h-[164px] lg:min-h-[204px]'

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="d3-hero-title" className={cx(WRAP, 'pt-3 lg:pt-4')}>
      <div className={GRID}>
        {/* Titular */}
        <Tile
          material="espresso"
          className="d3-rise col-span-2 flex flex-col p-6 pb-7 sm:p-10 md:col-span-6 lg:col-span-7 lg:min-h-[560px] lg:p-12 xl:p-14"
          style={{ '--d3-i': 0 }}
        >
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 py-2 pl-3 pr-4 text-[15px] font-semibold text-pergamino-200">
            <CoffeeBeanIcon size={18} className="text-pergamino-300" style={{ '--bean-crease': '#413332' }} />
            {hero.eyebrow}
          </p>
          <h1
            id="d3-hero-title"
            className="mt-6 text-balance font-gabarito text-[clamp(2.2rem,10vw,3.4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-pergamino-100 lg:mt-8 lg:text-[clamp(3rem,5vw,4.5rem)]"
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.6] text-cafe-100 lg:mt-6 lg:pr-[9%] lg:text-[17px]">{hero.body}</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
            <PageLink page="inicio" section={hero.ctaPrimary.section} className={pill('cream', 'pr-2')}>
              {hero.ctaPrimary.label}
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-cafe-900 text-pergamino-200">
                <ArrowDown size={18} strokeWidth={2.4} className="d3-nudge-down d3-nudge" />
              </span>
            </PageLink>
            <a href={hero.ctaSecondary.href} {...EXT} className={pill('whatsapp')}>
              <WhatsAppIcon size={21} aria-hidden="true" />
              {hero.ctaSecondary.label}
            </a>
          </div>
        </Tile>

        {/* Ilustración: se sale de su baldosa por la izquierda */}
        <Tile
          material="pergamino"
          clip={false}
          className="d3-rise col-span-2 min-h-[280px] sm:min-h-[400px] md:col-span-4 md:row-span-2 md:min-h-0 lg:col-span-5 lg:row-span-1"
          style={{ '--d3-i': 1 }}
        >
          <Img
            asset={img.heroDevices}
            eager
            className="d3-zoom absolute left-1/2 top-1/2 h-auto w-[102%] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[86%] md:w-[98%] lg:left-auto lg:right-[-2%] lg:top-[52%] lg:w-[124%] lg:translate-x-0"
          />
        </Tile>

        {/* 100 % */}
        <Tile material="lima" className={cx('d3-rise flex flex-col justify-between p-5 lg:p-6', SMALL)} style={{ '--d3-i': 2 }}>
          <p className="font-gabarito text-[clamp(3.1rem,14vw,4.25rem)] font-black leading-[0.85] tracking-[-0.04em] lg:text-[4.25rem] xl:text-[clamp(3.4rem,4.7vw,4.25rem)]">
            100%
          </p>
          <p className="text-[15px] font-semibold leading-snug">procesos operativos y administrativos digitalizados</p>
        </Tile>

        {/* Tiempo real */}
        <Tile material="burlap" className={cx('d3-rise flex flex-col justify-between p-6 lg:p-7', SMALL)} style={{ '--d3-i': 3 }}>
          <p className="text-[15px] font-semibold leading-snug">Información precisa y organizada en</p>
          <p className="font-gabarito text-[clamp(2rem,9.5vw,2.6rem)] font-extrabold leading-[0.92] tracking-[-0.03em] lg:text-[2.6rem] xl:text-[clamp(2.1rem,2.9vw,2.6rem)]">
            tiempo real
          </p>
        </Tile>

        {/* Guirnalda de cafeto */}
        <Tile
          material="white"
          className="d3-rise col-span-2 min-h-[136px] md:col-span-2 lg:order-last lg:col-span-12 lg:min-h-[150px] xl:order-none xl:col-span-4 xl:min-h-[204px]"
          style={{ '--d3-i': 4 }}
        >
          <Garland className="d3-zoom absolute inset-0 origin-top" zoom={470} />
          <Chip icon={MapPin} className="absolute bottom-3 left-3 lg:bottom-4 lg:left-4">
            {contact.location}
          </Chip>
        </Tile>

        {/* Soporte por WhatsApp */}
        <Tile
          as="a"
          href={links.whatsapp}
          {...EXT}
          material="hoja"
          className={cx('d3-rise flex flex-col justify-between p-5 lg:p-6', SMALL)}
          style={{ '--d3-i': 5 }}
        >
          <span className="flex items-start justify-between">
            <WhatsAppIcon size={36} aria-hidden="true" />
            <ArrowChip className="bg-white/15" />
          </span>
          <span className="font-gabarito text-[1.55rem] font-bold leading-[1.02] tracking-[-0.01em]">{topbar.supportLabel}</span>
        </Tile>

        {/* Iniciar sesión, con la carita del cafetero */}
        <Tile
          as="a"
          href={links.login}
          {...EXT}
          material="white"
          className={cx('d3-rise flex flex-col justify-between p-5 lg:p-6', SMALL)}
          style={{ '--d3-i': 6 }}
        >
          <span className="flex items-start justify-between">
            <Img asset={img.mascotFace} alt="" eager className="d3-zoom h-auto w-[76px] origin-bottom-left lg:w-[88px]" />
            <ArrowChip />
          </span>
          <span className="font-gabarito text-[1.55rem] font-bold leading-[1.02] tracking-[-0.01em]">{loginLabel}</span>
        </Tile>
      </div>
    </section>
  )
}
