import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { features } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { usePrefersReducedMotion } from '../../../shared/motion.jsx'
import { MobileStop, Pin, Title, Wrap } from './ui.jsx'

// Características: un ramal de la ruta con 6 paradas numeradas. La pista se
// desliza en horizontal (dedo, rueda/trackpad, flechas del teclado o los botones).

export default function Features() {
  const scroller = useRef(null)
  const reduced = usePrefersReducedMotion()
  const total = features.items.length
  const [view, setView] = useState({ first: 0, last: 0, atStart: true, atEnd: false })

  const read = useCallback(() => {
    const el = scroller.current
    const card = el?.querySelector('[data-stop]')
    if (!el || !card) return
    const step = card.offsetWidth + (parseFloat(getComputedStyle(card.parentElement).columnGap) || 0)
    const max = el.scrollWidth - el.clientWidth
    const atEnd = el.scrollLeft >= max - 6
    const visible = Math.max(1, Math.floor((el.clientWidth + 24) / step))
    const first = atEnd ? Math.max(0, total - visible) : Math.min(total - 1, Math.round(el.scrollLeft / step))
    const next = { first, last: Math.min(total - 1, first + visible - 1), atStart: el.scrollLeft <= 6, atEnd }
    setView((prev) =>
      prev.first === next.first && prev.last === next.last && prev.atStart === next.atStart && prev.atEnd === next.atEnd
        ? prev
        : next,
    )
  }, [total])

  useEffect(() => {
    const el = scroller.current
    if (!el) return undefined
    let raf = 0
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          read()
        })
    }
    read()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [read])

  const move = (direction) => {
    const el = scroller.current
    const card = el?.querySelector('[data-stop]')
    if (!el || !card) return
    const step = card.offsetWidth + (parseFloat(getComputedStyle(card.parentElement).columnGap) || 0)
    el.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' })
  }

  const controls = (
    <div className="flex items-center gap-5">
      <ol aria-hidden="true" className="flex items-center gap-1.5">
        {features.items.map((item, i) => {
          const on = i >= view.first && i <= view.last
          return (
            <li
              key={item.key}
              className={`h-2.5 rounded-full ${on ? 'w-6 bg-cereza-600' : 'w-2.5 bg-cafe-200'}`}
            />
          )
        })}
      </ol>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={view.atStart}
          aria-label="Paradas anteriores"
          className="d5-btn grid h-[52px] w-[52px] place-items-center rounded-full bg-white text-cafe-950 ring-1 ring-inset ring-cafe-950/25 hover:bg-cafe-50 disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={view.atEnd}
          aria-label="Paradas siguientes"
          className="d5-btn grid h-[52px] w-[52px] place-items-center rounded-full bg-cereza-600 text-white hover:bg-cereza-700 disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  )

  return (
    <section id="caracteristicas" data-route-section className="relative py-20 lg:py-28">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <MobileStop />
            <Title top={features.titleTop} bottom={features.titleBottom}>
              <Pin cap />
            </Title>
          </div>
          <div className="hidden lg:block">{controls}</div>
        </div>
      </Wrap>

      <div className="relative z-[2] mt-10 lg:mt-14">
        <span aria-hidden="true" className="d5-dots-x d5-branch" />
        <span aria-hidden="true" data-route-pin className="d5-pin d5-junction" />
        <div
          ref={scroller}
          role="region"
          aria-label={`${features.titleTop} ${features.titleBottom}: ${total} paradas, desliza para verlas`}
          tabIndex={0}
          className="d5-track relative"
        >
          <ol className="flex w-max gap-4 pb-2 pr-[var(--d5-pad)] lg:gap-6">
            {features.items.map((item, i) => (
              <li key={item.key} data-stop className="flex w-[min(78vw,330px)] shrink-0 snap-start flex-col sm:w-[360px] lg:w-[392px]">
                <span aria-hidden="true" className="d5-stopnum d5-num ml-6 text-[1.375rem] sm:ml-8">
                  {i + 1}
                </span>
                <article className="mt-5 flex grow flex-col rounded-[28px] bg-cafe-50 px-6 pb-8 pt-5 sm:px-8">
                  <div className="mx-auto flex aspect-[314/299] w-[88%] max-w-[300px] items-end">
                    <Img asset={img.features[item.key]} className="h-auto max-h-full w-full object-contain object-bottom" />
                  </div>
                  <h3 className="d5-display mt-5 text-[2.125rem] lg:text-[2.5rem]">
                    <span className="sr-only">Parada {i + 1}: </span>
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[1.0625rem] leading-[1.6] text-cafe-800">{item.body}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Wrap className="mt-7 lg:hidden">{controls}</Wrap>
    </section>
  )
}
