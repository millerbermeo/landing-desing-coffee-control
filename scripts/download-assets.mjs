// Descarga al proyecto todas las imágenes que hoy se cargan desde
// coffeecontrol.com.co, para que el sitio no dependa de ese servidor.
//
//   pnpm assets:download
//
// · Lee las rutas declaradas en src/data/assets.js
// · Las guarda en /public respetando la misma ruta (public/web_page/images/…)
// · Crea/actualiza .env.local con VITE_ASSET_BASE=.  → el sitio pasa a usar
//   las copias locales (reinicia `pnpm dev` o vuelve a ejecutar `pnpm build`)
//
// Requiere Node 18 o superior (usa fetch nativo).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = process.env.ASSET_ORIGIN ?? 'https://coffeecontrol.com.co'

const source = await readFile(join(ROOT, 'src/data/assets.js'), 'utf8')
const paths = [...new Set([...source.matchAll(/a\(\s*'(\/[^']+)'/g)].map((m) => m[1]))]

if (paths.length === 0) {
  console.error('No se encontraron rutas de imágenes en src/data/assets.js')
  process.exit(1)
}

console.log(`Descargando ${paths.length} imágenes desde ${ORIGIN}\n`)

let ok = 0
const failed = []

for (const path of paths) {
  const target = join(ROOT, 'public', path)
  try {
    const res = await fetch(ORIGIN + path)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const type = res.headers.get('content-type') ?? ''
    if (!type.startsWith('image/')) throw new Error(`no es una imagen (${type || 'tipo desconocido'})`)
    const bytes = Buffer.from(await res.arrayBuffer())
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, bytes)
    ok += 1
    console.log(`  ✓ ${path}  (${(bytes.length / 1024).toFixed(0)} KB)`)
  } catch (error) {
    failed.push(path)
    console.log(`  ✗ ${path}  → ${error.message}`)
  }
}

console.log(`\n${ok} de ${paths.length} imágenes guardadas en /public`)

if (failed.length > 0) {
  console.log('\nNo se pudieron descargar:')
  failed.forEach((p) => console.log(`  - ${p}`))
  console.log('\nNo se cambió .env.local: el sitio sigue cargando las imágenes desde ' + ORIGIN)
  process.exit(1)
}

// Activa las copias locales
const envPath = join(ROOT, '.env.local')
let env = ''
try {
  env = await readFile(envPath, 'utf8')
} catch {
  /* aún no existe */
}
const line = 'VITE_ASSET_BASE=.'
env = /^VITE_ASSET_BASE=.*$/m.test(env) ? env.replace(/^VITE_ASSET_BASE=.*$/m, line) : `${env}${env && !env.endsWith('\n') ? '\n' : ''}${line}\n`
await writeFile(envPath, env)

console.log('\nListo: .env.local ahora tiene VITE_ASSET_BASE=.')
console.log('Reinicia `pnpm dev` (o ejecuta `pnpm build`) para usar las imágenes locales.')
