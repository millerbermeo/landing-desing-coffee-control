import { BufferGeometry, Float32BufferAttribute, SphereGeometry } from 'three'

// Formas hechas con matemáticas: no hay modelos .glb que descargar.

const bell = (d, width) => Math.exp(-((d / width) ** 2))
const signPow = (n, p) => Math.sign(n) * Math.abs(n) ** p

// Recalcula las normales e iguala las de la costura de la esfera, que si no se
// ve como una raya.
function finishSphere(geometry, columns, rows) {
  geometry.computeVertexNormals()
  const n = geometry.attributes.normal
  for (let r = 0; r <= rows; r += 1) {
    const a = r * (columns + 1)
    const b = a + columns
    const v = [n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)]
    const len = Math.hypot(...v) || 1
    n.setXYZ(a, v[0] / len, v[1] / len, v[2] / len)
    n.setXYZ(b, v[0] / len, v[1] / len, v[2] / len)
  }
  return geometry
}

/**
 * Grano: largo en Y (alto total 2), cara plana con la hendidura en S mirando a
 * +Z. `skin` y `crease` son colores de three y se guardan por vértice.
 */
export function beanGeometry(skin, crease, detail = 1) {
  const columns = Math.round(180 * detail)
  const rows = Math.round(110 * detail)
  const geometry = new SphereGeometry(1, columns, rows)
  const p = geometry.attributes.position
  const colors = []
  for (let i = 0; i < p.count; i += 1) {
    const [x0, y0, z0] = [p.getX(i), p.getY(i), p.getZ(i)]
    const x = x0 * 0.74 * (1 - 0.05 * y0)
    const line = 0.075 * Math.sin(y0 * 3.5)
    const front = Math.max(0, z0)
    const ends = 1 - Math.abs(y0) ** 5
    const groove = bell(x - line, 0.055) * ends * Math.min(1, front * 4)
    const slope = bell(x - line, 0.24) * ends * Math.min(1, front * 3)
    const z = z0 > 0 ? 0.3 * z0 ** 0.62 - 0.2 * groove - 0.09 * slope : z0 * 0.56
    p.setXYZ(i, x, y0, z + 0.012 * Math.sin(x0 * 7 + y0 * 5) * (1 - front))
    const mix = Math.min(1, groove * 1.15)
    colors.push(skin.r + (crease.r - skin.r) * mix, skin.g + (crease.g - skin.g) * mix, skin.b + (crease.b - skin.b) * mix)
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return finishSphere(geometry, columns, rows)
}

/** Media cáscara de cereza (side: 1 derecha, -1 izquierda), con el ombligo abajo. */
export function cherryHalfGeometry(side) {
  const columns = 64
  const rows = 72
  const geometry = new SphereGeometry(1, columns, rows, side > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI)
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i += 1) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]
    const r = Math.hypot(x, z)
    const top = y > 0 ? 0.16 * bell(r, 0.26) : 0
    const rim = y < 0 ? 0.05 * bell(r - 0.2, 0.06) - 0.07 * bell(r, 0.13) : 0
    p.setXYZ(i, x * 0.92, y * 1.05 - top - rim, z * 0.92)
  }
  geometry.computeVertexNormals()
  // Sobre el corte la normal es la de la esfera completa: cerrada no se nota.
  const n = geometry.attributes.normal
  for (let i = 0; i < p.count; i += 1) {
    if (Math.abs(p.getX(i)) > 1e-4) continue
    const len = Math.hypot(n.getY(i), n.getZ(i)) || 1
    n.setXYZ(i, 0, n.getY(i) / len, n.getZ(i) / len)
  }
  return geometry
}

/**
 * Costal de fique: ancho 1.5, alto 2, cosido arriba y abajo. Las dos caras usan
 * la textura completa, así el estampado se lee por delante y por detrás.
 */
export function sackGeometry(detail = 1) {
  const cols = Math.round(48 * detail)
  const rows = Math.round(64 * detail)
  const pos = []
  const uv = []
  const index = []
  ;[1, -1].forEach((face) => {
    const base = pos.length / 3
    for (let r = 0; r <= rows; r += 1) {
      const v = r / rows
      const t = v * 2 - 1
      const puff = Math.max(0, 1 - Math.abs(t) ** 3.4) ** 0.55
      const width = 0.75 - 0.055 * puff + 0.03 * Math.sin(v * 9 + 1) * puff
      const depth = 0.035 + 0.43 * puff * (1.06 - 0.16 * t)
      for (let c = 0; c <= cols; c += 1) {
        const u = c / cols
        const angle = Math.PI * (1 - u)
        const x = signPow(Math.cos(angle), 0.72) * width * face
        const bulge = Math.sin(angle) ** 0.8
        const lumps = 0.022 * Math.sin(x * 8 + v * 11 + face) + 0.016 * Math.sin(x * 15 - v * 17)
        const fold = 0.03 * Math.sin(x * 26) * Math.max(0, Math.abs(t) - 0.66)
        const sag = 0.035 * Math.cos(x * 2.2) * (t > 0 ? -(t ** 4) : t ** 4)
        pos.push(x, t + sag, (depth * bulge + (lumps * puff + fold * 3) * bulge) * face)
        uv.push(u, v)
      }
    }
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const a = base + r * (cols + 1) + c
        const b = a + cols + 1
        index.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(pos, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}
