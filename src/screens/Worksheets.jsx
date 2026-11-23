import { Rich } from '../lib/rich.jsx'

// The Field Guide's three practical appendices, inside the class.
//
// Everything on this screen is meant to end up on paper, so it is laid out for
// a printer first and a window second: the print rules in styles.css drop the
// page furniture, force each worksheet onto its own sheet, and turn the rose
// and the grids black. The learner who would rather have the book's own
// typeset copy gets the PDF — except in the single-file build, which carries
// no assets and reaches no network, and where offering a dead link would be
// worse than offering nothing.
//
// `__SINGLE_FILE__` is defined by both Vite configs. The `typeof` guard is for
// the test runner, which defines neither.
const SINGLE_FILE = typeof __SINGLE_FILE__ !== 'undefined' && __SINGLE_FILE__

/** `lesson-07` → `7`. */
const num = (id) => String(Number(id.replace('lesson-', '')))

/** "7, 8 and 9" — the book's way of listing them. */
const listOf = (xs) => (xs.length === 1 ? String(xs[0])
  : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

/** "Lessons 7, 8 and 9" — the class's own pointer. */
function lessonLabel(ids) {
  const ns = ids.map(num)
  return `${ns.length === 1 ? 'LESSON' : 'LESSONS'} ${listOf(ns)}`
}

/** "Chapters 8, 9 and 10" — the book's, for a reader holding it. */
function chapterLabel(sheet) {
  const cs = sheet.chapters ?? []
  if (!cs.length) return null
  const word = cs.length === 1 ? 'CHAPTER' : 'CHAPTERS'
  const tail = sheet.appendix ? ` AND APPENDIX ${sheet.appendix}` : ''
  return `${word} ${listOf(cs)}${tail}`
}

/** Text with runs of underscores turned into rules you can write on. */
function Blanks({ text }) {
  const parts = text.split(/(_{3,})/)
  return (
    <>
      {parts.map((p, i) => /^_{3,}$/.test(p)
        ? <span key={i} className="hw-ws-blank" style={{ width: `${Math.max(6, p.length * 1.1)}ch` }} />
        : <span key={i}>{p}</span>)}
    </>
  )
}

function Table({ caption, columns, rows, blankRows = 0, dense = false }) {
  return (
    <div className="hw-ws-table-wrap">
      {caption && <p className="hw-ws-caption"><Rich text={caption} /></p>}
      <table className="hw-ws-table">
        <thead>
          {/* Keyed by position, not by name: C-2 and the named-directions
              table both print the same headings twice across the page. */}
          <tr>{columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {(rows ?? []).map((r, i) => (
            <tr key={i}>{r.map((cell, j) => <td key={j}><Rich text={cell} /></td>)}</tr>
          ))}
          {Array.from({ length: blankRows }, (_, i) => (
            <tr key={`b${i}`} className="hw-ws-blank-row" style={dense ? { height: 30 } : undefined}>
              {columns.map((c, j) => <td key={j}>&nbsp;</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** The 360° rose: ticks every 10°, numbers every 30°, the sixteen named points inside. */
function CompassRose({ size = 400 }) {
  const c = size / 2
  const rOuter = size * 0.405
  const rInner = size * 0.335
  const point = (deg, r) => {
    const a = (deg - 90) * Math.PI / 180
    return [c + r * Math.cos(a), c + r * Math.sin(a)]
  }
  const NAMED = [
    'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
  ]
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: size, display: 'block', margin: '0 auto' }} role="img"
      aria-label="A 360 degree compass rose, north at the top, bearings increasing clockwise.">
      <circle cx={c} cy={c} r={rOuter} className="hw-ws-ink-stroke" fill="none" strokeWidth="2" />
      <circle cx={c} cy={c} r={rInner} className="hw-ws-rule-stroke" fill="none" strokeWidth="1" />

      {Array.from({ length: 36 }, (_, i) => i * 10).map((deg) => {
        const long = deg % 30 === 0
        const [x1, y1] = point(deg, rOuter)
        const [x2, y2] = point(deg, rOuter - (long ? size * 0.042 : size * 0.022))
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} className="hw-ws-ink-stroke" strokeWidth={long ? 2 : 1} />
      })}

      {Array.from({ length: 12 }, (_, i) => i * 30).map((deg) => {
        const [x, y] = point(deg, rOuter + size * 0.055)
        return (
          <text key={deg} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
            className="hw-ws-figure" fontSize={size * 0.036} fontWeight="700">
            {String(deg).padStart(3, '0')}
          </text>
        )
      })}

      {NAMED.map((name, i) => {
        const deg = i * 22.5
        const cardinal = i % 4 === 0
        const [lx1, ly1] = point(deg, size * 0.035)
        const [lx2, ly2] = point(deg, cardinal ? rInner - size * 0.055 : rInner - size * 0.045)
        const [tx, ty] = point(deg, rInner - size * 0.018)
        return (
          <g key={name}>
            <line x1={lx1} y1={ly1} x2={lx2} y2={ly2}
              className={cardinal ? 'hw-ws-cardinal-stroke' : 'hw-ws-rule-stroke'}
              strokeWidth={cardinal ? 3 : 1} />
            <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle"
              className={cardinal ? 'hw-ws-cardinal' : 'hw-ws-figure'}
              fontSize={size * (cardinal ? 0.046 : 0.033)} fontWeight="700">
              {name}
            </text>
          </g>
        )
      })}
      <circle cx={c} cy={c} r={size * 0.012} className="hw-ws-ink-fill" />
    </svg>
  )
}

/** A plotting grid with a true-north arrow, heavier every fifth line. */
function Grid({ columns, rows, heavy = 5, cell = 34 }) {
  const w = columns * cell
  const h = rows * cell
  return (
    <svg viewBox={`0 0 ${w + 2} ${h + 2}`} width="100%" role="img"
      aria-label={`A blank plotting grid, ${columns} squares across and ${rows} down, with true north at the top right.`}>
      <rect x="1" y="1" width={w} height={h} fill="none" className="hw-ws-ink-stroke" strokeWidth="1.5" />
      {Array.from({ length: columns - 1 }, (_, i) => i + 1).map((i) => (
        <line key={`v${i}`} x1={1 + i * cell} y1="1" x2={1 + i * cell} y2={h + 1}
          className={i % heavy === 0 ? 'hw-ws-grid-heavy' : 'hw-ws-grid'} />
      ))}
      {Array.from({ length: rows - 1 }, (_, i) => i + 1).map((i) => (
        <line key={`h${i}`} x1="1" y1={1 + i * cell} x2={w + 1} y2={1 + i * cell}
          className={i % heavy === 0 ? 'hw-ws-grid-heavy' : 'hw-ws-grid'} />
      ))}
      <g transform={`translate(${w - cell * 1.6}, ${cell * 0.5})`}>
        <line x1="0" y1={cell * 1.5} x2="0" y2="2" className="hw-ws-ink-stroke" strokeWidth="2" />
        <path d={`M -5 10 L 0 0 L 5 10 Z`} className="hw-ws-ink-fill" />
        <text x="0" y={cell * 1.5 + 13} textAnchor="middle" className="hw-ws-figure" fontSize="11" fontWeight="700">TRUE N</text>
      </g>
    </svg>
  )
}

function Sheet({ sheet }) {
  return (
    <section className="hw-ws-sheet">
      <div className="hw-ws-sheet-head">
        <h3>{sheet.id} · {sheet.title}</h3>
        {/* Both pointers: the lesson for someone working through the class,
            the chapter for someone with the book open beside them. */}
        <span className="hw-ws-refs">
          <span className="hw-label">{lessonLabel(sheet.lessons)}</span>
          <span className="hw-label hw-ws-chapter">{chapterLabel(sheet)}</span>
        </span>
      </div>

      <p className="hw-ws-fields">
        <Blanks text="Date ________________     Place ________________     Weather ______________" />
      </p>

      <p className="hw-ws-intro"><Rich text={sheet.intro} /></p>

      {sheet.setup?.map((line) => (
        <p key={line} className="hw-ws-setup"><Blanks text={line} /></p>
      ))}

      {sheet.columns && (
        <Table columns={sheet.columns} blankRows={sheet.rows} dense={Boolean(sheet.grid)} />
      )}

      {sheet.grid && (
        <div className="hw-ws-grid-wrap">
          <Grid columns={sheet.grid.columns} rows={sheet.grid.rows} heavy={sheet.grid.heavy} />
          {sheet.gridNote && <p className="hw-ws-gridnote"><Blanks text={sheet.gridNote} /></p>}
        </div>
      )}

      {sheet.summary && (
        <Table columns={sheet.summary.columns} blankRows={sheet.summary.rows} />
      )}
    </section>
  )
}

export default function Worksheets({ course, onHome, onCatalog }) {
  const w = course.worksheets

  return (
    <div className="hw-shell hw-ws" style={{ paddingBottom: 80 }}>
      <header className="hw-ws-chrome" style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24,
        padding: '26px 0 18px', borderBottom: '1px solid var(--rule)', flexWrap: 'wrap'
      }}>
        <a href="#/" onClick={(e) => { e.preventDefault(); onCatalog?.() }}
          style={{ fontFamily: 'var(--sans)', fontSize: 11, fontWeight: 700, letterSpacing: '.22em', color: 'var(--accent)', textDecoration: 'none' }}>
          HEARTWOOD UNIVERSITY
        </a>
        <a href={`#/${course.id}`} onClick={(e) => { e.preventDefault(); onHome?.() }}
          style={{ fontFamily: 'var(--sans)', fontSize: 12.5, color: 'var(--muted)' }}>
          ← {course.title}
        </a>
      </header>

      <div style={{ padding: '46px 0 10px' }}>
        <span className="hw-label" style={{ color: 'var(--accent)' }}>HEARTWOOD FIELD GUIDE</span>
        <h1 style={{ fontSize: 46, lineHeight: 1.06, fontWeight: 400, letterSpacing: '-.02em', margin: '12px 0 0' }}>
          {w.title}
        </h1>
        <p style={{ fontSize: 20, fontStyle: 'italic', color: 'var(--ink-3)', margin: '14px 0 0', maxWidth: '46em' }}>
          <Rich text={w.attribution} />
        </p>
        <p style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--ink-2)', margin: '14px 0 0', maxWidth: '46em' }}>
          <Rich text={w.blurb} />
        </p>
      </div>

      <div className="hw-ws-chrome hw-card" style={{ padding: '18px 22px', margin: '22px 0 0', display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="hw-btn hw-btn-solid" onClick={() => window.print()}>PRINT THESE PAGES</button>
        {!SINGLE_FILE && (
          <a className="hw-btn" href={w.pdf} download style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
            THE BOOK'S OWN PDF
          </a>
        )}
        <span style={{ fontFamily: 'var(--sans)', fontSize: 12.5, color: 'var(--muted)', flex: '1 1 260px', lineHeight: 1.5 }}>
          {SINGLE_FILE
            ? `${w.printingTips} This copy carries no files of its own, so these pages are the sheets — print them from here.`
            : `${w.printingTips} The PDF is ${w.pdfNote.replace(/^The book's own typeset copy, /, '')}`}
        </span>
      </div>

      <nav className="hw-ws-chrome" style={{ padding: '30px 0 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
        {w.appendices.map((a) => (
          <div key={a.id} className="hw-card" style={{ padding: '18px 20px' }}>
            <span className="hw-label">APPENDIX {a.id}</span>
            <h2 style={{ fontSize: 22, fontWeight: 400, margin: '8px 0 0' }}>{a.title}</h2>
            <p style={{ fontSize: 16, lineHeight: 1.5, color: 'var(--ink-4)', margin: '8px 0 0', textWrap: 'pretty' }}>{a.blurb}</p>
          </div>
        ))}
      </nav>

      {/* ---- Appendix A ---- */}
      <section className="hw-ws-appendix">
        <span className="hw-label">APPENDIX A</span>
        <h2>Compass Reference</h2>

        <figure className="hw-ws-figure-block">
          <CompassRose />
          <figcaption><Rich text={w.compassRose.caption} /></figcaption>
        </figure>

        <h3>A.1 The sixteen named directions</h3>
        <Table caption="Named directions and their bearings."
          columns={['Name', 'Bearing', 'Name', 'Bearing']}
          rows={Array.from({ length: 8 }, (_, i) => [
            w.directions[i * 2].name, w.directions[i * 2].bearing,
            w.directions[i * 2 + 1].name, w.directions[i * 2 + 1].bearing
          ])} />

        <h3>A.2 Converting bearings</h3>
        <Table caption={w.conversions.caption} columns={w.conversions.columns} rows={w.conversions.rows} />

        <h3>A.3 True north and magnetic north</h3>
        {w.norths.body.map((p) => <p key={p} className="hw-ws-prose"><Rich text={p} /></p>)}
        <div className="hw-ws-box">
          <span className="hw-label">{w.norths.rule.label}</span>
          <p><Rich text={w.norths.rule.body} /></p>
        </div>

        <h3>A.4 Declination examples</h3>
        <Table caption={w.declinationExamples.caption} columns={w.declinationExamples.columns} rows={w.declinationExamples.rows} />
        <p className="hw-ws-prose"><Rich text={w.declinationExamples.footnote} /></p>
      </section>

      {/* ---- Appendix B ---- */}
      <section className="hw-ws-appendix">
        <span className="hw-label">APPENDIX B</span>
        <h2>Navigation Mathematics</h2>

        <h3>B.1 Degrees, minutes and seconds</h3>
        <p className="hw-ws-prose"><Rich text={w.dms.body} /></p>
        <Table caption={w.dms.caption} columns={w.dms.columns} rows={w.dms.rows} />

        <h3>B.2 Decimal coordinates</h3>
        <p className="hw-ws-prose"><Rich text={w.dms.coordinates} /></p>

        <h3>B.3 Distance and scale</h3>
        <Table caption={w.distances.caption} columns={w.distances.columns} rows={w.distances.rows} />
        <Table caption={w.scales.caption} columns={w.scales.columns} rows={w.scales.rows} />
        <p className="hw-ws-prose"><Rich text={w.scales.footnote} /></p>

        <h3>B.4 Basic trigonometry</h3>
        <p className="hw-ws-prose"><Rich text={w.trig} /></p>
        <Table caption={w.courseError.caption} columns={w.courseError.columns} rows={w.courseError.rows} />

        <h3>B.5 Height</h3>
        <p className="hw-ws-prose"><Rich text={w.height.body} /></p>
        <Table caption={w.height.caption} columns={w.height.columns} rows={w.height.rows} />

        <h3>B.6 Time and longitude</h3>
        <p className="hw-ws-prose"><Rich text={w.timeLongitude.body} /></p>
        <Table caption={w.timeLongitude.caption} columns={w.timeLongitude.columns} rows={w.timeLongitude.rows} />
        {w.timeLongitude.notes.map((n) => <p key={n} className="hw-ws-prose"><Rich text={n} /></p>)}
        <div className="hw-ws-box">
          <span className="hw-label">{w.timeLongitude.check.label}</span>
          <p>{w.timeLongitude.check.body}</p>
        </div>
        <p className="hw-ws-prose" style={{ fontSize: 15 }}>
          <span className="hw-label">ANSWERS</span> {w.timeLongitude.check.answers}
        </p>
      </section>

      {/* ---- Appendix C ---- */}
      <section className="hw-ws-appendix">
        <span className="hw-label">APPENDIX C</span>
        <h2>Field Worksheets</h2>
        <p className="hw-ws-prose" style={{ fontStyle: 'italic' }}>{w.appendices[2].blurb}</p>
      </section>

      {w.sheets.map((s) => <Sheet key={s.id} sheet={s} />)}

      <p className="hw-ws-licence">{w.licence}</p>
    </div>
  )
}
