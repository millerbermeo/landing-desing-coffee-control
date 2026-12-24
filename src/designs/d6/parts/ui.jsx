import { Check } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Botón. `tone`: cafe (principal) · linea (secundario) · claro (sobre bandas) · wa (contacto). */
export function Button({ tone = 'cafe', icon: Icon, page, section, href, className = '', children, ...rest }) {
  const Lead = tone === 'wa' ? WhatsAppIcon : Icon
  const cls = `d6-btn d6-btn-${tone} ${className}`
  const inner = (
    <>
      {Lead ? <Lead aria-hidden="true" className="h-[18px] w-[18px] shrink-0" /> : null}
      <span>{children}</span>
    </>
  )
  return page ? (
    <PageLink page={page} section={section} className={cls} {...rest}>
      {inner}
    </PageLink>
  ) : (
    <a href={href} {...external} className={cls} {...rest}>
      {inner}
    </a>
  )
}

/** Titular con un tramo subrayado a brocha. Si `hi` no está en el texto, sale liso. */
export function Title({ as: Tag = 'h2', text, hi, className = '', ...rest }) {
  const at = hi ? text.lastIndexOf(hi) : -1
  return (
    <Tag className={`d6-title ${className}`} {...rest}>
      {at < 0 ? (
        text
      ) : (
        <>
          {text.slice(0, at)}
          <span className="d6-hi" data-stroke>
            {hi}
          </span>
          {text.slice(at + hi.length)}
        </>
      )}
    </Tag>
  )
}

export function Pill({ className = '', children }) {
  return <p className={`d6-pill ${className}`}>{children}</p>
}

/** Rótulo inclinado, como el letrero de un local. */
export function Sign({ as: Tag = 'h3', icon: Icon, tone = 'cafe', className = '', children }) {
  return (
    <Tag data-sign className={`d6-sign d6-sign-${tone} ${className}`}>
      {Icon ? <Icon aria-hidden="true" className="h-[1.15em] w-[1.15em] shrink-0" strokeWidth={2.4} /> : null}
      <span>{children}</span>
    </Tag>
  )
}

/** Nota a mano con su trazo. Es un adorno: no la leen los lectores de pantalla. */
export function Note({ className = '', children }) {
  return (
    <p aria-hidden="true" data-note className={`d6-note ${className}`}>
      <span data-stroke>{children}</span>
    </p>
  )
}

export function Tick({ className = '' }) {
  return (
    <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${className}`}>
      <Check size={13} strokeWidth={3.4} />
    </span>
  )
}

/** Curvas de fondo de las bandas. Heredan el color del texto. */
export function Waves({ className = '' }) {
  return (
    <svg aria-hidden="true" data-waves viewBox="0 0 1440 400" preserveAspectRatio="none" className={`pointer-events-none absolute inset-y-0 -left-[4%] h-full w-[108%] ${className}`}>
      <path d="M0 0H520C430 150 250 170 0 330Z" fill="currentColor" opacity=".07" />
      <path d="M1440 400H720c190-40 300-250 720-290Z" fill="currentColor" opacity=".07" />
      <path d="M1440 400H1010c150-60 240-170 430-190Z" fill="currentColor" opacity=".06" />
    </svg>
  )
}
