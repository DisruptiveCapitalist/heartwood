// Which classes a build contains.
//
// Heartwood is built along two axes, and each is one compile-time constant.
//
//   __SINGLE_FILE__   whether this is the one-file copy you can email
//   __ONLY_COURSE__   whether this is the whole university, or one class alone
//
// A standalone class is the same code, the same lessons and the same engine,
// with the catalog and the other classes left out of the bundle entirely. That
// is what the Field Guide points its readers at — a reader who bought the book
// is owed the Navigation class, not a shop window with four other classes in
// it — and it is what a class offered on its own has to be.
//
// Neither constant is defined by the test runner, which defines no globals at
// all, so a test run always reads as the full university. The content tests
// walk every class and would have nothing to walk otherwise.
//
// The class list itself is NOT built from `onlyCourseId`. It reads the define
// directly, in src/content/index.js, and the comment there says why: a value
// that has travelled through this module can no longer be folded away, and
// folding it away is the entire point. What is left here is what the screens
// need at runtime — whether there is a catalog to link back to.

const declared = typeof __ONLY_COURSE__ !== 'undefined' ? __ONLY_COURSE__ : null

/** The id of the one class this build contains, or null for the university. */
export const onlyCourseId = typeof declared === 'string' && declared ? declared : null

/** True in a build of one class on its own. There is no catalog in one. */
export const isStandalone = onlyCourseId !== null
