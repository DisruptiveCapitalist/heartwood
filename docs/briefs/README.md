# The briefs

The documents Heartwood is built from, converted to Markdown so they can be
read, searched and diffed here instead of living in a zip in someone's
Downloads folder. The Word originals are the learner's; these are faithful text
extractions of them, not edits.

Read these before writing a lesson. They are the authority on *what* a class
teaches and what it must not do — this repository is the authority on how.

| File | What it is |
| --- | --- |
| `original-brief.md` | The original Heartwood brief. Defines the six stages, the four tutor voices, the "I don't get it" routes, the Understanding Map and the Journal. Applies to every class. |
| `lesson-engine-handoff.md` | The Physics I lesson-engine handoff: the full specification of the player, the stages and the panels. Still applies to every class. |
| `university-handoff.md` | The multi-class handoff. The catalog, the class home, and how to add a class. Also records which Lesson 1 copy was approved by the learner. |
| `physics-i-lessons-3-30.md` | The build package for Physics I, Lessons 3–30. **Built: 30/30.** |
| `anatomy-course-spec.md` | The full Anatomy & Physiology course spec, all 30 lessons. **Built: 30/30.** Sections 5, 6 and 8 are what you need. |
| `navigation-handoff.md` | The Navigation design handoff. **The four decisions that override the brief** are in it: cultures spread through the course rather than gathered at the end, completion on the Feynman submission, long field exercises becoming simulations, and the Field Guide being out of scope. All four are built; this is where they came from. Its storage-key note describes the DESIGN PROTOTYPES, not this app — see below. |
| `navigation-week-7.md` | The optional Field Week, Lessons 31–35, which gives the handbook's Part V the lessons it never had. **Built: 5/5.** Optional means optional in the code as well as the copy — see `isOptionalWeek` in `schema.js` and the guards in `completion.test.js`. |
| `field-guide-spec.md` | The Heartwood Field Guide spec: the companion handbook to the Navigation class, in 31 chapters across six parts. **Every chapter now has a lesson behind it. It is the authority on chapter numbers**, which every Navigation lesson cites, and on what each chapter must contain. |

Navigation's six-week outline arrived in the chat and lives in
`src/content/navigation/course.js`, which is the record of it. **Built: 30/30.**
Its design handoff is `navigation-handoff.md`, which was missing from this
folder until the Week 7 package arrived — the repository said for five weeks
that Navigation had no build package, and it did. That outline and the Field Guide spec
disagreed about Week 5, and the spec won — see the comment on the week in
`course.js`. Check the spec's chapter list before writing a `fieldGuide` block;
Week 5 was first built pointing at Chapter 14, which is about measuring the
height of a tree.

**Every one of the Field Guide's thirty-one chapters now has a lesson behind
it.** Part V got Field Week, 31 to 35, covering chapters 17 to 22 with 19 and
20 sharing Lesson 33. Chapter 14, Measuring Height with a Compass, got Lesson
36, which sits in a second optional block of its own: it belongs beside Week
5's measuring, Week 5 was full, and it is not part of Field Week's argument
about signs — so it is shelved honestly rather than filed under a heading it
contradicts.

The paragraph below is kept as the record of why Week 6 looked as it did.

**Two parts of the Field Guide spec have no lesson anywhere in the class, and
that was a decision rather than an oversight.** Week 6's five slots went to the
outline's own five titles, and the two debts the course had already run up —
longitude, promised to the learner since Lesson 3 and named for Week 6 in
Lesson 25, and emergency navigation — took two of them. So **Chapter 14,
Measuring Height with a Compass**, appears only as a formal-names term in
Lessons 23 and 29; and the whole of **Part V, chapters 17 to 22** — wind and
weather, water and drainage, plants, animals, geology, the human landscape —
has no lesson at all. Those chapters still have to be written for the handbook
and the lessons are not there to support them. A seventh week, or a second
class, is the obvious home, and it is the learner's call.

**Six things the spec asks for that no lesson carries.** Chapter 23 wants the
Bighorn Medicine Wheel and the alignments proposed for it; Lesson 28 is the
lesson behind Chapter 23 and its one Across Cultures slot holds the Chacoan
Great North Road, which that lesson needs. Chapter 25 wants the signs of land
and the training of navigators; the course's two Pacific slots, in Lessons 19
and 24, hold the star compass and *etak*. All three cards were therefore written
for the handbook alone and filed in `docs/cards/` — see the README there. They
are the only cards in the course with no lesson behind them, and each says at
its head why it is one. Chapter 26, Maya and Mesoamerican Navigation, is the
fourth and the largest: no lesson carries a Mesoamerican card at all, so that
file holds four of them plus a note on the Olmec lodestone, which the evidence
will not carry as a card. Chapter 29, African and Indian Ocean Navigation, is
the fifth and holds five cards: Lessons 8 and 18 are the region's only lessons
and Chapter 27 already has them. Chapter 27 itself is the sixth: its astrolabe
section needed the distinction between the planispheric instrument, which is an
astronomical computer used standing still, and the mariner's astrolabe, which
is a different object and Iberian.

**Appendices A, B and C arrived as a typeset PDF, not as a brief.** The
compass reference, the navigation mathematics and the nine blank worksheets are
Design's finished artifact rather than a specification, so the file itself is
the record: `public/heartwood-field-worksheets.pdf`, carried by the web build
and offered from `#/navigation/worksheets`. Everything in it was checked
against the lessons and agrees with them — 446 yards over two miles at 7.2°,
Columbus's declination, 130 yards of width per mile at 3° and 5%, the Seattle
and New England figures, and every table recomputed in `worksheets.test.js`.

**Two chapter references in it did not survive this folder, and Design has
fixed both.** Worksheet C-4, *Compass bearings*, was headed "Chapters 8, 9 and
11", but taking and following a bearing is Chapter 10; Chapter 11 is using a
compass with a map. Worksheet C-5, *Map plotting*, was headed "Chapters 10 and
11", and the plotting it describes is Chapter 11's. The two were a single slip
that had moved along one place. The spec is the authority on chapter numbers,
so this went back to Design rather than being corrected here, and the revision
is `handbook-appendix-c-worksheets.pdf`: C-4 now reads 8, 9 and 10, C-5 reads
11. The class's sheets carry those corrected numbers beside their lesson
numbers, and `worksheets.test.js` holds all three together — every chapter
cited exists in the spec, and every lesson cited has that chapter in its own
`fieldGuide` block.

**The hosted printable has been re-exported to match, and the two now agree.**
The book's note — "These worksheets, with Appendices A and B, are available as
a free printable PDF from the free companion course" — sends readers here for
that file, so it had to.

**The free companion course has an address of its own:**

> <https://disruptivecapitalist.github.io/heartwood/navigation/>

That is the Navigation class alone — no catalog, no other classes in the bundle.
A reader who bought the book is owed this class; handing them a shop window with
four other classes on it, one of which may later carry a price, is not the same
thing. See "Each class on its own" in the root README for how it is built, and
`HEARTWOOD_SITE` for the one thing to change if it moves to a domain of its
own.

**The book went to press without that address, and this is the record of
what happened instead.** The printed Field Guide carries no URL and no QR code.
It says only that a companion course is offered, and gives an address to write
to:

> heartwoodpress.books@gmail.com

So the appendix was never set against the web address, and **nothing in print
depends on the repository's name.** The account and the repo can be renamed, or
the whole thing moved to a domain, at any time and without breaking a reader's
copy. The constraint that shaped the two paragraphs above no longer exists.

Two things follow. The six QR codes in `docs/qr/` have no job at the moment;
they were generated for an appendix that shipped without them, and they are
kept for a second edition or for use away from the page. And the delivery of
the class is now a reply to an email rather than a scan or a typed URL — the
two replies that fulfil the book's promise are drafted in
`docs/reader-replies.md`, and the standard one is a link with no attachments,
because the class serves the printable PDF itself.

Appendices A and B are unchanged from the first
delivery, every page of C is the same but for the two corrected headings, and
the folios are the standalone run again rather than the bound C–1 to C–9.

A typeset PDF is the one thing in this repository the test suite cannot read:
its text is drawn as outlines, so no assertion can reach inside it. What it can
do is notice a change, so `worksheets.js` records the hosted file's SHA-256,
length and page count and `worksheets.test.js` checks all three. Swap the file
and the suite fails until somebody has read the new one and written down what
they found — which is the step that was missing when the hosted copy drifted.

| File | What it is |
| --- | --- |
| `handbook-appendix-c-worksheets.pdf` | Design's revised Appendix C, nine sheets, as it will be bound into the book, with folios C–1 to C–9 and the note pointing readers at the companion course. The authority for the chapter headings. Not served by the app. |
| `../../public/heartwood-field-worksheets.pdf` | The standalone A + B + C printable, seventeen pages, which the app serves and the book points readers at. Fingerprinted in `worksheets.js`. |

Electricity & Energy has no separate document: its syllabus arrived inside
`university-handoff.md` and the design references, and the built syllabus in
`src/content/electricity/course.js` is now the record of it. **Built: 30/30.**

## Two things worth knowing before you use these

**Lesson 1 of each class was written by the design step, approved by the
learner, and transcribed rather than rewritten.** Do not "improve" copy that is
already in `src/content/*/lessons/lesson-01.js` on the strength of these
documents — it was signed off as it stands.

**The anatomy spec's section 8 is load-bearing, not boilerplate.** It is why the
class home says "Understanding, not diagnosis", why Lesson 1's weight slider is
never persisted, and why the lessons explain mechanisms without diagnosing. The
same section also lists the things commonly taught wrong that the lessons are
expected to correct — not all ATP comes from mitochondria, arteries are defined
by direction rather than oxygen content, and so on. Those corrections are the
most valuable paragraphs in the document.


## One thing in the Navigation handoffs that does not describe this app

Both `navigation-handoff.md` and `navigation-week-7.md` give storage keys in the
form `heartwood.navigation.lesson1` and `heartwood.navigation.lesson31`. That is
the format the design prototypes used, and the first of them says so. This app
has always used `heartwood.v1.<course>.<lesson-NN>` — the version segment and
the hyphen both matter, `src/lib/storage.js` is the only module that builds a
key, and 150 built lessons are stored under that form. Follow the code, not the
document, and do not "fix" the keys to match it.
