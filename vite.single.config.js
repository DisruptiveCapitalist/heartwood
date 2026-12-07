import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { edition, editionHtml } from './scripts/editions.mjs'

const only = process.env.HEARTWOOD_COURSE || null
const ed = only ? edition(only) : null

// A second build whose only job is to produce one file you can email.
// - iife rather than ES modules, so it runs from a file:// URL
// - no code splitting, no module preload
// - assetsInlineLimit high enough that the fonts become data URIs
export default defineConfig({
  plugins: [react(), ...(ed ? [editionHtml(ed)] : [])],
  base: './',
  // __SINGLE_FILE__: nothing from public/ can come along, because one file
  // means one file. The worksheets screen reads it and offers its own printable
  // sheets instead of a link to a PDF that is not there.
  //
  // __ONLY_COURSE__: set HEARTWOOD_COURSE and the one-file copy is one class
  // rather than the whole university — the form a class takes when it is handed
  // to somebody who bought the book, or bought the class. See
  // src/lib/edition.js.
  define: {
    __SINGLE_FILE__: 'true',
    __ONLY_COURSE__: JSON.stringify(process.env.HEARTWOOD_COURSE ?? null)
  },
  publicDir: false,
  build: {
    outDir: 'dist-single',
    // Wider than the default 'modules' target. A file that is going to be
    // emailed around should not assume a browser from the last three years.
    target: ['es2017', 'safari12'],
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: 10_000_000,
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'app.js', assetFileNames: 'app.[ext]' }
    }
  }
})
