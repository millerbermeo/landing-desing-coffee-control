import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'

// Granos que flotan a los lados del titular en la portada. Solo ocupan los
// márgenes: la franja del centro es del texto. Siguen un poco al cursor, los de
// adelante más que los de atrás.
const CAMERA = { position: [0, 0, 10] }

// [x, y] en fracciones del ancho y del alto · z · escala · tono · fase
const BEANS = [
  [-0.4, 0.06, 0.4, 0.3, 'tostado', 0],
  [-0.3, -0.27, -1.2, 0.2, 'cereza', 1.7],
  [-0.39, -0.25, 1.1, 0.2, 'oscuro', 3.1],
  [-0.39, 0.2, -2.6, 0.16, 'tostado', 4.4],
  [0.3, -0.29, 0.6, 0.24, 'tostado', 2.2],
  [0.45, -0.17, -1.4, 0.18, 'cereza', 5.3],
]

function Drift() {
  const group = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const viewport = useThree((s) => s.viewport)

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5
      pointer.current.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    const k = 1 - Math.exp(-3 * Math.min(delta, 0.1))
    group.current.children.forEach((bean, i) => {
      const [fx, fy, z, , , phase] = BEANS[i]
      const depth = 0.25 + (z + 3) * 0.12
      const x = fx * viewport.width - pointer.current.x * depth
      const y = fy * viewport.height + pointer.current.y * depth + Math.sin(t * 0.7 + phase) * 0.09
      bean.position.x += (x - bean.position.x) * k
      bean.position.y += (y - bean.position.y) * k
      bean.rotation.set(Math.sin(t * 0.4 + phase) * 0.5, t * 0.25 + phase, phase + Math.sin(t * 0.3) * 0.3)
    })
  })

  return (
    <group ref={group}>
      {BEANS.map(([fx, fy, z, scale, tone, phase]) => (
        <group key={phase} position={[fx * viewport.width, fy * viewport.height, z]} scale={scale}>
          <Bean tone={tone} detail={0.5} />
        </group>
      ))}
    </group>
  )
}

export default function BeansScene(props) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight />
      <Drift />
    </Stage>
  )
}
