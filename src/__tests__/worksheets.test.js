import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { courseById } from '../content/index.js'

// The Field Guide's appendices are in two places now — Design's typeset PDF in
// public/, and this repository's own copy in src/content/navigation/worksheets.js.
// Two copies of the same numbers is exactly the arrangement that goes quietly
// wrong, so this file checks three things on every run:
//
//   1. the tables are arithmetic, and the arithmetic is right;
//   2. every sheet points at lessons that exist;
//   3. the figures that are shared with a lesson still match that lesson.
//
// (3) is the one that matters. If someone edits Lesson 7's 446 yards and not
// this file, or the other way round, the class would print two different
// answers to the same question. That fails here instead.

const course = courseById('navigation')
const w = course.worksheets
const lessonSource = (id) =>
  readFileSync(new URL(`../content/navigation/lessons/${id}.js`, import.meta.url), 'utf8')

// Chapter numbers come from the spec, which outranks every other statement of
// them in this repository — including the book's own typesetting, which is how
// two wrong headings in Appendix C were caught before print.
const SPEC = readFileSync(new URL('../../docs/briefs/field-guide-spec.md', import.meta.url), 'utf8')
const SPEC_CHAPTERS = new Set(
  [...SPEC.matchAll(/^Chapter (\d+):/gm)].map((m) => Number(m[1]))
)

const near = (a, b, tol) => Math.abs(a - b) <= tol
const toNumber = (s) => Number(String(s).replace(/\u2212/g, '-').replace(/[^0-9.\-]/g, ''))

describe('field worksheets', () => {
  it('belong to Navigation and to no other class', () => {
    expect(w).toBeTruthy()
    for (const id of ['physics-i', 'anatomy', 'electricity']) {
      expect(courseById(id).worksheets).toBeUndefined()
    }
  })

  it('name the PDF that public/ actually carries, and the one that was read', () => {
    expect(w.pdf).toBe('heartwood-field-worksheets.pdf')
    const bytes = readFileSync(new URL(`../../public/${w.pdf}`, import.meta.url))
    expect(bytes.subarray(0, 5).toString()).toBe('%PDF-')

    // A tripwire, not a check. The file's text is drawn as outlines, so no
    // assertion can reach inside it; what this catches is a swap nobody
    // wrote down — which is how the hosted copy came to disagree with the
    // book about two chapter headings. See `pdfFingerprint` for how to
    // update it, and do that only after reading the new file.
    const fp = w.pdfFingerprint
    expect(bytes.length).toBe(fp.bytes)
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(fp.sha256)
    expect(fp.checked).toMatch(/\d{4}-\d{2}-\d{2}/)

    const pages = [...bytes.toString('latin1').matchAll(/\/Type\s*\/Page[^s]/g)].length
    expect(pages).toBe(fp.pages)
    expect(w.pdfNote).toContain('seventeen pages')
  })

  describe('Appendix A — compass reference', () => {
    it('has the sixteen named directions, every 22.5° in order', () => {
      expect(w.directions).toHaveLength(16)
      // The table is printed in two columns, N beside S, so the data is paired
      // the same way: index 0 and 1 are 180° apart, and so is every pair after.
      for (let i = 0; i < 8; i++) {
        const a = toNumber(w.directions[i * 2].bearing)
        const b = toNumber(w.directions[i * 2 + 1].bearing)
        expect(a).toBeCloseTo(i * 22.5, 5)
        expect(b - a).toBeCloseTo(180, 5)
      }
    })

    it('converts declination in the direction it says it does', () => {
      // true = magnetic + declination, east positive. Every row is checked
      // both ways, which is the mistake Lesson 7 says is the commonest here.
      for (const [, decl, toMap, toCompass] of w.declinationExamples.rows) {
        if (/no change/.test(toMap)) continue
        const d = toNumber(decl.match(/\(([^)]+)\)/)[1])
        const [m, t] = toMap.split('→').map(toNumber)
        expect(near(m + d, t, 0.05)).toBe(true)
        const [t2, m2] = toCompass.split('→').map(toNumber)
        expect(near(m2 + d, t2, 0.05)).toBe(true)
      }
    })

    it('agrees with Lesson 7 about Columbus, Seattle and the cost of ignoring it', () => {
      const seven = lessonSource('lesson-07')
      expect(seven).toContain('446 yards')
      expect(seven).toContain('7.2° west')
      expect(seven).toContain('15.0° east')
      expect(w.declinationExamples.footnote).toContain('446 yards')
      expect(w.norths.body.join(' ')).toContain('7.2° west')
      expect(w.norths.body.join(' ')).toContain('15° east on the Pacific coast')
    })

    it('gives the four conversions with a worked example each', () => {
      expect(w.conversions.rows).toHaveLength(4)
      for (const row of w.conversions.rows) expect(row).toHaveLength(3)
      expect(w.conversions.rows[2][2]).toBe('90° = 1,600 mils')
      expect(90 * 17.78).toBeCloseTo(1600, 0)
    })
  })

  describe('Appendix B — navigation mathematics', () => {
    it('converts degrees, minutes and seconds correctly', () => {
      expect(39 + 57 / 60 + 36 / 3600).toBeCloseTo(39.96, 4)
      expect(0.96 * 60).toBeCloseTo(57.6, 4)
      expect(0.6 * 60).toBeCloseTo(36, 4)
    })

    it('gets the distances on the Earth right', () => {
      expect(near(69 * Math.cos(40 * Math.PI / 180), 53, 0.5)).toBe(true)
      expect(near(6076 / 5280, 1.151, 0.002)).toBe(true)
      expect(near(1.151 * 1.609344, 1.852, 0.002)).toBe(true)
    })

    it('gets the map scales right', () => {
      const inches = { '1:24,000': 24000, '1:25,000': 25000, '1:50,000': 50000, '1:62,500': 62500 }
      for (const [scale, ratio] of Object.entries(inches)) {
        const row = w.scales.rows.find((r) => r[0].startsWith(scale))
        expect(row).toBeTruthy()
        const feet = ratio / 12
        if (/mile/.test(row[1])) expect(near(feet / 5280, 1, 0.02)).toBe(true)
        else expect(near(toNumber(row[1]), feet, 1)).toBe(true)
        expect(near(toNumber(row[2]), ratio / 100, 1)).toBe(true)
      }
      expect(3.5 * 2000).toBe(7000)
    })

    it('has a course-error table that is 1,760 × tan', () => {
      for (const [angle, yards, tan] of w.courseError.rows) {
        const deg = toNumber(angle)
        const t = Math.tan(deg * Math.PI / 180)
        expect(near(toNumber(tan), t, 0.0001)).toBe(true)
        expect(near(toNumber(yards), 1760 * t, 0.6)).toBe(true)
      }
    })

    it('has a tangent table that is the tangent', () => {
      for (const [angle, tan] of w.height.rows) {
        expect(near(toNumber(tan), Math.tan(toNumber(angle) * Math.PI / 180), 0.0006)).toBe(true)
      }
      // The worked example, and the reason 45° is the one worth remembering.
      expect(near(100 * 0.577 + 5, 62.7, 0.05)).toBe(true)
      expect(Math.tan(45 * Math.PI / 180)).toBeCloseTo(1, 10)
    })

    it('turns time into longitude at one rate throughout', () => {
      expect(w.timeLongitude.rows).toEqual([
        ['1 hour', '15°'], ['4 minutes', '1°'], ['4 seconds', '1′']
      ])
      expect(360 / 24).toBe(15)
      expect(near(15 * 60 * Math.cos(40 * Math.PI / 180), 690, 1)).toBe(true)
      expect(near(15 * 60 * Math.cos(20.7 * Math.PI / 180), 842, 1)).toBe(true)
      expect(near(3 / 4, 0.75, 1e-9)).toBe(true)   // 3 s of clock, in minutes of arc
      expect((83 - 75) * 4).toBe(32)               // Columbus, EST, minutes late
    })

    it('answers its own four questions correctly', () => {
      expect(w.timeLongitude.check.answers).toContain('41.5°')
      expect(41 + 30 / 60).toBeCloseTo(41.5, 6)
      expect(w.timeLongitude.check.answers).toContain('4,500 ft')
      expect(2.25 * 2000).toBe(4500)
      expect(near(60 * 0.839 + 5, 55.3, 0.05)).toBe(true)
      expect(8 / 4).toBe(2)
    })
  })

  describe('Appendix C — the nine sheets', () => {
    it('is nine sheets, numbered C-1 to C-9 in order', () => {
      expect(w.sheets.map((s) => s.id)).toEqual(
        Array.from({ length: 9 }, (_, i) => `C-${i + 1}`)
      )
    })

    it('covers the nine subjects the Field Guide spec names', () => {
      const required = [
        'Shadow observations', 'Solar-time estimates', 'Star observations',
        'Compass bearings', 'Map plotting', 'Triangulation', 'Pace counting',
        'Dead reckoning', 'Height measurements'
      ]
      expect(w.sheets.map((s) => s.title)).toEqual(required)
      // The spec writes each of them as a line of its own under Appendix C.
      for (const title of required) expect(SPEC).toContain(title.replace('-', ' ').replace('Solar time', 'Solar-time'))
    })

    for (const sheet of w.sheets) {
      describe(`${sheet.id} · ${sheet.title}`, () => {
        it('points at lessons that exist in this class', () => {
          expect(sheet.lessons.length).toBeGreaterThan(0)
          for (const id of sheet.lessons) expect(course.lessons[id]).toBeTruthy()
        })

        it('points at chapters the Field Guide spec has', () => {
          expect(sheet.chapters.length).toBeGreaterThan(0)
          for (const n of sheet.chapters) {
            expect(Number.isInteger(n)).toBe(true)
            expect(SPEC_CHAPTERS.has(n)).toBe(true)
          }
        })

        it('cites the chapter behind every lesson it cites', () => {
          // The one-way rule. A chapter may be cited with no lesson behind it
          // — Chapter 27 is Arab and Muslim navigation, which this course
          // carries as Across Cultures cards — but a lesson whose own
          // `fieldGuide` block names a chapter the sheet does not cite means
          // the two pointers have drifted apart.
          for (const id of sheet.lessons) {
            const chapter = course.lessons[id].fieldGuide?.chapter
            expect(chapter).toBeTruthy()
            expect(sheet.chapters).toContain(chapter)
          }
        })

        it('has room to write', () => {
          const writable = (sheet.rows ?? 0) + (sheet.grid ? 1 : 0)
          expect(writable).toBeGreaterThan(0)
          if (sheet.columns) {
            expect(sheet.columns.length).toBeGreaterThanOrEqual(2)
            // Headings are unique, unless the sheet is printed two-up — C-2
            // runs the same pair of columns twice across the page, which is
            // how the book fits a morning and an afternoon of shadows on one
            // sheet. Then the two halves must be identical, not merely similar.
            const unique = new Set(sheet.columns).size === sheet.columns.length
            if (!unique) {
              const half = sheet.columns.length / 2
              expect(Number.isInteger(half)).toBe(true)
              expect(sheet.columns.slice(0, half)).toEqual(sheet.columns.slice(half))
            }
          }
          if (sheet.summary) expect(sheet.summary.rows).toBeGreaterThan(0)
        })

        it('leaves somewhere to record how it came out', () => {
          // The book's order is predict, measure, compare, and the compare is
          // the part a worksheet exists for. It can be the band at the foot, a
          // column, or the line under a grid — but it has to be somewhere, or
          // the sheet is a list of numbers nobody ever marks. On the two
          // plotting sheets the drawing itself is the record: the position
          // goes on the grid, with a circle round it for its width.
          const compares = /error|check|difference|prediction|notes|average|position/i
          const inColumns = (sheet.columns ?? []).some((c) => compares.test(c))
          expect(Boolean(sheet.summary) || inColumns || Boolean(sheet.grid)).toBe(true)
        })

        it('predicts before it measures, where it asks for a prediction at all', () => {
          const asked = `${sheet.intro} ${(sheet.setup ?? []).join(' ')}`
          if (!/predict/i.test(asked)) return
          const recorded = [
            ...(sheet.summary?.columns ?? []),
            ...(sheet.columns ?? []),
            sheet.gridNote ?? ''
          ].join(' ')
          expect(/predict|actual|difference|size|check/i.test(recorded)).toBe(true)
        })
      })
    }

    it('agrees with Lesson 29 about the width of a dead-reckoned leg', () => {
      const sheet = w.sheets.find((s) => s.id === 'C-8')
      expect(sheet.intro).toContain('130 yd per mile at 3° and 5%')
      expect(lessonSource('lesson-29')).toContain('130 yards of width for every mile')
      // 3° of bearing error and 5% of distance error, added as a right triangle.
      const bearing = 1760 * Math.tan(3 * Math.PI / 180)
      const distance = 1760 * 0.05
      expect(near(Math.hypot(bearing, distance), 130, 3)).toBe(true)
    })

    it('carries the two chapter headings Design corrected before print', () => {
      // Appendix C first read "Chapters 8, 9 and 11" on C-4 and "Chapters 10
      // and 11" on C-5 — one slip that had moved along a place. Both are
      // fixed in docs/briefs/handbook-appendix-c-worksheets.pdf, and these are
      // the corrected numbers. If either reverts, so has the book.
      expect(w.sheets.find((s) => s.id === 'C-4').chapters).toEqual([8, 9, 10])
      expect(w.sheets.find((s) => s.id === 'C-5').chapters).toEqual([11])
      expect(SPEC).toContain('Chapter 10: Taking and Following a Bearing')
      expect(SPEC).toContain('Chapter 11: Using a Compass with a Map')
    })

    it('sends the Polaris correction to the lesson that teaches it', () => {
      const sheet = w.sheets.find((s) => s.id === 'C-3')
      expect(sheet.intro).toContain("Lesson 18's table")
      expect(sheet.lessons).toContain('lesson-18')
      expect(lessonSource('lesson-18')).toContain('Polaris correction')
    })
  })
})
