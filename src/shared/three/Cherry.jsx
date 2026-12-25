import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CatmullRomCurve3, Color, DoubleSide, TubeGeometry, Vector3 } from 'three'
import Bean from './Bean.jsx'
import { cherryHalfGeometry } from './geometry.js'
import { cssColor, skinTexture, smooth, useDisposable } from './tools.js'

// Maduración de la piel. Después de la última parada la cáscara se abre y deja
// ver el grano tostado.
const SKIN = [
  [0, 'hoja-700'],
  [0.22, 'hoja-600'],
  [0.36, 'pergamino-500'],
  [0.5, 'cereza-400'],
  [0.64, 'cereza-600'],
  [1, 'cereza-700'],
]

/** Cereza de café. `state.ripe` va de 0 (verde) a 1 (tostada) y lo mueve el scroll. */
export default function Cherry({ state, ...rest }) {
  const halves = [useRef(null), useRef(null)]
  const bean = useRef(null)
  const stem = useRef(null)
  const left = useDisposable(() => cherryHalfGeometry(-1), [])
  const right = useDisposable(() => cherryHalfGeometry(1), [])
  const bump = useDisposable(() => skinTexture(3), [])
  const twig = useDisposable(
    () => new TubeGeometry(new CatmullRomCurve3([new Vector3(0, 0.86, 0), new Vector3(0.02, 1.15, 0), new Vector3(0.16, 1.5, 0.04)]), 24, 0.055, 10),
    [],
  )
  const stops = useMemo(() => SKIN.map(([at, name]) => [at, cssColor(name)]), [])
  const color = useMemo(() => new Color(), [])

  useFrame(() => {
    const ripe = state.ripe
    let k = 0
    while (k < stops.length - 2 && ripe > stops[k + 1][0]) k += 1
    color.lerpColors(stops[k][1], stops[k + 1][1], smooth(ripe, stops[k][0], stops[k + 1][0]))
    const open = smooth(ripe, 0.68, 0.96)
    halves.forEach(({ current: mesh }, i) => {
      const side = i ? 1 : -1
      mesh.position.set(side * open * 1.15, -open * 0.5, 0)
      mesh.rotation.z = -side * open * 0.9
      mesh.material.color.copy(color)
      mesh.material.opacity = 1 - smooth(open, 0.45, 1)
      mesh.visible = open < 0.995
    })
    stem.current.visible = open < 0.6
    stem.current.position.y = open * 0.9
    stem.current.material.opacity = 1 - smooth(open, 0, 0.55)
    bean.current.visible = open > 0.001
    bean.current.scale.setScalar(0.72 + open * 0.33)
  })

  return (
    <group {...rest}>
      {[left, right].map((geometry, i) => (
        <mesh key={i ? 'right' : 'left'} ref={halves[i]} geometry={geometry}>
          <meshPhysicalMaterial transparent side={DoubleSide} roughness={0.3} clearcoat={0.7} clearcoatRoughness={0.25} bumpMap={bump} bumpScale={0.6} />
        </mesh>
      ))}
      <mesh ref={stem} geometry={twig}>
        <meshStandardMaterial transparent color={cssColor('hoja-800')} roughness={0.7} />
      </mesh>
      <Bean ref={bean} tone="tostado" />
    </group>
  )
}
