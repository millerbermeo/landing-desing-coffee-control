import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Bean from '../../../shared/three/Bean.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { cssColor, ease } from '../../../shared/three/tools.js'
import { trip } from './trip.js'

// El grano rueda sobre su eje largo; el eje se acuesta cuando la ruta baja.
function Rolling() {
  const axis = useRef(null)
  const bean = useRef(null)
  const look = useRef(null)
  useFrame(({ clock }, delta) => {
    const rest = Math.sin(clock.elapsedTime * 0.9) * 0.12
    look.current.rotation.y = ease(look.current.rotation.y, trip.lookX * 0.5, 5, delta)
    look.current.rotation.x = ease(look.current.rotation.x, 0.12 + trip.lookY * 0.35, 5, delta)
    axis.current.rotation.z = ease(axis.current.rotation.z, -0.22 + trip.lean * 1.5, 8, delta)
    bean.current.rotation.y = ease(bean.current.rotation.y, -0.3 + rest + trip.turns * Math.PI * 2, 14, delta)
  })
  return (
    <group ref={look} rotation={[0.12, 0, 0]}>
      <group ref={axis} rotation={[0, 0, -0.22]}>
        <group ref={bean} rotation={[0, -0.3, 0]}>
          <Bean tone="cereza" />
        </group>
      </group>
    </group>
  )
}

export default function TripScene(props) {
  return (
    <Stage camera={{ position: [0, 0, 5.4] }} {...props}>
      <Daylight intensity={1.15} />
      {/* Contraluz cálido que dibuja el borde del grano sobre el blanco */}
      <directionalLight position={[4, -2, -2]} intensity={2.4} color={cssColor('cereza-300')} />
      <Rolling />
    </Stage>
  )
}
