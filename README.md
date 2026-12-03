# INS3064 — Multimedia Design and Web Development

English and Vietnamese learning materials for the 15-session PHP, MySQL, security, and jQuery course at VNU International School.

## Assessment

Weights are defined in `schedule.md` and repeated here because these are the two files
people read first:

| Component | Weight |
|---|---|
| Attendance, Participation & Homework | 10% |
| Midterm Exam (practical) | 30% |
| Final Exam (practical) | 20% |
| Capstone Project (Campus Club Hub) | 40% |

`node _tools/check-weights.js` fails if this table and `schedule.md` disagree.

## Student website

Published portal: <https://hieutachi.github.io/INS3064-Student-Site/>

The portal contains only student-safe material selected by an explicit allowlist:

- 15 English ebook chapters from `English/`
- 15 responsive lecture decks generated from the same reviewed chapters
- start here page, course overview, installation guide, and PHP/MySQL cheat sheet

Exam papers, solutions, rubrics, unfinished scaffold folders, authoring scripts, worksheets, and legacy binaries are not copied to the public site.

## Source layout

| Path | Purpose |
|---|---|
| `English/` | Canonical English ebook and guides |
| `Vietnamese/` | Vietnamese edition |
| `Slide/` | Legacy HTML slide sources retained for course history |
| `_tools/build-site.mjs` | Deterministic static-site builder |
| `_tools/render.mjs` | Markdown-to-HTML renderer: headings, callouts, tables, code figures |
| `_tools/highlight.mjs` | Language detection and syntax highlighting for fenced blocks |
| `_tools/deck.mjs` | Slide planner that splits a chapter into height-budgeted slides |
| `_tools/smart-title.mjs` | Heading case normaliser that preserves keywords and acronyms |
| `_tools/qa-render.mjs` | Unit QA for highlighting, heading case, and slide planning |
| `_tools/qa-site.mjs` | Output, link, content-policy, presentation, and responsive QA |
| `_tools/site-assets/` | Shared portal CSS and JavaScript |
| `site/` | Generated output; ignored in this source repository |

Other local folders may contain work in progress. Their presence does not make them publishable; the builder reads only the source paths declared in `_tools/build-site.mjs`.

## Local build

Requires Node.js 20 or newer.

```bash
npm ci
npm run verify
```

Open `site/index.html`, or serve `site/` with any static web server.

### Learning workspace

The homepage is a dependency-free, hash-routed SPA. Chapters, lecture decks,
keeping their existing standalone URLs and interactive controls intact.

- Search the library by title, topic, or session number; press `/` to search.
- Resume the last opened material and mark sessions complete (or undo).
- Progress is stored only on the current browser/device, not an LMS grade.
- Focus mode hides the workspace navigation; `Escape` exits it.
- Light/dark theme is shared with the embedded document.
- With JavaScript disabled, the library and other sections stay accessible.

### Session study guidance

Every session hub now includes course outcomes, prerequisites, its weekly
milestone, specific before/during/after prompts, and two personal self-checks.
Three hours is the scheduled class time; preparation and extra practice
estimates are suggestions, not additional deadlines. The weekly course
milestone is **not** the graded homework task: the linked homework sheet and
its rubric remain authoritative. Session 08 has no graded homework.

The course map summarises four stages and shows local completion counts.
Library search combines stage and learning-status filters; “In progress”
means the last opened session, not time spent reading. With JavaScript off,
inactive filter controls stay hidden and the content remains available.

Self-check ticks use the separate `ins3064.self-checks.v1` browser-storage key.
They do not change `ins3064.learning.v1`, mark completion, submit anything to
LMS, or sync between devices. When storage is blocked, ticks work only while
the document remains open. Study prompts are maintained in
`_tools/session-guidance.mjs`; the implementation plan, verified checkpoints,
and continuation instructions are in `_tools/student-site-progress.md`.

For the full SPA experience, serve the generated directory over HTTP rather
than `file://`, which some browsers restrict:

```bash
python -m http.server 8000 --directory site
```

Then visit <http://localhost:8000/>. The **Open page** reader action always
provides the original document as a fallback.

Optional browser regression checks use an existing Playwright installation
and Chrome, without adding dependencies to the published portal:

```bash
node _tools/qa-spa.mjs
```

If Playwright is installed elsewhere, set `PLAYWRIGHT_MODULE` to its absolute
`index.mjs` path. Standard build, content, link, and responsive-style checks
remain available through `npm run verify` without Playwright.

## Publishing model

This repository remains the authoring source. The generated `site/` directory is deployed to the separate public repository `hieutachi/INS3064-Student-Site`. Do not configure GitHub Pages directly from this source repository because it also stores lecturer and work-in-progress material.

## License

Course materials are provided for non-commercial educational use under CC BY-NC-SA 4.0 unless a file states otherwise.
