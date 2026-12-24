import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-14 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Rótulo que rueda al pasar el cursor sobre su enlace o botón. */
export function Roll({ children }) {
  return (
    <span className="d2-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export function WhatsAppLink({ href, children, tone = 'wa', className = '', after, ...rest }) {
  return (
    <a href={href} {...external} className={`d2-btn d2-btn-${tone} ${className}`} {...rest}>
      <WhatsAppIcon aria-hidden="true" className="h-5 w-5" />
      <Roll>{children}</Roll>
      {after}
    </a>
  )
}

/**
 * Imagen que aparece con máscara: el marco y su contenido se mueven en sentidos
 * opuestos, así la foto se descubre sin animar clip-path.
 */
export function Masked({ asset, alt, className = '', imgClassName = 'h-full w-full object-cover', eager = false, children }) {
  return (
    <div data-mask className={`overflow-clip ${className}`}>
      <div data-mask-in className="h-full w-full">
        {children ?? <Img data-mask-img asset={asset} alt={alt} eager={eager} className={imgClassName} />}
      </div>
    </div>
  )
}

/**
 * Titular por palabras: reparte el texto en `rows` renglones de largo parecido y
 * alterna el peso. Cada renglón lleva data-slide para desplazarse con el scroll.
 */
export function splitRows(text, rows) {
  const words = text.split(' ')
  const target = text.length / rows
  const out = ['']
  words.forEach((word, i) => {
    const line = out[out.length - 1]
    const left = words.length - i
    const mustBreak = left === rows - out.length
    if (line && out.length < rows && (mustBreak || line.length + word.length / 2 > target)) out.push(word)
    else out[out.length - 1] = line ? `${line} ${word}` : word
  })
  return out
}

export function Headline({ as: Tag = 'h2', text, rows = 2, className = '', thinFirst = true, indents = [], slides = [] }) {
  return (
    <Tag className={`d2-type ${className}`}>
      {splitRows(text, rows).map((line, i) => (
        <span key={line} data-slide={slides[i] ?? 0} className="block pl-[calc(var(--in)*0.4)] lg:pl-[var(--in)]" style={{ '--in': indents[i] ?? '0px' }}>
          <span className="cc-line-mask block overflow-clip">
            <span data-line className={`block ${(i % 2 === 0) === thinFirst ? 'd2-thin' : ''}`}>
              {line}{' '}
            </span>
          </span>
        </span>
      ))}
    </Tag>
  )
}
