import { use, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Sack from '../../../shared/three/Sack.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ease, random } from '../../../shared/three/tools.js'
import { cargo } from './cargo.js'

// El lienzo es 1,5 veces el hueco del costal (ver Home.jsx): la cámara se aleja
// lo mismo y así el costal mide igual que en el póster y los granos tienen aire.
const CAMERA = { position: [0, 0.225, 7.8] }
const PRINT = { lines: ['COFFEE', 'CONTROL'], font: '"Big Shoulders Stencil Variable"', ink: 'cafe-950' }
// La estampa se pinta en un canvas: la fuente tiene que estar lista antes.
const font = document.fonts.load(`900 100px ${PRINT.font}`, PRINT.lines.join('')).catch(() => null)

function Turning() {
  const group = useRef(null)
  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    const { rotation } = group.current
    rotation.y = ease(rotation.y, -0.38 + cargo.turn * Math.PI * 2 + Math.sin(t * 0.6) * 0.07, 7, delta)
    rotation.z = Math.sin(t * 0.8) * 0.012
  })
  return (
    <group ref={group} rotation={[0.04, -0.38, 0]}>
      <Sack print={PRINT} />
    </group>
  )
}

/* Granos en órbita: pasan por delante y por detrás del costal. */
function Orbit() {
  const group = useRef(null)
  const beans = useMemo(() => {
    const rnd = random(31)
    return Array.from({ length: 11 }, (_, i) => ({
      angle: (i / 11) * Math.PI * 2 + rnd() * 0.4,
      radius: 1.2 + rnd() * 0.45,
      y: -0.9 + rnd() * 2.1,
      size: 0.07 + rnd() * 0.07,
      tone: i % 3 === 0 ? 'cereza' : i % 3 === 1 ? 'tostado' : 'oscuro',
    }))
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((mesh, i) => {
      const b = beans[i]
      const a = b.angle + t * 0.16 + cargo.turn * Math.PI * 1.4
      mesh.position.set(Math.cos(a) * b.radius, b.y + Math.sin(t * 0.7 + i) * 0.07, Math.sin(a) * b.radius * 0.75)
      mesh.rotation.set(a * 2 + i, a + t * 0.3, i)
    })
  })

  return (
    <group ref={group}>
      {beans.map((b, i) => (
        <Bean key={i} tone={b.tone} detail={0.4} scale={b.size} />
      ))}
    </group>
  )
}

export default function SackScene(props) {
  use(font)
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight intensity={1.05} />
      <Turning />
      <Orbit />
    </Stage>
  )
}
