import { lazy, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import Scene3D from '../../../shared/three/Scene3D.jsx'
import beanPoster from '../three/grano.webp'
import { Tile } from './ui.jsx'

const BeanScene = lazy(() => import('../three/BeanScene.jsx'))

const ROASTS = [
  { tone: 'tostado', label: 'Tueste medio' },
  { tone: 'oscuro', label: 'Tueste oscuro' },
  { tone: 'cereza', label: 'En cereza' },
]

/** El grano gira hacia el cursor y cambia de estado al tocar la pieza. */
export default function BeanTile({ span }) {
  const [turn, setTurn] = useState(0)
  const roast = ROASTS[turn % ROASTS.length]
  return (
    <Tile data-bean-card span={span} tone="burlap" className="min-h-[14.375rem]">
      <span aria-hidden="true" className="d3-plate" />
      <Scene3D scene={BeanScene} tone={roast.tone} turn={turn} poster={beanPoster} posterClassName="p-[18%]" className="!absolute inset-0" />
      <button
        type="button"
        onClick={() => setTurn((n) => n + 1)}
        className="d3-chip absolute bottom-3 left-3 after:absolute after:-inset-1 sm:bottom-4 sm:left-4"
        data-cover
      >
        <RefreshCw aria-hidden="true" size="0.9375rem" strokeWidth={2.6} className="shrink-0 transition-transform duration-500" style={{ transform: `rotate(${turn * 180}deg)` }} />
        <span aria-live="polite">{roast.label}</span>
        <span className="sr-only">. Cambiar el grano</span>
      </button>
    </Tile>
  )
}
