import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ease } from '../../../shared/three/tools.js'
import { look } from './look.js'

const CAMERA = { position: [0, 0, 5.6] }
const REST = [0.12, -0.35, -0.55]

// Granos pequeños en órbita: ángulo inicial, radio, altura, tamaño y estado
const MOONS = [
  { a: 0.4, r: 1.12, y: 0.66, s: 0.17, tone: 'tostado' },
  { a: 2.1, r: 1.02, y: -0.62, s: 0.13, tone: 'oscuro' },
  { a: 3.5, r: 1.16, y: 0.2, s: 0.11, tone: 'cereza' },
  { a: 5.2, r: 0.98, y: -0.2, s: 0.15, tone: 'tostado' },
]

function Turning({ tone, turn }) {
  const group = useRef(null)
  const idle = useRef(REST[1])
  const kick = useRef(0) // impulso de giro al cambiar de grano
  const pop = useRef(1)
  useEffect(() => {
    if (!turn) return
    kick.current = 11
    pop.current = 0.72
  }, [turn])

  useFrame(({ clock }, delta) => {
    const { rotation, position, scale } = group.current
    const t = clock.elapsedTime
    const step = Math.min(delta, 0.1)
    kick.current = ease(kick.current, 0, 3.5, delta)
    pop.current = ease(pop.current, 1, 7, delta)
    scale.setScalar(0.84 * pop.current)
    if (look.on && kick.current < 0.4) {
      // Vuelve por el camino corto desde el giro en reposo
      const full = Math.PI * 2
      const goal = REST[1] + look.x * 1.35 + look.scroll
      rotation.y -= Math.round((rotation.y - goal) / full) * full
      rotation.y = ease(rotation.y, goal, 6, delta)
      rotation.x = ease(rotation.x, REST[0] + look.y * 1.1, 6, delta)
      idle.current = rotation.y - look.scroll
    } else {
      idle.current += step * (0.55 + kick.current)
      rotation.y = idle.current + look.scroll
      rotation.x = ease(rotation.x, REST[0], 3, delta)
    }
    position.y = Math.sin(t * 1.3) * 0.05
  })
  return (
    <group rotation={[0, 0, REST[2]]}>
      <group ref={group} rotation={[REST[0], REST[1], 0]}>
        <Bean tone={tone} />
      </group>
    </group>
  )
}

function Moons() {
  const ref = useRef([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.32 + look.scroll * 0.6
    MOONS.forEach((m, i) => {
      const mesh = ref.current[i]
      if (!mesh) return
      const a = m.a + t
      mesh.position.set(Math.cos(a) * m.r - look.x * 0.08 * (i + 1) * 0.5, m.y + Math.sin(t * 2 + i) * 0.06, Math.sin(a) * 0.9)
      mesh.rotation.set(t * (1 + i * 0.3), t * 1.6 + i, i)
    })
  })
  return MOONS.map((m, i) => (
    <group key={m.a} ref={(el) => (ref.current[i] = el)} scale={m.s}>
      <Bean tone={m.tone} detail={0.3} />
    </group>
  ))
}

export default function BeanScene({ tone = 'tostado', turn = 0, ...props }) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight intensity={1.3} />
      <Turning tone={tone} turn={turn} />
      <Moons />
    </Stage>
  )
}
