import { sackGeometry } from './geometry.js'
import { cssRgb, paintTexture, random, useDisposable } from './tools.js'

const W = 1024
const H = 1365

// Tejido de fique: hilos cruzados con tono irregular. Con `relief` sale en grises
// para el mapa de relieve.
export function weave(ctx, w, h, step, relief) {
  const rnd = random(11)
  ctx.fillStyle = relief ? 'rgb(90 90 90)' : cssRgb('fique-600')
  ctx.fillRect(0, 0, w, h)
  const tones = ['fique-300', 'fique-400', 'fique-400', 'fique-500']
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const over = (x / step + y / step) % 2 < 1
      const light = 150 + Math.round(rnd() * 90)
      ctx.fillStyle = relief ? `rgb(${light} ${light} ${light})` : cssRgb(tones[Math.floor(rnd() * tones.length)], 0.92)
      if (over) ctx.fillRect(x - 1, y + 1, step + 2, step - 2)
      else ctx.fillRect(x + 1, y - 1, step - 2, step + 2)
    }
  }
}

// Texto a plantilla: cada renglón ocupa el ancho disponible.
function stencil(ctx, w, { lines, font, ink }) {
  const rnd = random(5)
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = cssRgb(ink, 0.9)
  const max = w * 0.66
  const sizes = lines.map((line) => {
    ctx.font = `900 100px ${font}`
    return Math.min(330, (max / ctx.measureText(line).width) * 100)
  })
  const total = sizes.reduce((sum, s) => sum + s * 0.94, 0)
  let y = (H - total) / 2
  lines.forEach((line, i) => {
    y += sizes[i] * 0.94
    ctx.font = `900 ${sizes[i]}px ${font}`
    ctx.fillText(line, w / 2, y - sizes[i] * 0.12)
  })
  ctx.restore()
  // La tinta no entra igual en todos los hilos
  for (let i = 0; i < 2600; i += 1) {
    ctx.fillStyle = cssRgb('fique-400', 0.1 + rnd() * 0.2)
    ctx.fillRect(rnd() * w, rnd() * H, 2 + rnd() * 9, 2)
  }
}

/**
 * Costal de fique (alto 2). `print` = { lines, font, ink } estampa texto en las
 * dos caras; la fuente debe estar cargada antes de montarlo.
 */
export default function Sack({ print, detail = 1, threads = 11, ...rest }) {
  const key = print ? print.lines.join('|') : ''
  const geometry = useDisposable(() => sackGeometry(detail), [detail])
  const map = useDisposable(
    () =>
      paintTexture(W, H, (ctx) => {
        weave(ctx, W, H, threads, false)
        if (print) stencil(ctx, W, print)
      }),
    [key, threads],
  )
  const bump = useDisposable(() => paintTexture(W, H, (ctx) => weave(ctx, W, H, threads, true), { color: false }), [threads])
  return (
    <mesh geometry={geometry} {...rest}>
      <meshStandardMaterial map={map} bumpMap={bump} bumpScale={3} roughness={0.95} />
    </mesh>
  )
}
