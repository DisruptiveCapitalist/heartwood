// Checks every image in docs/qr/ against the address it is supposed to carry.
//
//   node scripts/verify-qr.mjs
//
// How, and what this does and does not prove. It re-encodes each address with
// the same tool and the same settings and compares the result byte for byte
// with the file on disk. qrencode is deterministic, so a file that differs is a
// file that no longer matches its address: generated from an old URL, left
// behind when an address changed, or edited by hand. That is the drift worth
// catching, because the URL printed beside a QR code and the code itself come
// from different places on the page and nothing else holds them together.
//
// It does NOT prove that qrencode encodes correctly — the same tool is on both
// sides of the comparison. That was checked once, by decoding a finished image
// with a separate decoder and reading the URL out of it. Before anything goes
// to press, scan the actual proof with an actual phone: it costs ten seconds
// and it is the only check that tests the whole chain, ink included.

import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { edition, COURSE_IDS, SITE } from './editions.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dir = resolve(root, 'docs', 'qr')

const targets = [
  { name: 'university', url: `${SITE}/` },
  ...COURSE_IDS.map((id) => ({ name: id, url: edition(id).url }))
]

const FORMS = [
  { ext: 'svg', args: ['-t', 'SVG', '-l', 'H', '-m', '2'] },
  { ext: 'png', args: ['-t', 'PNG', '-l', 'H', '-m', '2', '-s', '12'] }
]

let bad = 0
for (const t of targets) {
  for (const form of FORMS) {
    const file = resolve(dir, `${t.name}.${form.ext}`)
    if (!existsSync(file)) {
      console.error(`MISSING  ${t.name}.${form.ext}`)
      bad++
      continue
    }
    const temp = resolve(tmpdir(), `heartwood-qr-check.${form.ext}`)
    execFileSync('qrencode', [...form.args, '-o', temp, '--', t.url])
    const same = readFileSync(file).equals(readFileSync(temp))
    if (!same) {
      console.error(`WRONG    ${t.name}.${form.ext} is not the code for ${t.url}`)
      bad++
    } else {
      console.log(`ok       ${t.name}.${form.ext}  ${t.url}`)
    }
  }
}

// The table beside the images has to agree too; it is what a human reads when
// placing one, and the images themselves are unreadable to a human.
const readme = readFileSync(resolve(dir, 'README.md'), 'utf8')
for (const t of targets) {
  if (!readme.includes(`<${t.url}>`)) {
    console.error(`WRONG    docs/qr/README.md does not list ${t.url}`)
    bad++
  }
}

if (bad) {
  console.error(`\n${bad} problem${bad === 1 ? '' : 's'}. Run: node scripts/build-qr.mjs`)
  process.exit(1)
}
console.log(`\nAll ${targets.length * FORMS.length} images match their addresses, and the table lists every one.`)
