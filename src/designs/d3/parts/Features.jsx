import { features } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { GRID, SectionTitle, Tile, WRAP, cx } from './ui.jsx'

// Cómo se coloca cada característica en el mosaico.
//   span       → columnas que ocupa (tableta: 6 · escritorio: 12)
//   textFirst  → en baldosas angostas, texto arriba y foto abajo
//   photoRight → en baldosas anchas, la foto va a la derecha
//   compact    → en móvil, foto pequeña a un lado (las demás van con foto grande)
//   well       → color del nicho claro que enmarca la foto en baldosas oscuras
const PLACEMENT = {
  inventarios: { material: 'white', span: 'md:col-span-6 lg:col-span-8', photoRight: true },
  trazabilidad: { material: 'espresso', span: 'md:col-span-3 lg:col-span-4', compact: true, well: 'bg-pergamino-200' },
  liquidacion: { material: 'pergamino', span: 'md:col-span-3 lg:col-span-4', compact: true, textFirst: true },
  cafeteros: { material: 'hoja', span: 'md:col-span-3 lg:col-span-4', well: 'bg-pergamino-100' },
  transformacion: { material: 'burlap', span: 'md:col-span-3 lg:col-span-6', compact: true },
  ventas: { material: 'white', span: 'md:col-span-6 lg:col-span-6', compact: true, photoRight: true },
}

function FeatureTile({ item }) {
  const place = PLACEMENT[item.key] ?? { material: 'white', span: 'md:col-span-3 lg:col-span-4' }
  const dark = place.material === 'espresso' || place.material === 'hoja'
  return (
    <Tile as="article" material={place.material} className={cx('d3-feat col-span-2 p-5 sm:p-8 lg:p-9', place.span)}>
      <div
        className="d3-feat-in"
        data-compact={place.compact ? '' : undefined}
        data-text-first={place.textFirst ? '' : undefined}
        data-photo-right={place.photoRight ? '' : undefined}
      >
        <div
          className={cx('d3-feat-photo', place.well && cx('rounded-[18px] p-1.5 md:rounded-[24px] md:p-4', place.well))}
          data-well={place.well ? '' : undefined}
        >
          <Img asset={img.features[item.key]} className="d3-zoom relative mx-auto h-auto w-full max-w-[250px]" />
        </div>
        <div className="min-w-0">
          <h3 className="font-gabarito text-[1.65rem] font-bold leading-none tracking-[-0.015em] lg:text-[2rem]">{item.title}</h3>
          <p
            className={cx(
              'mt-3 max-w-[46ch] text-[16px] leading-[1.55] lg:text-[17px]',
              dark ? 'text-white/90' : place.material === 'burlap' ? 'font-medium text-cafe-950' : 'text-cafe-900',
            )}
          >
            {item.body}
          </p>
        </div>
      </div>
    </Tile>
  )
}

export default function Features() {
  return (
    <section id="caracteristicas" aria-labelledby="d3-features-title" className={cx(WRAP, 'mt-20 lg:mt-28')}>
      <div className={GRID}>
        <div className="col-span-2 flex items-end pb-2 md:col-span-6 lg:col-span-4 lg:pb-6 lg:pl-2">
          <SectionTitle id="d3-features-title" top={features.titleTop} bottom={features.titleBottom} />
        </div>
        {features.items.map((item) => (
          <FeatureTile key={item.key} item={item} />
        ))}
      </div>
    </section>
  )
}
