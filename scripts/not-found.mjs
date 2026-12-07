// The page GitHub Pages serves for an address that does not exist.
//
// This matters more than a 404 usually does, because one of these addresses is
// going into a printed book, and a printed address cannot be corrected. Pages
// is case-sensitive and has no server-side rewriting, so /heartwood/Navigation/
// is a 404 while /heartwood/navigation/ is the class — and a reader who
// capitalised what they typed has no way of knowing that is all that was wrong.
//
// Pages serves /404.html for ANY missing path under the site, which is the one
// hook available here. Filling it with every real address turns every mistyping
// into a page with the right link on it, rather than GitHub's own 404 with
// nothing on it.
//
// The links are absolute. They have to be: this page is served AT the address
// that failed, so a relative link from /heartwood/Navigation/ would resolve
// against a folder that does not exist.
//
// Plain HTML and inline styles, like the fallback inside index.html. The app's
// stylesheet is hashed and lives in a folder this page cannot assume anything
// about, and a 404 that cannot render is not much of a 404.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function notFoundPage({ site, editions }) {
  const row = (href, title, note) => `
          <li style="margin: 0 0 20px;">
            <a href="${esc(href)}" style="color: #8a5a3c; font-size: 20px;">${esc(title)}</a>
            <div style="font-size: 16px; color: #6b6155; margin-top: 3px;">${esc(note)}</div>
          </li>`

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Not found — Heartwood University</title>
    <meta name="robots" content="noindex" />
  </head>
  <body style="font-family: Georgia, 'Times New Roman', serif; background: #efe8db; color: #231e18; margin: 0; padding: 60px 24px;">
    <div style="max-width: 640px; margin: 0 auto;">
      <p style="font-family: -apple-system, 'Segoe UI', Helvetica, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: .22em; color: #8a5a3c; margin: 0;">
        HEARTWOOD UNIVERSITY
      </p>
      <h1 style="font-size: 38px; line-height: 1.15; font-weight: normal; margin: 18px 0 0;">
        There is nothing at that address
      </h1>
      <p style="font-size: 20px; line-height: 1.55; color: #3d362d; margin: 22px 0 0;">
        Most often this is capitalisation: these addresses are case-sensitive and
        all lowercase, so <em>Navigation</em> will not find what <em>navigation</em>
        does. Everything that is here is listed below.
      </p>
      <ul style="list-style: none; padding: 0; margin: 34px 0 0;">
${row(`${site}/`, 'Heartwood University', 'All five classes, and a catalogue to pick one from.')}
${editions.map((e) => row(e.url, e.title, `This class on its own, at ${e.url.replace(/^https?:\/\//, '')}`)).join('\n')}
      </ul>
      <p style="font-size: 17px; line-height: 1.55; color: #6b6155; margin: 34px 0 0; padding-top: 22px; border-top: 1px solid #d8cdba;">
        Learn the heart of a subject. See it in the world.
      </p>
    </div>
  </body>
</html>
`
}
