import { bg, img } from '../../../data/assets.js'
import { PageLink } from '../../../app/AppContext.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-16 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Capa de una escena. `depth` dice cuánto se desplaza con el cursor: negativo se
 * aleja, positivo se acerca. El movimiento lo aplica motion.js.
 */
export function Layer({ depth = 0.2, className = '', children, ...rest }) {
  return (
    <div data-depth={depth} className={className} {...rest}>
      {children}
    </div>
  )
}

const FACE = {
  sun: { '--face': 'rgb(var(--pergamino-300))' },
  wa: { '--face': 'rgb(var(--hoja-500))' },
}

export function Button({ tone = 'sun', page, section, href, wrapClassName = '', className = '', children, ...rest }) {
  const cls = `d4-btn w-full text-cafe-950 ${className}`
  return (
    <span className={`d4-btn-wrap ${wrapClassName}`}>
      {page ? (
        <PageLink page={page} section={section} className={cls} style={FACE[tone]} {...rest}>
          {children}
        </PageLink>
      ) : (
        <a href={href} {...external} className={cls} style={FACE[tone]} {...rest}>
          {children}
        </a>
      )}
    </span>
  )
}

export function WhatsAppButton({ children, ...rest }) {
  return (
    <Button tone="wa" {...rest}>
      <WhatsAppIcon aria-hidden="true" className="h-[22px] w-[22px]" />
      {children}
    </Button>
  )
}

/** Franja densa de follaje: funciona sobre fondos oscuros porque no tiene blanco. */
export function Foliage({ className = '', ...rest }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-repeat-x ${className}`}
      style={{ backgroundImage: bg(img.foliage), backgroundSize: 'auto 880%', backgroundPosition: 'left top' }}
      {...rest}
    />
  )
}

/** Titular en estarcido por renglones; cada uno llega desde el fondo. */
export function Stamp({ as: Tag = 'h2', lines, className = '', ...rest }) {
  return (
    <Tag className={`d4-type ${className}`} {...rest}>
      {lines.map((line) => (
        <span key={line} data-stamp className="block">
          {line}{' '}
        </span>
      ))}
    </Tag>
  )
}

/** Reparte un texto en `n` renglones de largo parecido. */
export function rows(text, n) {
  const words = text.split(' ')
  const goal = text.length / n
  const out = ['']
  words.forEach((w, i) => {
    const cur = out[out.length - 1]
    const mustBreak = words.length - i === n - out.length
    if (cur && out.length < n && (mustBreak || cur.length + w.length / 2 > goal)) out.push(w)
    else out[out.length - 1] = cur ? `${cur} ${w}` : w
  })
  return out
}
