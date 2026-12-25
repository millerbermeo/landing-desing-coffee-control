// ¿Vale la pena encender WebGL aquí? Este archivo NO importa three: decide antes
// de descargarlo.

export const REDUCED = '(prefers-reduced-motion: reduce)'

let supported = null

// Se prueba una sola vez. Se rechaza el WebGL por software, que va a tirones.
function webgl() {
  if (supported !== null) return supported
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    supported = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    supported = false
  }
  return supported
}

// Móvil de gama baja: poca memoria, pocos núcleos o ahorro de datos.
// (Safari no informa la memoria; ahí deciden los núcleos.)
function lowEnd() {
  if (navigator.connection?.saveData) return true
  if (!window.matchMedia('(pointer: coarse)').matches) return false
  return (navigator.deviceMemory ?? 8) <= 3 || (navigator.hardwareConcurrency ?? 8) <= 4
}

export const can3D = () => !window.matchMedia(REDUCED).matches && !lowEnd() && webgl()

export function onReducedChange(callback) {
  const query = window.matchMedia(REDUCED)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
