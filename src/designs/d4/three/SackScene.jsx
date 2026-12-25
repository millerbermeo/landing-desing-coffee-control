import { use, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Sack from '../../../shared/three/Sack.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ease } from '../../../shared/three/tools.js'
import { cargo } from './cargo.js'

const CAMERA = { position: [0, 0.15, 5.2] }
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

export default function SackScene(props) {
  use(font)
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight intensity={1.05} />
      <Turning />
    </Stage>
  )
}
