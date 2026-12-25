import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Cherry from '../../../shared/three/Cherry.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { ripeness } from './ripeness.js'

const CAMERA = { position: [0, 0, 8.6] }

// Se mece como colgada de la rama y da una vuelta mientras madura.
function Hanging() {
  const group = useRef(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.rotation.set(0.18 + Math.sin(t * 0.9) * 0.05, ripeness.ripe * Math.PI * 2 + Math.sin(t * 0.6) * 0.16, Math.sin(t * 1.1) * 0.06)
  })
  return (
    <group ref={group}>
      <Cherry state={ripeness} />
    </group>
  )
}

export default function CherryScene(props) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Daylight />
      <Hanging />
    </Stage>
  )
}
