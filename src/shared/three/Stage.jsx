import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { NeutralToneMapping } from 'three'
import { cssColor } from './tools.js'

// Lienzo común de las escenas: fondo transparente, dpr máximo 2 y render
// detenido fuera de pantalla. `still`: la escena ya no se mueve y solo se vuelve a
// pintar si cambia de tamaño. Al desmontarse, fiber libera el contexto WebGL.

function Ready({ onReady }) {
  const frames = useRef(0)
  useFrame(() => {
    frames.current += 1
    if (frames.current === 2) onReady?.()
  })
  return null
}

export default function Stage({ active = true, still = false, shadows = false, onReady, camera, children }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 2]}
      frameloop={!active ? 'never' : still ? 'demand' : 'always'}
      shadows={shadows}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power', toneMapping: NeutralToneMapping }}
      camera={{ fov: 28, position: [0, 0, 6], ...camera }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      resize={{ scroll: false, offsetSize: true }}
    >
      {children}
      <Ready onReady={onReady} />
    </Canvas>
  )
}

/** Luz de estudio dibujada aquí mismo: no descarga ningún HDR. */
export function Daylight({ intensity = 1 }) {
  return (
    <>
      <ambientLight intensity={0.55 * intensity} color={cssColor('pergamino-50')} />
      <directionalLight position={[-3, 4, 5]} intensity={2.1 * intensity} color={cssColor('superficie-clara')} />
      <Environment resolution={128} frames={1} environmentIntensity={0.75 * intensity}>
        <Lightformer form="rect" intensity={3} position={[-3, 3, 4]} scale={[3, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.2} position={[4, 0, 2]} scale={[2, 5, 1]} color={cssColor('pergamino-200')} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.8} position={[0, -4, 1]} scale={[6, 2, 1]} color={cssColor('fique-300')} target={[0, 0, 0]} />
      </Environment>
    </>
  )
}
