import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base so a built copy can be served from any folder on the machine.
  base: './',
  build: { outDir: 'dist', assetsDir: 'assets' },
  // `public/` carries one file: the Field Guide's worksheet appendices as
  // Design typeset them. The class renders its own copy of those sheets as
  // well, and uses this flag to decide whether the PDF is there to offer.
  define: { __SINGLE_FILE__: 'false' },
  test: { environment: 'node' }
})
