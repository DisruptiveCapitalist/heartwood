// Builds every web edition of Heartwood in one pass, and checks each one.
//
//   node scripts/build-editions.mjs                  the university + all five
//   node scripts/build-editions.mjs navigation       the university + one
//
// What comes out, under dist/, is what GitHub Pages publishes:
//
//   /heartwood/                 the university — five classes and a catalog
//   /heartwood/navigation/      The Art and Science of Navigation, alone
//   /heartwood/physics-i/       Physics I, alone
//   ...and one folder per class
//
// Each class folder is a complete, independent copy of the app containing one
// class. That is the link the Field Guide can print, and the link a class can
// be sold on: it opens on the class, it has no catalog, and the other classes
// are not in the file to be found by anyone who looks.
//
// The university has to be built FIRST, because its own build empties dist/
// and would take the class folders with it.
//
// Every edition is then checked. The exclusion is done by the bundler, from a
// folded constant, which is a thing to verify rather than believe — see the
// comment on the class list in src/content/index.js for how that went the
// first time.

import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { edition, COURSE_IDS, SITE } from './editions.mjs'
import { notFoundPage } from './not-found.mjs'
import { courses as allCourses } from '../src/content/index.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const asked = process.argv.slice(2)
for (const id of asked) {
  if (!COURSE_IDS.includes(id)) {
    throw new Error(`There is no class with the id "${id}". The classes are: ${COURSE_IDS.join(', ')}.`)
  }
}
const ids = asked.length ? asked : COURSE_IDS

// A class's subtitle is a sentence that appears in no other class, which makes
// it the cheapest honest fingerprint for "this class is in this bundle".
const subtitles = allCourses.map((c) => c.subtitle)
if (new Set(subtitles).size !== subtitles.length) {
  throw new Error('Two classes share a subtitle, so it can no longer identify one. Pick another fingerprint.')
}

const CATALOG_LINE = 'Your classes. Pick one up where you left it'

const vite = (args, env) =>
  execFileSync('npx', ['vite', ...args], { cwd: root, stdio: 'inherit', env: { ...process.env, ...env } })

/** Everything the browser would load, as one string: the page and its assets. */
function textOf(dir) {
  const parts = []
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name)
      if (statSync(p).isDirectory()) { walk(p); continue }
      if (/\.(html|js|css)$/.test(name)) parts.push(readFileSync(p, 'utf8'))
    }
  }
  walk(dir)
  return parts.join('\n')
}

const bytesOf = (dir) => {
  let n = 0
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name)
      const st = statSync(p)
      if (st.isDirectory()) walk(p)
      else n += st.size
    }
  }
  walk(dir)
  return n
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`

// ---- The university -------------------------------------------------------
console.log('\n=== Heartwood University — every class ===')
vite(['build'])

const uni = resolve(root, 'dist')
const uniText = textOf(uni)
for (const c of allCourses) {
  if (!uniText.includes(c.subtitle)) {
    throw new Error(`The university build is missing ${c.title}.`)
  }
}
if (!uniText.includes(CATALOG_LINE)) throw new Error('The university build has no catalog.')

// ---- One folder per class -------------------------------------------------
const built = []
for (const id of ids) {
  const ed = edition(id)
  console.log(`\n=== ${ed.title} — on its own ===`)
  vite(['build', '--config', 'vite.course.config.js'], { HEARTWOOD_COURSE: id })

  const dir = resolve(root, 'dist', id)
  const text = textOf(dir)
  const html = readFileSync(resolve(dir, 'index.html'), 'utf8')

  if (!text.includes(ed.course.subtitle)) {
    throw new Error(`${ed.title} was built and is not in its own bundle.`)
  }
  for (const other of allCourses) {
    if (other.id === id) continue
    if (text.includes(other.subtitle)) {
      throw new Error(
        `dist/${id}/ is meant to be ${ed.title} alone, and ${other.title} is still in it. ` +
        `Check the class list in src/content/index.js, and whether its conditions still fold.`
      )
    }
  }
  if (text.includes(CATALOG_LINE)) {
    throw new Error(`dist/${id}/ still carries the catalog screen, which it can never show.`)
  }
  if (!html.includes(`<title>${ed.title} — Heartwood University</title>`)) {
    throw new Error(`dist/${id}/index.html is not titled for its class.`)
  }
  if (!html.includes(ed.url)) {
    throw new Error(`dist/${id}/index.html does not offer ${ed.url} to a reader whose browser will not run it.`)
  }
  // Only the class that links something out of public/ should have been given it.
  const hasPdf = readdirSync(dir).some((n) => n.endsWith('.pdf'))
  if (hasPdf !== ed.needsPublic) {
    throw new Error(
      `dist/${id}/ ${hasPdf ? 'carries' : 'is missing'} a PDF, and ${ed.needsPublic ? 'needs one' : 'links none'}.`
    )
  }

  built.push({ ed, bytes: bytesOf(dir) })
}

// ---- The page a mistyped address lands on ---------------------------------
// Written last, so it lists what was actually built. GitHub Pages serves it for
// any missing path under the site; see scripts/not-found.mjs for why a printed
// address makes this worth having.
const notFound = notFoundPage({ site: SITE, editions: COURSE_IDS.map(edition) })
writeFileSync(resolve(root, 'dist', '404.html'), notFound)
for (const id of COURSE_IDS) {
  if (!notFound.includes(edition(id).url)) {
    throw new Error(`404.html does not offer ${id}, so a reader who mistyped it is still stuck.`)
  }
}

console.log('\n--------------------------------------------------------------')
console.log(`The university      ${mb(bytesOf(uni) - built.reduce((a, b) => a + b.bytes, 0)).padStart(8)}   ${SITE}/`)
for (const { ed, bytes } of built) {
  console.log(`${ed.id.padEnd(20)}${mb(bytes).padStart(8)}   ${ed.url}`)
}
console.log('--------------------------------------------------------------')
console.log(
  `${built.length} class${built.length === 1 ? '' : 'es'} published separately, each one on its own, ` +
  `with the other classes absent from the bundle rather than hidden in it.`
)
