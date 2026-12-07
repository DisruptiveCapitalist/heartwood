import physicsI from './physics-i/course.js'
import electricity from './electricity/course.js'
import anatomy from './anatomy/course.js'
import algebra from './algebra/course.js'
import navigation from './navigation/course.js'

// The original brief (§18) said not to build a course catalog yet. The
// university handoff reverses that: the catalog is now the way in — except in
// a standalone class, where there is one class and so no catalog at all.

// Which classes THIS build contains. See src/lib/edition.js for the two
// constants, and vite.course.config.js for why a class is ever built alone.
//
// `__ONLY_COURSE__` is read here directly rather than through edition.js, and
// each class is listed in its own condition rather than filtered out of an
// array afterwards, because those two things are what make the other classes
// LEAVE THE BUNDLE instead of merely being hidden inside it.
//
// The define substitutes a string literal, so every condition below folds to
// true or false while the bundle is being written; the four classes a
// standalone build does not contain end up with no reachable reference, and
// their imports — and the hundred and fifty lesson files behind them — are
// dropped. Filtering the finished array cannot do this: the array still
// mentions all five, so all five have to exist. That was the first attempt,
// and it produced a 3.2 MB "standalone" class with the other four inside it.
//
// `build-single-file.mjs` checks the finished page for the other classes'
// subtitles and refuses to write a file that still carries one, because this
// is a build-tool behaviour rather than a line of our own code, and "the
// bundler is expected to drop it" is not a thing to take on trust.
//
// Nothing defines either constant in Node or under the test runner, so `ONLY`
// is null there and `courses` is every class — which is what the build scripts
// and the content tests walk.
const ONLY = typeof __ONLY_COURSE__ !== 'undefined' ? __ONLY_COURSE__ : null

/**
 * The classes this build contains. Adding one is a line here and a folder
 * beside the others — the catalog, the class home and the lesson player all
 * render whatever they are handed.
 */
export const courses = [
  ...(ONLY === null || ONLY === 'physics-i' ? [physicsI] : []),
  ...(ONLY === null || ONLY === 'electricity' ? [electricity] : []),
  ...(ONLY === null || ONLY === 'anatomy' ? [anatomy] : []),
  ...(ONLY === null || ONLY === 'algebra' ? [algebra] : []),
  ...(ONLY === null || ONLY === 'navigation' ? [navigation] : [])
]

/**
 * The classes built on the standard six-stage lesson shape.
 *
 * The Algebra Companion is not one of them: it runs on three pathways, the
 * learner answers questions, and it has its own player and its own validator.
 * Anything that assumes `course.lessons[id]` holds a standard lesson object —
 * the content tests, the generic player — should walk this list rather than
 * `courses`.
 */
export const standardCourses = courses.filter((c) => c.kind !== 'algebra')

/** Classes that have been written and can be opened. */
export const openCourses = courses.filter((c) => c.status !== 'coming')

/**
 * What the catalog shows after the written classes, or null for nothing at all.
 *
 * The learner's spec is clear that an empty promise is worse than nothing. With
 * Anatomy & Physiology open there is no fourth class announced, so the card is
 * off — the university handoff asks for exactly that. Put an object back here,
 * shaped like the one in the history of this file, when Class 4 is named.
 */
export const comingClass = null

export const defaultCourse = openCourses[0]

export function courseById(id) {
  return courses.find((c) => c.id === id) ?? null
}
