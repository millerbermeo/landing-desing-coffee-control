import { lazy, useEffect, useState } from 'react'
import { ArrowUpRight, FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { contact, contactPage, officeHours } from '../../data/content.js'
import { bg, img } from '../../data/assets.js'
import Scene3D from '../../shared/three/Scene3D.jsx'
import roastPoster from './three/tueste.webp'
import { Container, WhatsAppLink, external } from './parts/ui.jsx'

const RoastScene = lazy(() => import('./three/RoastScene.jsx'))

// ¿Estamos dentro del horario publicado? Se mira en hora de Colombia.
function isOpen(now = new Date()) {
  const local = new Date(now.toLocaleString('en-US', { timeZone: officeHours.timeZone }))
  return officeHours.days.includes(local.getDay()) && local.getHours() >= officeHours.from && local.getHours() < officeHours.to
}

function useOpen() {
  const [open, setOpen] = useState(isOpen)
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpen()), 60000)
    return () => clearInterval(id)
  }, [])
  return open
}

function Row({ icon: Icon, label, href, children, ...rest }) {
  const body = (
    <>
      <Icon aria-hidden="true" size="1.25rem" className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block text-[0.8125rem] font-semibold">{label}</span>
        <span className="block text-[1.0625rem] font-extrabold lg:text-[1.25rem]">{children}</span>
      </span>
      {href ? <ArrowUpRight aria-hidden="true" size="1.25rem" className="d2-flecha shrink-0" /> : null}
    </>
  )
  const cls = 'flex min-h-[5rem] items-center gap-4 py-3'
  return (
    <li className="d2-renglon">
      {href ? (
        <a href={href} className={`d2-fila ${cls}`} {...rest}>
          {body}
        </a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </li>
  )
}

export default function Contact() {
  const open = useOpen()
  return (
    <div className="overflow-x-clip pb-24 pt-[6rem] lg:pb-40 lg:pt-[14svh]">
      <div className="d2-hero relative">
        <div data-roast className="d2-roast d2-roast-contacto">
          <Scene3D scene={RoastScene} poster={roastPoster} className="relative h-full w-full" />
        </div>
        <Container className="relative">
          <h1 className="d2-type d2-sombra cc-line-mask overflow-clip whitespace-nowrap text-[10.6vw] text-cafe-50 lg:text-[10.8vw] min-[1680px]:text-[11.7rem]">
            <span data-line className="block">
              {contactPage.title}
            </span>
          </h1>
          <p data-hero-fade className="mt-6 max-w-[22rem] text-[1.375rem] leading-snug text-pergamino-200 lg:mt-10 lg:max-w-[32rem] lg:text-[2rem]">
            {contactPage.subtitle}
          </p>
        </Container>
      </div>

      {/* Horario y lugar, sobre fique */}
      <Container className="relative mt-12 lg:mt-24">
        <div data-hero-fade className="cc-claro d2-fique overflow-clip rounded-[0.875rem] bg-fique-300 p-3 text-cafe-950 lg:p-5" style={{ backgroundImage: bg(img.burlap) }}>
          <dl className="grid gap-3 md:grid-cols-3">
            {[
              ['Horario de oficina', contact.hours],
              ['Dónde estamos', contact.location],
            ].map(([term, value]) => (
              <div key={term} className="rounded-[0.625rem] bg-cafe-50 px-6 py-5 lg:px-8 lg:py-6">
                <dt className="text-[0.875rem] font-bold text-cafe-700">{term}</dt>
                <dd className="mt-1 text-[1.125rem] font-extrabold lg:text-[1.25rem]">{value}</dd>
              </div>
            ))}
            <div className="rounded-[0.625rem] bg-cafe-950 px-6 py-5 text-cafe-50 lg:px-8 lg:py-6">
              <dt className="text-[0.875rem] font-bold text-cafe-300">Ahora mismo</dt>
              <dd className="mt-1 flex items-center gap-3 text-[1.125rem] font-extrabold lg:text-[1.25rem]">
                <span aria-hidden="true" data-on={open} className="d2-punto shrink-0" />
                {open ? 'En horario de oficina' : 'Fuera del horario de oficina'}
              </dd>
            </div>
          </dl>
        </div>
      </Container>

      <Container as="ul" className="mt-6 grid gap-6 lg:grid-cols-2">
        {contactPage.cards.map((card, i) => (
          <li key={card.key} data-fade className={`flex flex-col rounded-[0.875rem] p-6 sm:p-9 lg:p-12 ${i ? 'd2-s-brasa cc-oscuro border border-cafe-800' : 'cc-claro bg-pergamino-200 text-cafe-950'}`}>
            <h2 className={`d2-type text-[8vw] sm:text-[3rem] lg:text-[min(3.6vw,4rem)] ${i ? 'text-pergamino-200' : 'd2-thin'}`}>{card.title}</h2>
            <ul className="mt-8 flex-1 lg:mt-12">
              <Row icon={MapPin} label="Ubicación">
                {card.location}
              </Row>
              <Row icon={Phone} label="Teléfono" href={card.phoneHref}>
                {card.phoneDisplay}
              </Row>
              <Row icon={Mail} label="Correo" href={card.emailHref}>
                {card.email.split('@')[0]}@<wbr />
                {card.email.split('@')[1]}
              </Row>
              <Row icon={FileDown} label="Documento" href={card.download.href} {...external}>
                {card.download.label}
              </Row>
            </ul>
            <WhatsAppLink href={card.cta.href} className="mt-6 w-full">
              {card.cta.label}
            </WhatsAppLink>
          </li>
        ))}
      </Container>
    </div>
  )
}
