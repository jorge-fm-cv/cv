import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El repositorio se publica en https://jorge-fm-cv.github.io/cv/
export default defineConfig({
  plugins: [react()], 
  base: '/cv/', // la base debe ser "/cv/".
})