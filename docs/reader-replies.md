# Replies to readers of the Field Guide

The book tells a reader that a companion course exists and to write to
`heartwoodpress.books@gmail.com` if they want it. These are the two replies
that fulfil that promise. Keep them here rather than in a drafts folder, so
that when an address or a file changes, the thing that has to change with it is
in the repository and visible.

**The first reply is the one you send.** The second exists only for someone who
writes back to say the link did not work for them.

---

## 1 · The standard reply — a link, no attachments

The link alone keeps every promise the book makes, the printable PDF included.
Nothing needs to be attached, and nothing needs to be built.

> **Subject:** Your Navigation class — Heartwood Press
>
> Thank you for writing in, and for reading the Field Guide.
>
> The companion class is here, free, and yours to keep:
>
> https://disruptivecapitalist.github.io/heartwood/navigation/
>
> It opens straight in a browser — phone, tablet or computer. There is nothing
> to install, no account to make and no sign-in. Thirty lessons across six
> weeks, about half an hour each, following the same ground as the book, and
> six further optional ones if you want them.
>
> The worksheets are in there too. On the Worksheets page you will find all
> nine blank sheets from Appendix C, along with Appendices A and B. You can
> print them straight from the page, or download the typeset PDF — that is the
> free printable the book mentions.
>
> One thing worth knowing: the class remembers where you got to, and anything
> you write in it, in the browser you are using. Come back on the same device
> and it will pick up where you left off. Open it somewhere else and it will
> start fresh.
>
> If the link gives you any trouble at all, just reply and I will send the
> whole class to you as a file instead.
>
> With thanks,
> Heartwood Press

---

## 2 · The fallback — the class as a file

Only for a reader who has already told you the link did not work. **Two
attachments, not one.** The single-file class cannot carry a PDF inside it, so
the printable the book promised has to travel beside it.

Attach:

| File | Where it is | Size |
|---|---|---|
| `The Art and Science of Navigation.html` | the project root | 2.0 MB |
| `heartwood-field-worksheets.pdf` | `public/` | 4.3 MB |

> **Subject:** Your Navigation class, as a file
>
> Sorry the link gave you trouble. Here is the class as a file instead, with
> the worksheets beside it.
>
> Save the HTML file somewhere you will find it again — your Desktop or your
> Documents folder — and then double-click it. It opens in your browser and
> runs from your own machine. It does not need the internet, and there is
> nothing to install.
>
> Two things about this version:
>
> Keep the file where you first put it. The class saves your progress against
> that location, so moving it later will look as though you have started over.
>
> The worksheets are inside the file and print from the page, but a typeset PDF
> cannot travel inside a single file, so it is attached separately. That is the
> one the book refers to.
>
> With thanks,
> Heartwood Press

---

## An optional postscript, deliberately left out

The book promises a free class. A reader who writes in to claim it is being
answered, not sold to, so neither reply mentions the other four classes. If you
want it, this is the gentlest version — but it is your call, not a default:

> P.S. There are four more classes in the same shape — Physics, Electricity &
> Energy, Anatomy & Physiology, and Algebra. They live at
> https://disruptivecapitalist.github.io/heartwood/ if you are curious.

Be aware that this sends a reader to the catalog, which may one day carry
prices. That is a different thing from the free class they were promised, and
it is the reason it is not switched on here.

---

## Keeping these true

**The address.** Both replies print it. It is the one fact here that is not
derived from the course, and it appears in exactly one place in the build:
`SITE` in `scripts/editions.mjs`, overridable with `HEARTWOOD_SITE`. If it ever
moves, change it there, rebuild, regenerate the QR codes, and change it in this
file. Nothing in the printed book depends on it, so moving it is safe.

**The file.** `The Art and Science of Navigation.html` is built on demand and
is not committed:

    HEARTWOOD_COURSE=navigation node scripts/build-single-file.mjs

That build refuses to write a file containing any other class's subtitle or the
catalog screen, so a file it produces is the Navigation class and nothing else.
Rebuild it whenever the class changes; do not keep an old copy to hand out.

**The PDF.** `public/heartwood-field-worksheets.pdf`, seventeen pages, SHA-256
`ac96c9e3dda2133f38ac9beb2dbb61e85d4a8a4803bab4a514f03c7fe1f9c92f`. The suite
checks that hash on every run, so the copy you attach is the copy the class
serves and the copy Design typeset.
