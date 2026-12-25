import { beanGeometry } from './geometry.js'
import { cssColor, skinTexture, useDisposable } from './tools.js'

// Puntos del grano: color de la piel, de la hendidura y brillo.
const TONES = {
  tostado: { skin: 'cafe-800', crease: 'cafe-950', roughness: 0.42, clearcoat: 0.35 },
  oscuro: { skin: 'cafe-900', crease: 'cafe-950', roughness: 0.32, clearcoat: 0.6 },
  cereza: { skin: 'cereza-600', crease: 'cereza-800', roughness: 0.34, clearcoat: 0.5 },
}

/** Grano de café (alto 2, hendidura hacia +Z). `ref` llega al mesh. */
export default function Bean({ tone = 'tostado', detail = 1, ...rest }) {
  const { skin, crease, roughness, clearcoat } = TONES[tone]
  const geometry = useDisposable(() => beanGeometry(cssColor(skin), cssColor(crease), detail), [skin, crease, detail])
  const bump = useDisposable(() => skinTexture(), [])
  return (
    <mesh geometry={geometry} {...rest}>
      <meshPhysicalMaterial vertexColors roughness={roughness} clearcoat={clearcoat} clearcoatRoughness={0.4} bumpMap={bump} bumpScale={1.6} />
    </mesh>
  )
}
