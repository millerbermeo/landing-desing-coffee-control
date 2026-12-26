import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { Color, DoubleSide, Matrix4, Object3D, Vector3 } from 'three'
import { sackGeometry } from '../../../shared/three/geometry.js'
import { weave } from '../../../shared/three/Sack.jsx'
import Stage, { Daylight } from '../../../shared/three/Stage.jsx'
import { clamp01, cssColor, cssRgb, paintTexture, random, useDisposable } from '../../../shared/three/tools.js'
import { stack } from './stack.js'

const CAMERA = { position: [0, 3.1, 9.6] }
const ACROSS = 4
const DEEP = 2
const PITCH = [1.98, 0.66, 1.42]
const EVERY = 0.075 // segundos entre una tula y la siguiente
const FALL = 0.38

// Tulas acostadas, de abajo hacia arriba. La última capa va centrada.
function pile(count) {
  const rnd = random(17)
  const layer = ACROSS * DEEP
  return Array.from({ length: count }, (_, i) => {
    const level = Math.floor(i / layer)
    const across = Math.min(ACROSS, Math.ceil((count - level * layer) / DEEP))
    const k = i % layer
    return {
      x: ((k % across) - (across - 1) / 2) * PITCH[0] + (rnd() - 0.5) * 0.12,
      y: level * PITCH[1] + 0.4,
      z: (Math.floor(k / across) - (DEEP - 1) / 2) * -PITCH[2] + (rnd() - 0.5) * 0.1,
      turn: (rnd() - 0.5) * 0.12 + (rnd() > 0.5 ? Math.PI : 0),
      shade: 0.86 + rnd() * 0.2,
    }
  })
}

function Load({ count, run, active, onRest }) {
  const mesh = useRef(null)
  const plate = useRef(null)
  const clock = useRef(Infinity) // sin reproducir: ya está cargada
  const invalidate = useThree((s) => s.invalidate)
  const bags = useMemo(() => pile(count), [count])
  const dummy = useMemo(() => new Object3D(), [])
  const geometry = useDisposable(() => {
    // Acostada: el largo sobre X y la panza hacia arriba
    const lying = new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(1, 0, 0), new Vector3(0, 0.88, 0))
    return sackGeometry(0.45).applyMatrix4(lying)
  }, [])
  const map = useDisposable(
    () =>
      paintTexture(384, 512, (ctx, w, h) => {
        weave(ctx, w, h, 8, false)
        ctx.fillStyle = cssRgb('cereza-700', 0.75)
        ctx.fillRect(w * 0.42, 0, w * 0.035, h)
        ctx.fillRect(w * 0.545, 0, w * 0.035, h)
      }),
    [],
  )

  useLayoutEffect(() => {
    const color = new Color()
    bags.forEach((b, i) => mesh.current.setColorAt(i, color.setScalar(b.shade)))
    mesh.current.instanceColor.needsUpdate = true
  }, [bags])

  useEffect(() => {
    if (run) clock.current = 0
  }, [run])

  useEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])

  useFrame((_, delta) => {
    clock.current += Math.min(delta, 0.05)
    const t = clock.current
    let sink = 0
    bags.forEach((b, i) => {
      const p = clamp01((t - i * EVERY) / FALL)
      const landed = clamp01((t - i * EVERY - FALL) / 0.22)
      // Al caer se aplasta un poco y se recupera
      const squash = p === 1 ? 1 - Math.sin(landed * Math.PI) * 0.12 : 1
      if (p === 1) sink += 1
      dummy.position.set(b.x, b.y + (1 - p * p) * 3.4, b.z)
      dummy.rotation.set(0, b.turn, (1 - p) * 0.25)
      dummy.scale.set(1, squash, 1).multiplyScalar(p === 0 ? 0 : 1)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    plate.current.position.y = (sink / bags.length) * -0.09
    if (t > bags.length * EVERY + FALL + 0.4) onRest()
  })

  return (
    <group ref={plate}>
      <RoundedBox args={[8.7, 0.2, 3.5]} radius={0.08} position={[0, -0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={cssColor('cafe-800')} roughness={0.45} metalness={0.25} />
      </RoundedBox>
      <instancedMesh ref={mesh} args={[geometry, undefined, count]} castShadow receiveShadow frustumCulled={false}>
        <meshStandardMaterial map={map} roughness={0.95} side={DoubleSide} />
      </instancedMesh>
    </group>
  )
}

// En pantallas angostas la báscula se encoge para caber entera, igual que el póster
function Fit({ active, children }) {
  const aspect = useThree((s) => s.size.width / s.size.height)
  const invalidate = useThree((s) => s.invalidate)
  const group = useRef(null)
  const yaw = useRef(0)

  // Con puntero fino la báscula gira un poco hacia donde está el cursor
  useEffect(() => {
    if (!active || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const move = (e) => {
      yaw.current = (e.clientX / window.innerWidth - 0.5) * 0.5
      invalidate()
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [active, invalidate])

  useFrame(() => {
    const left = yaw.current - group.current.rotation.y
    if (Math.abs(left) < 0.001) return
    group.current.rotation.y += left * 0.08
    invalidate()
  })

  return (
    <group ref={group} scale={Math.min(1, aspect / 2)}>
      {children}
    </group>
  )
}

export default function ScaleScene({ count, active, ...props }) {
  const [run, setRun] = useState(0)
  const [still, setStill] = useState(false)

  useEffect(() => {
    stack.play = () => {
      setStill(false)
      setRun((n) => n + 1)
    }
    return () => {
      stack.play = () => {}
    }
  }, [])

  return (
    <Stage camera={CAMERA} active={active} still={still} shadows="percentage" {...props}>
      <Daylight intensity={0.6} />
      <directionalLight
        castShadow
        position={[-4, 8, 5]}
        intensity={1.7}
        color={cssColor('superficie-clara')}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <Fit active={active}>
        <group position={[0, -1.25, 0]}>
          <Load count={count} run={run} active={active} onRest={() => setStill(true)} />
          {/* Base fija: el plato baja sobre ella con el peso */}
          <RoundedBox args={[7.9, 0.3, 3]} radius={0.08} position={[0, -0.38, 0]}>
            <meshStandardMaterial color={cssColor('cafe-950')} roughness={0.6} />
          </RoundedBox>
        </group>
      </Fit>
    </Stage>
  )
}
