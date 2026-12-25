import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ease } from '../../../shared/three/tools.js'
import { look } from './look.js'

const CAMERA = { position: [0, 0, 5.6] }
const REST = [0.12, -0.35, -0.55]

function Turning() {
  const group = useRef(null)
  const idle = useRef(REST[1])
  useFrame(({ clock }, delta) => {
    const { rotation, position } = group.current
    const t = clock.elapsedTime
    if (look.on) {
      // Vuelve por el camino corto desde el giro en reposo
      const turn = Math.PI * 2
      rotation.y -= Math.round((rotation.y - look.x * 1.35) / turn) * turn
      rotation.y = ease(rotation.y, REST[1] + look.x * 1.35, 6, delta)
      rotation.x = ease(rotation.x, REST[0] + look.y * 1.1, 6, delta)
      idle.current = rotation.y
    } else {
      idle.current += Math.min(delta, 0.1) * 0.7
      rotation.y = idle.current
      rotation.x = ease(rotation.x, REST[0], 3, delta)
    }
    position.y = Math.sin(t * 1.3) * 0.05
  })
  return (
    <group rotation={[0, 0, REST[2]]}>
      <group ref={group} rotation={[REST[0], REST[1], 0]}>
        <Bean tone="tostado" />
      </group>
    </group>
  )
}

export default function BeanScene(props) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight intensity={1.25} />
      <Turning />
    </Stage>
  )
}
