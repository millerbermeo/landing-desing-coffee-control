import { useEffect, useMemo } from 'react'
import { CanvasTexture, Color, RepeatWrapping, SRGBColorSpace } from 'three'

/** Color de src/colors.css por su nombre: cssColor('cereza-600'). */
export function cssColor(name) {
  const [r, g, b] = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim().split(/\s+/).map(Number)
  return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace)
}

/** Lo mismo en texto, para pintar en un <canvas> 2D. */
export const cssRgb = (name, alpha = 1) =>
  `rgb(${getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()} / ${alpha})`

/** Crea una geometría o textura y la libera al desmontar. */
export function useDisposable(create, deps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const item = useMemo(create, deps)
  useEffect(() => () => item.dispose(), [item])
  return item
}

export const clamp01 = (n) => Math.min(1, Math.max(0, n))
/** 0 → 1 suave entre a y b. */
export const smooth = (n, a, b) => {
  const t = clamp01((n - a) / (b - a))
  return t * t * (3 - 2 * t)
}
/** Acerca `from` a `to` sin depender de los cuadros por segundo. */
export const ease = (from, to, speed, delta) => from + (to - from) * (1 - Math.exp(-speed * Math.min(delta, 0.1)))

/** Azar repetible: el mismo dibujo en cada carga. */
export function random(seed = 1) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

/** Textura pintada con canvas 2D. */
export function paintTexture(w, h, paint, { color = true, repeat } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d'), w, h)
  const texture = new CanvasTexture(canvas)
  if (color) texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  if (repeat) {
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(...repeat)
  }
  return texture
}

/** Poros y arrugas finas de la piel (mapa de relieve). */
export const skinTexture = (seed = 7) =>
  paintTexture(
    512,
    512,
    (ctx, w, h) => {
      const rnd = random(seed)
      ctx.fillStyle = 'rgb(128 128 128)'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 2600; i += 1) {
        const tone = rnd() > 0.5 ? 255 : 0
        ctx.fillStyle = `rgb(${tone} ${tone} ${tone} / ${0.03 + rnd() * 0.07})`
        ctx.beginPath()
        ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 5, 3 + rnd() * 16, (rnd() - 0.5) * 0.7, 0, 7)
        ctx.fill()
      }
    },
    { color: false },
  )
