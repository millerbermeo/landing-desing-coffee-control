import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ease, random } from '../../../shared/three/tools.js'

const CAMERA = { position: [0, 0, 10] }
const TONES = ['tostado', 'tostado', 'oscuro', 'cereza']

/* Granos suspendidos a distintas distancias: los de cerca se mueven más con el
   cursor, y eso es lo que da la profundidad. */
function Field({ count }) {
  const group = useRef(null)
  const aim = useRef({ x: 0, y: 0 })
  const { width, height } = useThree((s) => s.viewport)
  const beans = useMemo(() => {
    const rnd = random(23)
    return Array.from({ length: count }, (_, i) => ({
      // repartidos en franjas para que no se amontonen
      x: (i + 0.2 + rnd() * 0.6) / count - 0.5,
      y: rnd() - 0.5,
      z: -5 + rnd() * 7,
      size: 0.11 + rnd() * 0.12,
      spin: 0.12 + rnd() * 0.3,
      phase: rnd() * 6.28,
      tone: TONES[i % TONES.length],
    }))
  }, [count])

  useEffect(() => {
    const move = (e) => {
      aim.current.x = e.clientX / window.innerWidth - 0.5
      aim.current.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    group.current.children.forEach((mesh, i) => {
      const b = beans[i]
      const near = (b.z + 6) / 8
      mesh.position.x = ease(mesh.position.x, b.x * width * 1.1 - aim.current.x * near * 1.2, 3, delta)
      mesh.position.y = ease(mesh.position.y, b.y * height + Math.sin(t * b.spin + b.phase) * 0.35 + aim.current.y * near * 0.8, 3, delta)
      mesh.rotation.x = b.phase + t * b.spin
      mesh.rotation.y = b.phase * 2 + t * b.spin * 0.7
    })
  })

  return (
    <group ref={group}>
      {beans.map((b, i) => (
        <Bean key={i} tone={b.tone} detail={0.45} scale={b.size} position={[b.x * width, b.y * height, b.z]} />
      ))}
    </group>
  )
}

export default function BeanDrift({ count = 16, ...props }) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight intensity={0.95} />
      <Field count={count} />
    </Stage>
  )
}
