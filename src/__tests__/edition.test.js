import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { courses } from '../content/index.js'
import { onlyCourseId, isStandalone } from '../lib/edition.js'
import { edition, COURSE_IDS, SITE } from '../../scripts/editions.mjs'
import { notFoundPage } from '../../scripts/not-found.mjs'

// Heartwood is built as the university AND as one class at a time: the second
// is what the Field Guide points a reader at, and what a class offered on its
// own has to be. See src/lib/edition.js and vite.course.config.js.
//
// Almost none of that can be observed from inside a test run, because the two
// constants that drive it are compile-time defines and the runner defines
// neither. What CAN be checked is everything the mechanism depends on, and the
// first attempt failed on exactly those things rather than on the idea: a
// runtime filter that shrank nothing, and a page title that still said
// "Heartwood University" over one class.

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
const INDEX_JS = read('../content/index.js')
const INDEX_HTML = read('../../index.html')

describe('the test runner sees the whole university', () => {
  it('defines neither constant, so every class is here to walk', () => {
    expect(onlyCourseId).toBeNull()
    expect(isStandalone).toBe(false)
    expect(courses).toHaveLength(5)
  })
})

describe('the class list can actually drop a class', () => {
  // The first version of this filtered the finished array. Every class still
  // had to exist for the array to mention it, so a "standalone" Navigation came
  // out at 3.2 MB with the other four classes inside it. The fix was one
  // condition per class, over a constant the bundler can fold.
  it('reads the define directly, not through another module', () => {
    expect(INDEX_JS).toContain("typeof __ONLY_COURSE__ !== 'undefined'")
    expect(INDEX_JS).not.toContain("from '../lib/edition.js'")
  })

  it('gives every class its own condition, so every class can be built alone', () => {
    for (const c of courses) {
      expect(INDEX_JS, `no condition for ${c.id}`).toContain(`ONLY === '${c.id}'`)
    }
  })

  it('has a condition for nothing that is not a class', () => {
    const named = [...INDEX_JS.matchAll(/ONLY === '([a-z-]+)'/g)].map((m) => m[1])
    expect(new Set(named)).toEqual(new Set(courses.map((c) => c.id)))
  })

  it('folds the catalog screen out of a standalone build too', () => {
    // It could never render there — `course` is resolved before the branch and
    // is never null — but unreachable is not the same as absent, and the build
    // script refuses a bundle that still carries it.
    const app = read('../App.jsx')
    expect(app).toContain("typeof __ONLY_COURSE__ !== 'undefined'")
    expect(app).toContain('ONLY_AT_BUILD ? null : <Catalog')
  })
})

describe('a class can be told apart from the others', () => {
  // Both build scripts prove a class is alone in its bundle by looking for the
  // other classes' subtitles in the finished text. That only works while no two
  // classes share one.
  it('gives every class a subtitle no other class has', () => {
    const subtitles = courses.map((c) => c.subtitle)
    expect(new Set(subtitles).size).toBe(subtitles.length)
    for (const s of subtitles) expect(s.length).toBeGreaterThan(12)
  })
})

describe('the edition descriptions', () => {
  it('describe each class from its own content file', () => {
    expect(COURSE_IDS).toEqual(courses.map((c) => c.id))
    for (const c of courses) {
      const ed = edition(c.id)
      expect(ed.title).toBe(c.title)
      expect(ed.blurb).toBe(c.blurb)
      expect(ed.url).toBe(`${SITE}/${c.id}/`)
      // The 4.3 MB worksheet PDF goes only to the class that links it.
      expect(ed.needsPublic).toBe(Boolean(c.worksheets))
    }
  })

  it('name only Navigation as needing public/', () => {
    const withPublic = courses.filter((c) => edition(c.id).needsPublic).map((c) => c.id)
    expect(withPublic).toEqual(['navigation'])
  })

  it('refuse an id that is not a class', () => {
    expect(() => edition('nope')).toThrow(/no class with the id/)
  })

  it('give every class a distinct address under one site', () => {
    const urls = courses.map((c) => edition(c.id).url)
    expect(new Set(urls).size).toBe(urls.length)
    expect(SITE).toMatch(/^https:\/\//)
    expect(SITE).not.toMatch(/\/$/)
  })
})

describe('index.html still says what the edition plugin rewrites', () => {
  // `editionHtml` in scripts/editions.mjs replaces three exact strings and
  // throws on a miss. It throws during a build; this fails in a second.
  it('carries the title, the description and the fallback address', () => {
    expect(INDEX_HTML).toContain('<title>Heartwood University</title>')
    expect(INDEX_HTML).toContain(
      '<meta name="description" content="Learn the heart of a subject. See it in the world." />'
    )
    expect(INDEX_HTML).toContain(
      'href="https://disruptivecapitalist.github.io/heartwood/" style="color: #8a5a3c;">disruptivecapitalist.github.io/heartwood</a>'
    )
  })
})

describe('the wordmark', () => {
  // Six screens carried six copies of it, each a link to the catalog. In a
  // standalone class that link goes to a screen which is not in the bundle, so
  // the markup now lives in one place that knows how to be plain text instead.
  const ALLOWED = new Set(['Wordmark.jsx', 'WordmarkButton.jsx', 'Catalog.jsx'])

  const jsxFiles = (dir, out = []) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      if (statSync(p).isDirectory()) jsxFiles(p, out)
      else if (name.endsWith('.jsx')) out.push(p)
    }
    return out
  }

  it('is written out in one place, so no screen can keep a dead link', () => {
    const src = new URL('..', import.meta.url).pathname
    const offenders = jsxFiles(src)
      .filter((p) => readFileSync(p, 'utf8').includes('HEARTWOOD UNIVERSITY'))
      .map((p) => p.split('/').pop())
      .filter((n) => !ALLOWED.has(n))
    expect(offenders).toEqual([])
  })

  it('is plain text when there is no catalog to go back to', () => {
    const w = read('../engine/Wordmark.jsx')
    expect(w).toContain('if (!onCatalog) return <span')
    const b = read('../engine/WordmarkButton.jsx')
    expect(b).toContain('if (!onCatalog) return <span')
  })
})

describe('the build configurations', () => {
  it('each define both constants', () => {
    for (const f of ['../../vite.config.js', '../../vite.single.config.js', '../../vite.course.config.js']) {
      const s = read(f)
      expect(s, f).toContain('__SINGLE_FILE__')
      expect(s, f).toContain('__ONLY_COURSE__')
    }
  })

  it('build the university with every class and no class flag', () => {
    expect(read('../../vite.config.js')).toContain("__ONLY_COURSE__: 'null'")
  })

  it('build one class into a folder named after it', () => {
    const s = read('../../vite.course.config.js')
    expect(s).toContain('outDir: `dist/${ed.id}`')
    expect(s).toContain("base: './'")
  })

  it('are all run by the one command CI uses', () => {
    const pkg = JSON.parse(read('../../package.json'))
    expect(pkg.scripts['build:all']).toBe('node scripts/build-editions.mjs')
    expect(read('../../.github/workflows/pages.yml')).toContain('npm run build:all')
  })
})

describe('the page a mistyped address lands on', () => {
  // One of these addresses is going into a printed book, and GitHub Pages is
  // case-sensitive with no server-side rewriting: /heartwood/Navigation/ is a
  // 404 while /heartwood/navigation/ is the class. Pages serves /404.html for
  // any missing path, which is the one hook there is.
  const page = notFoundPage({ site: SITE, editions: COURSE_IDS.map(edition) })

  it('offers the university and every class', () => {
    expect(page).toContain(`${SITE}/`)
    for (const id of COURSE_IDS) {
      const ed = edition(id)
      expect(page, `no link to ${id}`).toContain(ed.url)
      expect(page, `${id} is not named`).toContain(ed.title.replace(/&/g, '&amp;'))
    }
  })

  it('uses absolute links, because it is served at the address that failed', () => {
    // A relative link from /heartwood/Navigation/ resolves against a folder
    // that does not exist, so every link here has to carry the whole address.
    const hrefs = [...page.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
    expect(hrefs.length).toBeGreaterThan(5)
    for (const h of hrefs) expect(h).toMatch(/^https:\/\//)
  })

  it('says why, since capitalisation is the likely cause and is invisible', () => {
    expect(page).toMatch(/case-sensitive/)
  })

  it('needs nothing but itself to render', () => {
    // The app's stylesheet is hashed and sits in a folder this page cannot
    // assume anything about. A 404 that cannot render is not much of a 404.
    expect(page).not.toMatch(/<link\b[^>]*\bhref=/)
    expect(page).not.toMatch(/<script/)
  })

  it('is written by the build, from what the build actually made', () => {
    const script = readFileSync(new URL('../../scripts/build-editions.mjs', import.meta.url), 'utf8')
    expect(script).toContain("writeFileSync(resolve(root, 'dist', '404.html')")
  })
})

describe('the QR codes for print', () => {
  // A printed address cannot be corrected, and most readers will scan rather
  // than type. The images are unreadable to a human, so the table beside them
  // is what anyone placing one actually checks against.
  const dir = new URL('../../docs/qr/', import.meta.url)
  const readme = readFileSync(new URL('README.md', dir), 'utf8')

  it('exist for the university and every class, for print and for screens', () => {
    const files = readdirSync(dir)
    for (const name of ['university', ...COURSE_IDS]) {
      expect(files, `${name}.svg missing`).toContain(`${name}.svg`)
      expect(files, `${name}.png missing`).toContain(`${name}.png`)
    }
  })

  it('are listed beside the address each one carries', () => {
    expect(readme).toContain(`<${SITE}/>`)
    for (const id of COURSE_IDS) expect(readme).toContain(`<${edition(id).url}>`)
  })

  it('say plainly that they are generated and checked', () => {
    expect(readme).toContain('scripts/build-qr.mjs')
    expect(readme).toContain('scripts/verify-qr.mjs')
  })
})
