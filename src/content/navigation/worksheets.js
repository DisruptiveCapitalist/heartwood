// Appendices A, B and C of the Heartwood Field Guide, as data.
//
// The book's own copy of these is the PDF in `public/` — one typeset file,
// Design's, and the thing to print when a printer and a browser are both to
// hand. This file is the same three appendices built into the class, for the
// two cases the PDF cannot serve: the single-file build, which holds no
// assets and reaches no network, and a learner who wants one sheet rather
// than seventeen pages.
//
// Two rules were followed in transcribing it.
//
// 1. Every number here also appears in a lesson, and they agree. 446 yards
//    over two miles at 7.2° is Lesson 7's figure (31 yards per degree per
//    mile, linear — the tangent gives 445, and the lesson's approximation is
//    the one the book prints). 130 yards of width per mile at 3° and 5% is
//    Lesson 29's. Columbus's 7.2° west is the NOAA value cited in Lesson 7.
//    15° east on the Pacific coast is Lesson 7's Seattle figure. If a lesson
//    changes one of these, this file is wrong and the test will say so.
//
// 2. Each sheet cites both its LESSONS and its Field Guide CHAPTERS. The
//    lesson number is the useful pointer inside the class; the chapter number
//    is what a reader holding the book needs, and the book's own note now
//    sends that reader here for the printable copy, so the two have to agree.
//
//    They did not at first. C-4 was headed "Chapters 8, 9 and 11", but taking
//    and following a bearing is Chapter 10; C-5 was headed "Chapters 10 and
//    11", and the plotting it describes is Chapter 11's. Those went back to
//    Design rather than being corrected in their artifact, and Design's
//    revision of Appendix C — docs/briefs/handbook-appendix-c-worksheets.pdf —
//    carries both corrections. The numbers below are that revision's.
//
//    `worksheets.test.js` holds the three together: every chapter cited here
//    exists in the spec, and every lesson cited here has that chapter in its
//    own `fieldGuide` block. A chapter may be cited with no lesson behind it
//    — Chapter 27 is Arab and Muslim navigation, which the course carries as
//    Across Cultures cards rather than as a lesson — but never the reverse.

/** A blank to write on. The renderer turns each run of underscores into a rule. */
const B = '________'

export const compassRose = {
  caption: `The 360° compass rose. Bearings are measured clockwise from north and written as three digits: 045, not 45. Cardinal points in red; intermediate points in black.`,
  cardinals: ['N', 'E', 'S', 'W']
}

export const directions = [
  { name: 'N', bearing: '000°' }, { name: 'S', bearing: '180°' },
  { name: 'NNE', bearing: '022.5°' }, { name: 'SSW', bearing: '202.5°' },
  { name: 'NE', bearing: '045°' }, { name: 'SW', bearing: '225°' },
  { name: 'ENE', bearing: '067.5°' }, { name: 'WSW', bearing: '247.5°' },
  { name: 'E', bearing: '090°' }, { name: 'W', bearing: '270°' },
  { name: 'ESE', bearing: '112.5°' }, { name: 'WNW', bearing: '292.5°' },
  { name: 'SE', bearing: '135°' }, { name: 'NW', bearing: '315°' },
  { name: 'SSE', bearing: '157.5°' }, { name: 'NNW', bearing: '337.5°' }
]

export const conversions = {
  caption: `Common conversions.`,
  columns: ['You have', 'Rule', 'Example'],
  rows: [
    [`a bearing; want the back bearing`, `add 180°; if over 360°, subtract 360°`, `070° → 250°; 300° → 120°`],
    [`a quadrant bearing (N 30° E)`, `N…E: as is · S…E: 180 − · S…W: 180 + · N…W: 360 −`, `N30E = 030° · S45E = 135° · S20W = 200° · N60W = 300°`],
    [`degrees; want mils (6,400 to a circle)`, `multiply by 17.78`, `90° = 1,600 mils`],
    [`a clock direction (12 = ahead)`, `each hour = 30°`, `2 o'clock = 60° right of your heading`]
  ]
}

export const norths = {
  body: [
    `**True north** is the direction of the North Pole, the axis the Earth turns on. Maps are drawn to it. **Magnetic north** is where your compass needle points. It is set by the Earth's magnetic field, which is not aligned with the axis and slowly drifts. The angle between them at any place is the **declination**.`,
    `Declination is **east** when the needle points east of true north, and **west** when it points west. In Columbus, Ohio, it is about **7.2° west** (2026). Across the United States it runs from about 15° east on the Pacific coast to about 14° west in New England. It changes by a fraction of a degree a year, so check the current value for your area with the NOAA magnetic field calculator before a trip.`
  ],
  rule: {
    label: `THE ONE RULE`,
    body: `True = magnetic + declination, counting east as plus and west as minus. To go the other way, from map to compass, subtract it instead. A memory aid for map to compass: "East is least, west is best": subtract east, add west.`
  }
}

export const declinationExamples = {
  caption: `Worked corrections.`,
  columns: ['Where', 'Declination', 'Compass to map', 'Map to compass'],
  rows: [
    [`Columbus, OH`, `7.2° W (−7.2)`, `300° M → 292.8° T`, `045° T → 052.2° M`],
    [`New England`, `about 14° W (−14)`, `090° M → 076° T`, `180° T → 194° M`],
    [`Pacific coast`, `about 15° E (+15)`, `100° M → 115° T`, `270° T → 255° M`],
    [`On the agonic line`, `0°`, `no change`, `no change`]
  ],
  footnote: `Ignore 7.2° for two miles and you finish about 446 yards from where you meant to be (Lesson 7).`
}

export const dms = {
  body: `A degree is divided into 60 **minutes** (′), and a minute into 60 **seconds** (″). To convert to decimal degrees, divide minutes by 60 and seconds by 3,600, and add.`,
  caption: `Converting.`,
  columns: ['Direction', 'Working', 'Result'],
  rows: [
    [`39° 57′ 36″ to decimal`, `39 + 57/60 + 36/3600`, `39.96°`],
    [`39.96° to DMS`, `0.96 × 60 = 57.6′; 0.6 × 60 = 36″`, `39° 57′ 36″`],
    [`83.00° to DMS`, `no fraction`, `83° 00′ 00″`]
  ],
  coordinates: `Latitude is positive north of the Equator and negative south. Longitude is positive east of Greenwich and negative west. Columbus is about **39.96, −83.00**: 39.96° N, 83.00° W. Latitude is always written first.`
}

export const distances = {
  caption: `Distances on the Earth.`,
  columns: ['Measure', 'Equals'],
  rows: [
    [`1 minute of latitude`, `1 nautical mile = 6,076 ft`],
    [`1 degree of latitude`, `60 nautical miles ≈ 69 statute miles`],
    [`1 degree of longitude`, `69 × cos(latitude) miles; at 40°, about 53 miles`],
    [`1 nautical mile`, `1.151 statute miles = 1.852 km`]
  ]
}

export const scales = {
  caption: `Map scales.`,
  columns: ['Scale', '1 inch on the map', '1 cm on the map'],
  rows: [
    [`1:24,000 (USGS 7.5′)`, `2,000 ft`, `240 m`],
    [`1:25,000`, `2,083 ft`, `250 m`],
    [`1:50,000`, `4,167 ft`, `500 m`],
    [`1:62,500`, `about 1 mile`, `625 m`]
  ],
  footnote: `**Ground distance = map distance × scale.** Example: 3.5 inches on a 1:24,000 map is 3.5 × 2,000 = 7,000 ft, about 1.3 miles.`
}

export const trig = `In a right triangle, for an angle A: **tan A** = opposite ÷ adjacent; **sin A** = opposite ÷ hypotenuse; **cos A** = adjacent ÷ hypotenuse. Navigation mostly needs tan.`

export const courseError = {
  caption: `How far off course you are, per mile walked: 1,760 × tan(error).`,
  columns: ['Course error', 'Yards off per mile', 'tan'],
  rows: [
    [`1°`, `30.7`, `0.0175`],
    [`2°`, `61.5`, `0.0349`],
    [`3°`, `92.2`, `0.0524`],
    [`5°`, `154`, `0.0875`],
    [`10°`, `310`, `0.1763`]
  ]
}

export const height = {
  body: `**Height = distance × tan(angle) + eye height.** Example: a tree 100 ft away at 30° with your eye at 5 ft: 100 × 0.577 + 5 = 62.7 ft. At exactly 45°, tan is 1, so height = distance + eye height: no tables needed (Lesson 36).`,
  caption: `tan of common clinometer angles.`,
  columns: ['Angle', 'tan'],
  rows: [
    [`10°`, `0.176`], [`20°`, `0.364`], [`30°`, `0.577`], [`35°`, `0.700`],
    [`40°`, `0.839`], [`45°`, `1.000`], [`50°`, `1.192`], [`60°`, `1.732`]
  ]
}

export const timeLongitude = {
  body: `The Earth turns 360° in 24 hours, so:`,
  caption: `Time is longitude.`,
  columns: ['Time', 'Longitude'],
  rows: [[`1 hour`, `15°`], [`4 minutes`, `1°`], [`4 seconds`, `1′`]],
  notes: [
    `**Solar noon in Columbus:** Eastern Standard Time is set for 75° W. Columbus is at 83° W, 8° farther west, so the Sun reaches its highest point 8 × 4 = 32 minutes later: about 12:32 EST, or 1:32 on daylight time. The **equation of time** moves this by up to about 16 minutes either way through the year (Lesson 14).`,
    `**Why clocks mattered at sea:** one hour of clock error is 15° of longitude. At 40° latitude that is 15 × 60 × cos 40° ≈ **690 nautical miles**; at 20.7°, 842. A clock good to 3 seconds a day errs about 0.75 nautical miles a day of longitude at the Equator (Lesson 26).`
  ],
  check: {
    label: `CHECK YOURSELF`,
    body: `1. Convert 41° 30′ to decimal. 2. How far is 2.25 inches on a 1:24,000 map? 3. You read 40° to a treetop from 60 ft away, eye at 5 ft. How tall? 4. Your watch is 8 minutes fast. How far off in longitude?`,
    answers: `1. 41.5°. 2. 4,500 ft. 3. 60 × 0.839 + 5 = 55.3 ft. 4. 2°.`
  }
}

// ---- Appendix C ----------------------------------------------------------
//
// Nine sheets, in the book's order, which is also the course's: predict,
// measure, compare. Each `rows` count is what fits on a printed page beneath
// its headings; `summary` is the band at the foot where the comparison goes.

export const sheets = [
  {
    id: 'C-1',
    title: `Shadow observations`,
    lessons: ['lesson-12', 'lesson-13'],
    chapters: [5],
    intro: `Set a stick upright on level ground. Mark the shadow tip at two chosen times; join the marks for a west–east line. Predict first.`,
    setup: [`Prediction: the shadow line will run ${B} °, and the tip will move toward ${B}`],
    columns: ['Mark', 'Clock time', 'Shadow length', 'Notes'],
    rows: 5,
    summary: { columns: ['Shadow line bearing (true)', 'Compass bearing, corrected', 'Difference'], rows: 2 }
  },
  {
    id: 'C-2',
    title: `Solar-time estimates`,
    lessons: ['lesson-14'],
    chapters: [6],
    intro: `Find solar noon from the shortest shadow, then compare with your clock. Expected noon = 12:00 + 4 min × (your longitude − zone meridian), ± the equation of time.`,
    setup: [`Longitude ${B} · Zone meridian ${B} · Difference × 4 min = ${B} · Equation of time today ${B}`],
    columns: ['Clock time', 'Shadow length', 'Clock time', 'Shadow length'],
    rows: 7,
    summary: { columns: ['Predicted solar noon', 'Observed (shortest shadow)', 'Difference, minutes'], rows: 2 }
  },
  {
    id: 'C-3',
    title: `Star observations`,
    lessons: ['lesson-17', 'lesson-18', 'lesson-19'],
    chapters: [7, 27],
    intro: `Measure the height of Polaris (fists ≈ 10°, or a kamal). Apply the hour correction from Lesson 18's table. Compare with your map latitude.`,
    setup: [`Predicted latitude ${B} · Method: fist / kamal / other ${B}`],
    columns: ['Clock time', 'Polaris height', 'Correction', 'Latitude estimate', 'Map latitude', 'Error'],
    rows: 6,
    summary: { columns: ['Southern sky (if visible): pointer used', 'Estimated pole direction', 'Check'], rows: 2 }
  },
  {
    id: 'C-4',
    title: `Compass bearings`,
    lessons: ['lesson-07', 'lesson-08', 'lesson-09'],
    chapters: [8, 9, 10],
    intro: `Take each bearing twice. Convert with true = magnetic + declination (east +, west −).`,
    setup: [`Declination here ${B} ° E / W · Source and year ${B}`],
    columns: ['Target', 'Bearing 1 (M)', 'Bearing 2 (M)', 'Average (M)', 'True', 'Back bearing'],
    rows: 8
  },
  {
    id: 'C-5',
    title: `Map plotting`,
    lessons: ['lesson-10'],
    chapters: [11],
    intro: `Copy the features you can identify onto the grid at a stated scale. Mark your plotted position with a dot and a circle for its width.`,
    setup: [`Map sheet ${B} · Scale: one square = ${B} yards`],
    grid: { columns: 20, rows: 14, heavy: 5 },
    gridNote: `Grid: 20-unit squares, heavier every five. North arrow top right; draw your own declination arrow beside it.`
  },
  {
    id: 'C-6',
    title: `Triangulation`,
    lessons: ['lesson-21', 'lesson-22'],
    chapters: [12],
    intro: `Three landmarks, three bearings, plotted as true lines. Predict the cut quality from the angles before plotting.`,
    setup: [`Prediction: the weakest line will be ${B} because ${B}`],
    columns: ['Landmark', 'Bearing (M)', 'Bearing (T)', 'Back bearing (T)', 'Angle to next'],
    rows: 3,
    grid: { columns: 20, rows: 11, heavy: 5 },
    gridNote: `Plot the back bearings from each landmark. Size of the triangle: ${B} · Position: ${B}`
  },
  {
    id: 'C-7',
    title: `Pace counting`,
    lessons: ['lesson-23'],
    chapters: [13],
    intro: `Walk a measured 100 yards (or metres) several times, on flat, uphill and rough ground. Count double paces.`,
    setup: [`Measured course length ${B} · Surface ${B}`],
    columns: ['Run', 'Ground', 'Double paces', 'Paces per 100', 'Notes'],
    rows: 9,
    summary: { columns: ['Average, flat', 'Average, uphill', 'Average, rough', 'Spread (%)'], rows: 2 }
  },
  {
    id: 'C-8',
    title: `Dead reckoning`,
    lessons: ['lesson-24', 'lesson-25', 'lesson-29'],
    chapters: [15, 30],
    intro: `Record each leg. Predict where you will finish and how wide (about 130 yd per mile at 3° and 5%). Then compare.`,
    setup: [`Start ${B} · Last fix ${B} · Time ${B}`],
    columns: ['Leg', 'Time', 'Bearing (T)', 'Paces', 'Distance', 'Running total'],
    rows: 7,
    summary: { columns: ['Predicted finish', 'Predicted width', 'Actual finish', 'Error and direction'], rows: 2 }
  },
  {
    id: 'C-9',
    title: `Height measurements`,
    lessons: ['lesson-36'],
    chapters: [14],
    appendix: 'B',
    intro: `Height = distance × tan(angle) + eye height. At 45°, height = distance + eye height.`,
    setup: [`Eye height ${B} · Clinometer or method ${B}`],
    columns: ['Object', 'Prediction', 'Distance', 'Angle', 'tan', 'Height', 'Check'],
    rows: 8
  }
]

export default {
  title: `Field Worksheets and Quick Reference`,
  attribution: `Appendices A, B and C from *Heartwood Field Guide: Finding Your Way Without Modern Technology*, by D. Steve Sells.`,
  blurb: `The rose, the named directions, every calculation in the book with one worked example each, and nine blank sheets. Print as many copies as you need, and carry them in a clipboard or a zip bag.`,
  printingTips: `Letter paper, "actual size" (not "fit to page"), so the compass rose and scales measure true. Single-sided is easiest to use in the field.`,
  pdf: 'heartwood-field-worksheets.pdf',
  pdfNote: `The book's own typeset copy, seventeen pages, 4.3 MB.`,

  // The hosted file's fingerprint, checked on every test run. A typeset PDF
  // cannot be read by the suite — its text is drawn as outlines, so nothing
  // in it can be asserted against — and it drifted out of step with the book
  // once already, on the two chapter headings below. The hash is therefore a
  // tripwire rather than a check: swap the file and the suite fails until
  // somebody has read the new one and written down what they found.
  //
  // To update: shasum -a 256 public/heartwood-field-worksheets.pdf
  pdfFingerprint: {
    sha256: 'ac96c9e3dda2133f38ac9beb2dbb61e85d4a8a4803bab4a514f03c7fe1f9c92f',
    bytes: 4476643,
    pages: 17,
    checked: `2026-11-23. Design's re-export. Appendices A and B unchanged from the
      first delivery; C-4 now reads Chapters 8, 9 and 10 and C-5 reads Chapter 11,
      which are the two corrections, and no other page differs.`
  },
  licence: `© 2026 D. Steve Sells. Free to print and copy for personal and group (non-commercial) use. Not for resale. Heartwood Press.`,
  appendices: [
    { id: 'A', title: `Compass Reference`, blurb: `The rose, the named directions, conversions and declination.` },
    { id: 'B', title: `Navigation Mathematics`, blurb: `Every calculation in the book, with one worked example each. A pencil is enough; a calculator with tan helps.` },
    { id: 'C', title: `Field Worksheets`, blurb: `Nine sheets. Each follows the book's order: predict, measure, compare. Keep the completed sheets together; your own record of errors is the most useful reference you will own.` }
  ],
  compassRose,
  directions,
  conversions,
  norths,
  declinationExamples,
  dms,
  distances,
  scales,
  trig,
  courseError,
  height,
  timeLongitude,
  sheets
}
