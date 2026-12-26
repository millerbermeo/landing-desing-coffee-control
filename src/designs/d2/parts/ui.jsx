import Img from '../../../shared/Img.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[105rem] px-5 sm:px-8 lg:px-14 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Grano dibujado: separa palabras en las cintas y marca los rótulos. */
export function Grain({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 32" className={`shrink-0 ${className}`} fill="currentColor">
      <path d="M10.600 1.100C4.600 2 1 8.600 1 16s3.900 14.200 9.900 14.900c-2.600-4.600-1.900-8.600.2-12.600 2.100-4 2.800-9.500-.5-17.200Z" />
      <path d="M13.800 1.100c2.900 7.800 2.200 13.600.1 17.700-2 3.900-2.600 7.500-.3 12.100C19.500 30.200 23 23.600 23 16S19.600 1.900 13.800 1.100Z" />
    </svg>
  )
}

/** Folio de revista: número de capítulo, raya y nombre. */
export function Folio({ n, children, className = '' }) {
  return (
    <p className={`flex items-center gap-4 text-[0.9375rem] font-bold ${className}`}>
      <span aria-hidden="true" className="d2-type tabular-nums">
        {n}
      </span>
      <span aria-hidden="true" data-rule className="h-px w-12 origin-left bg-current lg:w-24" />
      <span>{children}</span>
    </p>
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
