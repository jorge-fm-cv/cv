import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El repositorio se publica en https://jorge-fm-cv.github.io/cv/
// por eso la base debe ser "/cv/". Si cambias el nombre del repo,
// cambia este valor para que coincida.
export default defineConfig({
  plugins: [react()],
  base: '/cv/',
})
