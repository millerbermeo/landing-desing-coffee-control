import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import Bean from '../../../shared/three/Bean.jsx'
import Stage from '../../../shared/three/Stage.jsx'
import { cssColor, cssRgb, ease, paintTexture, random, smooth, useDisposable } from '../../../shared/three/tools.js'
import { roast } from './roast.js'

const CAMERA = { position: [0, 0, 7.4] }
const PUFFS = 26

// Contraluz cálido, luz rasante que sigue al cursor y casi nada de relleno.
function Embers() {
  const key = useRef(null)
  useFrame((_, delta) => {
    const { position } = key.current
    position.x = ease(position.x, -2.6 + roast.x * 2.4, 4, delta)
    position.y = ease(position.y, 2.4 - roast.y * 1.8, 4, delta)
  })
  return (
    <>
      <directionalLight ref={key} position={[-2.6, 2.4, 2.6]} intensity={3} color={cssColor('cafe-100')} />
      <directionalLight position={[3, 2.2, -2.4]} intensity={5} color={cssColor('cafe-200')} />
      <pointLight position={[0.4, -2.2, 1.2]} intensity={9} color={cssColor('cereza-400')} />
      <Environment resolution={128} frames={1} environmentIntensity={0.7}>
        <Lightformer form="rect" intensity={2.4} position={[3.5, 2, -2]} scale={[1.2, 5, 1]} color={cssColor('cafe-200')} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} position={[-4, 1.5, 2]} scale={[0.8, 4, 1]} color={cssColor('cafe-100')} target={[0, 0, 0]} />
      </Environment>
    </>
  )
}

function Roasted() {
  const group = useRef(null)
  const bean = useRef(null)
  // Tinte que multiplica la piel: blanco al llegar, café quemado al bajar.
  const tones = useMemo(() => [cssColor('blanco'), cssColor('cafe-400')], [])
  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    const dark = smooth(roast.scroll, 0.05, 0.7)
    const { material } = bean.current
    material.color.lerpColors(tones[0], tones[1], dark)
    material.clearcoat = 0.35 + dark * 0.5
    material.roughness = 0.42 - dark * 0.14
    const { rotation, position } = group.current
    rotation.x = ease(rotation.x, -0.25 + roast.scroll * 1.1 + roast.y * 0.12, 5, delta)
    rotation.y = ease(rotation.y, -0.42 + roast.scroll * 2.4 + Math.sin(t * 0.35) * 0.22 + roast.x * 0.18, 5, delta)
    rotation.z = -0.5 + Math.sin(t * 0.28) * 0.05
    position.y = -0.42 + Math.sin(t * 0.7) * 0.03
  })
  return (
    <group ref={group} rotation={[-0.25, -0.42, -0.5]} position={[0, -0.42, 0]} scale={1.08}>
      <Bean ref={bean} tone="tostado" detail={1.4} />
    </group>
  )
}

// Chispas del tambor: puntos de brasa que suben alrededor del grano.
function Sparks({ count = 70 }) {
  const points = useRef(null)
  const color = useMemo(() => cssColor('pergamino-400'), [])
  const seeds = useMemo(() => {
    const rnd = random(5)
    return Array.from({ length: count }, () => ({
      x: (rnd() - 0.5) * 3.6,
      z: (rnd() - 0.5) * 2,
      born: rnd(),
      pace: 0.05 + rnd() * 0.09,
      sway: rnd() * 6,
    }))
  }, [count])
  const start = useMemo(() => new Float32Array(count * 3), [count])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const { position } = points.current.geometry.attributes
    seeds.forEach((p, i) => {
      const life = (p.born + t * p.pace) % 1
      position.setXYZ(i, p.x + Math.sin(life * 7 + p.sway) * 0.18, -1.9 + life * 3.8, p.z)
    })
    position.needsUpdate = true
    points.current.material.opacity = 0.45 + roast.scroll * 0.4
  })

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[start, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.032} transparent depthWrite={false} />
    </points>
  )
}

// Volutas suaves: nacen en el grano, suben, se abren y se apagan antes del borde.
function Smoke() {
  const group = useRef(null)
  const map = useDisposable(
    () =>
      paintTexture(128, 128, (ctx, w, h) => {
        const rnd = random(11)
        for (let i = 0; i < 16; i += 1) {
          const r = w * (0.12 + rnd() * 0.16)
          const x = w * (0.34 + rnd() * 0.32)
          const y = h * (0.34 + rnd() * 0.32)
          const puff = ctx.createRadialGradient(x, y, 0, x, y, r)
          puff.addColorStop(0, cssRgb('blanco', 0.2))
          puff.addColorStop(1, cssRgb('blanco', 0))
          ctx.fillStyle = puff
          ctx.fillRect(0, 0, w, h)
        }
      }),
    [],
  )
  const color = useMemo(() => cssColor('cafe-200'), [])
  const puffs = useMemo(() => {
    const rnd = random(23)
    return Array.from({ length: PUFFS }, (_, i) => ({
      born: i / PUFFS,
      pace: 0.075 + rnd() * 0.03,
      x: (rnd() - 0.5) * 1.1,
      z: rnd() > 0.65 ? 1.1 : -0.9,
      sway: rnd() * 6,
      size: 0.7 + rnd() * 0.5,
      spin: (rnd() - 0.5) * 1.6,
    }))
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((sprite, i) => {
      const p = puffs[i]
      const life = (p.born + t * p.pace) % 1
      sprite.position.set(p.x * (1 - life * 0.3) + Math.sin(life * 5 + p.sway) * 0.22 * life + roast.x * 0.25 * life, -0.35 + life * 1.75, p.z)
      sprite.scale.setScalar(p.size * (0.55 + life * 0.9))
      sprite.material.rotation = p.sway + life * p.spin
      sprite.material.opacity = smooth(life, 0, 0.22) * (1 - smooth(life, 0.45, 1)) * (p.z > 0 ? 0.16 : 0.34)
    })
  })

  return (
    <group ref={group}>
      {puffs.map((p) => (
        <sprite key={p.born}>
          <spriteMaterial map={map} color={color} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  )
}

export default function RoastScene(props) {
  return (
    <Stage camera={CAMERA} {...props}>
      <Embers />
      <Roasted />
      <Smoke />
      <Sparks />
    </Stage>
  )
}
