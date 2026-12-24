import { Clock, FileDown, Handshake, Headset, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage, links, whatsappFab } from '../../data/content.js'
import { img } from '../../data/assets.js'
import Img from '../../shared/Img.jsx'
import { WhatsAppIcon } from '../../shared/icons.jsx'
import { ArrowChip, Chip, ColombiaMap, EXT, GRID, Garland, Tile, WRAP, cx } from './parts/ui.jsx'

const CARD_SKIN = {
  ventas: { material: 'white', Icon: Handshake, row: 'bg-cafe-900/[0.05]', rowHover: 'hover:bg-cafe-900/[0.1]' },
  soporte: { material: 'pergamino', Icon: Headset, row: 'bg-white/60', rowHover: 'hover:bg-white' },
}

const ROW = 'flex min-h-[58px] items-center gap-3.5 rounded-[18px] px-3.5 py-2 text-[16px] font-semibold text-cafe-950 lg:text-[17px]'

function RowIcon({ icon: Icon }) {
  return (
    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cafe-900 text-pergamino-200">
      <Icon size={17} strokeWidth={2.2} />
    </span>
  )
}

// Parte el correo después de la @ para que pueda saltar de línea sin romperse feo
function Email({ value }) {
  const [user, domain] = value.split('@')
  return domain ? (
    <>
      {user}@<wbr />
      {domain}
    </>
  ) : (
    value
  )
}

function ContactCard({ card }) {
  const skin = CARD_SKIN[card.key] ?? CARD_SKIN.ventas
  const titleId = `d3-contacto-${card.key}`
  return (
    <Tile as="article" material={skin.material} aria-labelledby={titleId} className="col-span-2 flex flex-col p-5 sm:p-8 md:col-span-3 lg:col-span-6 lg:p-10">
      <div className="flex items-center gap-4 lg:gap-5">
        {/* El costal con cerezas enmarcaba las tarjetas del sitio original */}
        <span aria-hidden="true" className="relative grid h-[84px] w-[84px] shrink-0 place-items-center xl:h-[104px] xl:w-[104px]">
          <Img asset={img.burlapBox} alt="" className="d3-zoom absolute inset-0 h-full w-full object-contain" />
          <skin.Icon size={30} strokeWidth={2} className="relative translate-x-[6%] text-cafe-950" />
        </span>
        <h2 id={titleId} className="font-gabarito text-[2rem] font-extrabold leading-none tracking-[-0.025em] sm:text-[2.4rem] lg:text-[2.25rem] xl:text-[3rem]">
          {card.title}
        </h2>
      </div>

      <ul className="mt-7 space-y-2 lg:mt-9">
        <li className={cx(ROW, skin.row)}>
          <RowIcon icon={MapPin} />
          {card.location}
        </li>
        <li>
          <a href={card.phoneHref} className={cx(ROW, skin.row, skin.rowHover, 'transition-colors')}>
            <RowIcon icon={Phone} />
            {card.phoneDisplay}
          </a>
        </li>
        <li>
          <a href={card.emailHref} className={cx(ROW, skin.row, skin.rowHover, 'transition-colors')}>
            <RowIcon icon={Mail} />
            <span className="min-w-0">
              <Email value={card.email} />
            </span>
          </a>
        </li>
        <li>
          <a href={card.download.href} {...EXT} className={cx(ROW, skin.row, skin.rowHover, 'transition-colors')}>
            <RowIcon icon={FileDown} />
            {card.download.label}
          </a>
        </li>
      </ul>

      <a
        href={card.cta.href}
        {...EXT}
        className="mt-6 flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full bg-hoja-500 px-6 text-[17px] font-bold text-cafe-950 transition-colors hover:bg-hoja-400 lg:mt-8"
      >
        <WhatsAppIcon size={22} aria-hidden="true" />
        {card.cta.label}
      </a>
    </Tile>
  )
}

export default function Contact() {
  const [days, time] = contact.hours.split(': ')
  const proposal = contactPage.cards[0]?.download ?? { label: 'Descargar propuesta comercial', href: links.propuestaComercial }

  return (
    <section aria-labelledby="d3-contact-title" className={cx(WRAP, 'pt-3 lg:pt-4')}>
      <div className={GRID}>
        {/* Título */}
        <Tile
          material="espresso"
          className="d3-rise col-span-2 flex min-h-[320px] flex-col p-6 sm:p-10 md:col-span-6 lg:col-span-8 lg:min-h-[400px] lg:p-12 xl:col-span-6 xl:row-span-2 xl:min-h-[470px] xl:p-14"
          style={{ '--d3-i': 0 }}
        >
          <h1
            id="d3-contact-title"
            className="font-gabarito text-[clamp(3rem,14vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-pergamino-100 lg:text-[clamp(4rem,6.6vw,5.75rem)]"
          >
            {contactPage.title}
          </h1>
          <p className="mt-4 max-w-[17ch] text-[19px] font-medium leading-[1.3] text-cafe-100 sm:max-w-[22ch] lg:mt-6 lg:text-[23px]">
            {contactPage.subtitle}
          </p>
          <Img
            asset={img.mascotPhone}
            className="d3-zoom absolute bottom-0 right-[2%] h-auto w-[150px] origin-bottom sm:w-[210px] lg:right-[5%] lg:w-[236px]"
          />
        </Tile>

        {/* Mapa */}
        <Tile
          material="white"
          className="d3-rise col-span-1 flex min-h-[250px] flex-col gap-2 p-2.5 md:col-span-2 md:row-span-2 lg:col-span-4 lg:row-span-1 lg:p-4 xl:col-span-3 xl:row-span-2"
          style={{ '--d3-i': 1 }}
        >
          <div className="relative min-h-0 flex-1">
            <ColombiaMap className="d3-zoom absolute inset-y-0 left-1/2 h-full -translate-x-1/2" />
          </div>
          <Chip icon={MapPin} className="w-fit">
            {contact.location}
          </Chip>
        </Tile>

        {/* Horario */}
        <Tile
          material="burlap"
          className="d3-rise col-span-1 flex min-h-[250px] flex-col justify-between p-5 md:col-span-4 md:min-h-[190px] md:p-7 lg:col-span-5 lg:p-8 xl:col-span-3"
          style={{ '--d3-i': 2 }}
        >
          <Clock size={30} strokeWidth={2.1} aria-hidden="true" />
          <p className="font-gabarito text-[1.5rem] font-bold leading-[1.05] tracking-[-0.015em] md:text-[1.7rem] lg:text-[1.9rem]">
            <span className="block">{days}</span>
            {time ? (
              <span className="mt-1.5 block whitespace-nowrap text-[0.98rem] font-semibold tracking-normal md:text-[1.25rem] lg:text-[1.35rem]">{time}</span>
            ) : null}
          </p>
        </Tile>

        {/* Correo */}
        <Tile
          as="a"
          href={contact.emailHref}
          material="white"
          className="d3-rise col-span-2 flex min-h-[132px] flex-col justify-between gap-5 p-6 md:col-span-4 md:min-h-[190px] md:p-7 lg:col-span-7 lg:p-8 xl:col-span-3"
          style={{ '--d3-i': 3 }}
        >
          <span className="flex items-start justify-between">
            <Mail size={30} strokeWidth={2.1} aria-hidden="true" />
            <ArrowChip />
          </span>
          <span className="font-gabarito text-[1.25rem] font-bold leading-[1.15] tracking-[-0.01em] sm:text-[1.4rem] lg:text-[1.7rem] xl:text-[1.3rem] 2xl:text-[1.45rem]">
            <Email value={contact.email} />
          </span>
        </Tile>

        {/* Ventas y Soporte técnico */}
        {contactPage.cards.map((card) => (
          <ContactCard key={card.key} card={card} />
        ))}

        {/* Guirnalda (en escritorio queda al centro de la fila) */}
        <Tile material="white" className="col-span-2 min-h-[136px] md:col-span-6 lg:order-2 lg:col-span-4 lg:min-h-[220px]">
          <Garland className="d3-zoom absolute inset-0 origin-top" zoom={470} />
        </Tile>

        {/* Propuesta comercial */}
        <Tile
          as="a"
          href={proposal.href}
          {...EXT}
          material="cereza"
          className="col-span-1 flex min-h-[212px] flex-col justify-between gap-6 p-5 md:col-span-3 md:min-h-[190px] md:p-7 lg:order-1 lg:col-span-4 lg:min-h-[220px] lg:p-8"
        >
          <span className="flex items-start justify-between">
            <FileDown size={36} strokeWidth={2} aria-hidden="true" />
            <ArrowChip className="bg-white/15" />
          </span>
          <span className="max-w-[14ch] font-gabarito text-[1.35rem] font-bold leading-[1.05] tracking-[-0.015em] md:text-[1.7rem] lg:text-[2rem]">
            {proposal.label}
          </span>
        </Tile>

        {/* WhatsApp */}
        <Tile
          as="a"
          href={whatsappFab.href}
          {...EXT}
          material="lima"
          className="col-span-1 flex min-h-[212px] flex-col justify-between gap-6 p-5 md:col-span-3 md:min-h-[190px] md:p-7 lg:order-3 lg:col-span-4 lg:min-h-[220px] lg:p-8"
        >
          <span className="flex items-start justify-between">
            <WhatsAppIcon aria-hidden="true" className="h-9 w-9 lg:h-11 lg:w-11" />
            <ArrowChip className="bg-cafe-950/10" />
          </span>
          <span className="max-w-[16ch] font-gabarito text-[1.35rem] font-bold leading-[1.05] tracking-[-0.015em] md:text-[1.7rem] lg:text-[2rem]">
            {whatsappFab.label}
          </span>
        </Tile>
      </div>
    </section>
  )
}
