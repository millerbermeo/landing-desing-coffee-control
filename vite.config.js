import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + rutas por hash => el build funciona en cualquier hosting estático
// (raíz del dominio, subcarpeta, GitHub Pages, S3...) sin configurar el servidor.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5279,
    open: true,
  },
})
