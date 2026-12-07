import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base so a built copy can be served from any folder on the machine.
  base: './',
  build: { outDir: 'dist', assetsDir: 'assets' },
  // Two compile-time constants decide which Heartwood a build is, and this is
  // the university: every class, and a catalog to pick one from. See
  // src/lib/edition.js, and vite.course.config.js for one class on its own.
  //
  // `public/` carries one file: the Field Guide's worksheet appendices as
  // Design typeset them. The class renders its own copy of those sheets as
  // well, and uses __SINGLE_FILE__ to decide whether the PDF is there to offer.
  define: { __SINGLE_FILE__: 'false', __ONLY_COURSE__: 'null' },
  test: { environment: 'node' }
})
