// What a standalone class needs to know about itself, and the one place that
// knows where Heartwood lives on the web.
//
// Everything here is DERIVED from the class's own content file. The title, the
// blurb and whether the build needs `public/` are read from the course object,
// not kept in a second list beside it — a second list is a second thing to
// forget, and this project has already been bitten once by two copies of the
// same fact drifting apart.
//
// The site address is the one fact that is not in the content, because it is
// not a property of the class. Override it with HEARTWOOD_SITE when the
// classes move to a domain of their own; nothing else has to change.

// `courses` is edition-filtered by a compile-time constant that nothing
// defines in Node, so here — and only here — it is every class. Named for what
// it is in this context, so nobody reads it as the app's own list.
import { courses as allCourses } from '../src/content/index.js'

export const SITE = (process.env.HEARTWOOD_SITE ?? 'https://disruptivecapitalist.github.io/heartwood')
  .replace(/\/+$/, '')

export const COURSE_IDS = allCourses.map((c) => c.id)

/**
 * The build description for one class on its own.
 *
 * Throws on an unknown id, and it throws HERE — before Vite has been started,
 * before a bundle has been written and before anything has been published —
 * rather than leaving the tripwire in `src/lib/edition.js` to fire in someone's
 * browser.
 */
export function edition(id) {
  const course = allCourses.find((c) => c.id === id)
  if (!course) {
    throw new Error(
      `There is no class with the id "${id}". The classes are: ${COURSE_IDS.join(', ')}.`
    )
  }
  return {
    id,
    course,
    title: course.title,
    blurb: course.blurb,
    // Where this class answers on the web, which is what the no-JavaScript
    // fallback inside the one-file copy has to offer a reader on a tablet.
    url: `${SITE}/${id}/`,
    // Only Navigation carries anything in `public/` — the Field Guide's typeset
    // worksheet appendices. A class that does not use them should not be
    // shipped a 4.3 MB PDF it never links to.
    needsPublic: Boolean(course.worksheets)
  }
}

/**
 * The Vite plugin that makes `index.html` describe one class rather than the
 * university. Every replacement is asserted: the page is the first thing a
 * reader sees and the last thing anybody re-reads, so a silent miss here would
 * ship a class titled "Heartwood University" pointing at the wrong address.
 */
export function editionHtml(ed) {
  const swap = (html, from, to, what) => {
    if (!html.includes(from)) {
      throw new Error(`index.html no longer contains the ${what} this build has to rewrite: ${from}`)
    }
    return html.replace(from, () => to)
  }
  return {
    name: 'heartwood-edition-html',
    transformIndexHtml(html) {
      let out = html
      out = swap(out,
        '<title>Heartwood University</title>',
        `<title>${ed.title} — Heartwood University</title>`,
        'page title')
      out = swap(out,
        '<meta name="description" content="Learn the heart of a subject. See it in the world." />',
        `<meta name="description" content="${ed.blurb.replace(/"/g, '&quot;')}" />`,
        'description')
      // The fallback page's web address. In the university copy this is the
      // catalog; in a class on its own it must be that class, or a reader on an
      // iPad is sent to a shop window instead of the thing they were given.
      out = swap(out,
        'href="https://disruptivecapitalist.github.io/heartwood/" style="color: #8a5a3c;">disruptivecapitalist.github.io/heartwood</a>',
        `href="${ed.url}" style="color: #8a5a3c;">${ed.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>`,
        'fallback web address')
      return out
    }
  }
}
