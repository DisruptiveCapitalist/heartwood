import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { edition, editionHtml, COURSE_IDS } from './scripts/editions.mjs'

// One class, on its own, at its own web address.
//
//   HEARTWOOD_COURSE=navigation npx vite build --config vite.course.config.js
//
// Why this exists. The Field Guide tells a reader who bought the book that the
// Navigation class is theirs, and sends them to a link. What should answer that
// link is the class — not a catalog with four other classes on it, one of which
// they may later be asked to pay for. A reader handed a shop window when they
// were promised a book's companion has been shortchanged, however good the
// other four classes are.
//
// The build is the same code, the same engine and the same lessons. What
// changes is the bundle: `__ONLY_COURSE__` filters the class list in
// src/content/index.js, so the other classes are not merely hidden — they are
// not in the file. The catalog screen goes with them, the wordmark at the top
// left stops being a link, and index.html is retitled for the class.
//
// It builds into `dist/<id>/`, inside the university's own output, so one
// GitHub Pages deploy publishes both:
//
//   /heartwood/              the university
//   /heartwood/navigation/   the Navigation class alone
//
// `base: './'` matters for that: every asset is addressed relative to the
// folder, so the same build works in a subfolder, at a domain of its own, or
// unzipped on a desktop.

const id = process.env.HEARTWOOD_COURSE
if (!id) {
  throw new Error(
    `Set HEARTWOOD_COURSE to the class to build on its own. The classes are: ${COURSE_IDS.join(', ')}.`
  )
}
const ed = edition(id)

export default defineConfig({
  plugins: [react(), editionHtml(ed)],
  base: './',
  build: { outDir: `dist/${ed.id}`, assetsDir: 'assets', emptyOutDir: true },
  // Only the class that links something out of `public/` gets `public/` copied.
  // Navigation does: the Field Guide's typeset worksheet appendices. The others
  // have no business shipping a 4.3 MB PDF they never offer.
  publicDir: ed.needsPublic ? 'public' : false,
  define: { __SINGLE_FILE__: 'false', __ONLY_COURSE__: JSON.stringify(ed.id) },
  test: { environment: 'node' }
})
