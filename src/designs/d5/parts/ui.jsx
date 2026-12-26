import { lazy, useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { PageLink } from '../../../app/AppContext.jsx'
import { WhatsAppIcon } from '../../../shared/icons.jsx'
import Scene3D from '../../../shared/three/Scene3D.jsx'
import beanPoster from '../three/grano.webp'

const TripScene = lazy(() => import('../three/TripScene.jsx'))

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-[92.5rem] px-6 sm:px-10 lg:px-20 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Rótulo de sección: un punto de la ruta y dos o tres palabras. */
export function Kicker({ className = '', children }) {
  return (
    <p data-fade className={`d5-kicker ${className}`}>
      {children}
    </p>
  )
}

/** Copia un dato al portapapeles y lo confirma en el mismo botón. */
export function CopyButton({ value, label, className = '' }) {
  const [state, setState] = useState('idle')
  useEffect(() => {
    if (state === 'idle') return undefined
    const t = setTimeout(() => setState('idle'), 2200)
    return () => clearTimeout(t)
  }, [state])
  const copy = () => (navigator.clipboard?.writeText(value) ?? Promise.reject()).then(() => setState('ok'), () => setState('error'))
  const Icon = state === 'ok' ? Check : Copy
  return (
    <button type="button" onClick={copy} data-state={state} className={`d5-copy ${className}`}>
      <Icon aria-hidden="true" size="1rem" strokeWidth={2.2} />
      <span aria-live="polite">{state === 'ok' ? 'Copiado' : state === 'error' ? 'No se pudo copiar' : label}</span>
    </button>
  )
}

/** El grano plano: cursor y señal de los enlaces de Contacto. */
export function Bean({ size = 22, className = '', ...rest }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 30" width={`${size / 16}rem`} height={`${(size * 30) / 22 / 16}rem`} className={className} {...rest}>
      <ellipse cx="11" cy="15" rx="10" ry="14" fill="rgb(var(--cereza-600))" />
      <path d="M12.5 1.6c-5 5 3.6 8.2-1.2 13.4s2.6 8.4-1.6 13.4" fill="none" stroke="rgb(var(--fondo-ruta))" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** El grano 3D de la ruta: hay uno solo y motion.js lo lleva por toda la página. */
export function Traveler() {
  return (
    <div aria-hidden="true" data-traveler className="d5-traveler">
      <Scene3D scene={TripScene} poster={beanPoster} className="relative h-full w-full" />
    </div>
  )
}

/** Con menos movimiento no hay viaje: el grano queda quieto al final de la línea. */
export function StillBean() {
  return <img src={beanPoster} alt="" className="d5-still absolute right-0 top-1/2 h-9 w-9 -translate-y-1/2" />
}

/** Botón magnético: motion.js mueve el contenedor y, un poco más, el texto. */
export function Button({ ghost = false, whatsapp = false, page, section, href, className = '', wrapClassName = '', children, ...rest }) {
  const cls = `d5-btn w-full ${whatsapp ? 'd5-btn-wa' : ghost ? 'd5-btn-ghost' : ''} ${className}`
  const inner = (
    <>
      {whatsapp ? <WhatsAppIcon aria-hidden="true" className="h-5 w-5 shrink-0" /> : null}
      <span>{children}</span>
    </>
  )
  return (
    <span data-magnet className={`inline-flex ${wrapClassName}`}>
      {page ? (
        <PageLink page={page} section={section} className={cls} {...rest}>
          {inner}
        </PageLink>
      ) : (
        <a href={href} {...external} className={cls} {...rest}>
          {inner}
        </a>
      )}
    </span>
  )
}

/** Cifra grande que cuenta al entrar, con su rótulo. El texto de al lado ya la
    dice, por eso se oculta a los lectores de pantalla. */
export function Count({ stat, className = '', labelClassName = '' }) {
  const { prefix, value, suffix, label } = stat
  return (
    <div aria-hidden="true" className="d5-count">
      <p className={`d5-num text-cereza-600 ${className}`}>
        {prefix}
        <span data-count={value}>{value}</span>
        {suffix}
      </p>
      <p data-fade className={`text-balance font-semibold leading-[1.15] tracking-[-0.02em] ${labelClassName}`}>
        {label}
      </p>
    </div>
  )
}
