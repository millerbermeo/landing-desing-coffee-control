import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[97.5rem] px-5 sm:px-8 lg:px-16 ${className}`} {...rest}>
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
  sun: { '--face': 'rgb(var(--pergamino-200))', color: 'rgb(var(--cafe-950))' },
  wa: { '--face': 'rgb(var(--wa-fondo))', '--face-hover': 'rgb(var(--wa-hover))', color: 'rgb(var(--wa-texto))' },
}

export function Button({ tone = 'sun', page, section, href, wrapClassName = '', className = '', children, ...rest }) {
  const cls = `d4-btn w-full ${className}`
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
      <WhatsAppIcon aria-hidden="true" className="h-[1.375rem] w-[1.375rem]" />
      {children}
    </Button>
  )
}

/** Franja densa de follaje: funciona sobre fondos oscuros. La imagen (follaje.jpg)
    se repite sin que se note la unión. */
export function Foliage({ className = '', ...rest }) {
  return (
    <div
      aria-hidden="true"
      className={`d4-foliage ${className}`}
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

/** Copia un dato al portapapeles y lo confirma en el mismo botón. */
export function CopyButton({ value, what, className = '' }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return undefined
    const timer = setTimeout(() => setDone(false), 2200)
    return () => clearTimeout(timer)
  }, [done])

  const copy = () => navigator.clipboard?.writeText(value).then(() => setDone(true), () => {})

  return (
    <button type="button" onClick={copy} className={`d4-copybtn d4-cap ${className}`} data-done={done ? '' : undefined}>
      {done ? <Check aria-hidden="true" size="1.125rem" strokeWidth={3} /> : <Copy aria-hidden="true" size="1.125rem" strokeWidth={2.4} />}
      <span aria-live="polite">{done ? 'Copiado' : 'Copiar'}</span>
      <span className="sr-only"> {what}</span>
    </button>
  )
}
