/* Build the public INS3064 portal from an explicit student-safe allowlist. */
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { decorateHeading, esc, foldCallouts, makeRenderer, renderStream } from "./render.mjs";
import { buildDeck } from "./deck.mjs";
import { SESSION_GUIDANCE } from "./session-guidance.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(ROOT, "site");
const ASSETS = path.join(HERE, "site-assets");
const COURSE = "INS3064 · Multimedia Design and Web Development";
const SCHOOL = "International School, Vietnam National University, Hanoi";

const PARTS = [
  { id: 1, name: "PHP foundation", range: "Sessions 1–3", blurb: "Syntax, output, variables, control flow, and your first dynamic pages.", milestone: "Build a form that validates input and displays safe output." },
  { id: 2, name: "MySQL and databases", range: "Sessions 4–7", blurb: "Design tables, write SQL, and query data with confidence.", milestone: "Design a related schema and explain a multi-table report." },
  { id: 3, name: "Integration and advanced", range: "Sessions 8–12", blurb: "Connect PHP to MySQL, handle errors, and structure a real application.", milestone: "Build a database-backed CRUD flow with reusable PHP code." },
  { id: 4, name: "Security and jQuery", range: "Sessions 13–15", blurb: "Sessions, authentication, defensive coding, and interactive front ends.", milestone: "Protect user state and add live search without a full reload." },
];

const RAW_SESSIONS = [
  [1, "introduction-to-php", "Introduction to PHP", "part_1_php_foundation/session_01_intro_php.md", "PHP foundations", 1, ["PHP tags", "echo", "XAMPP"]],
  [2, "programming-with-php", "Programming with PHP", "part_1_php_foundation/session_02_programming_php.md", "Variables, types, control flow", 1, ["Variables", "Loops", "Functions"]],
  [3, "dynamic-websites-and-forms", "Dynamic Websites and Forms", "part_1_php_foundation/session_03_dynamic_websites.md", "Forms and validation", 1, ["Forms", "GET/POST", "Validation"]],
  [4, "introduction-to-mysql", "Introduction to MySQL", "part_2_mysql_database/session_04_intro_mysql.md", "Databases and phpMyAdmin", 2, ["MySQL", "phpMyAdmin", "Tables"]],
  [5, "introduction-to-sql", "Introduction to SQL", "part_2_mysql_database/session_05_intro_sql.md", "SQL and CRUD", 2, ["SELECT", "CRUD", "Functions"]],
  [6, "database-design", "Database Design", "part_2_mysql_database/session_06_database_design.md", "Normalisation and relationships", 2, ["Normalisation", "Keys", "Relationships"]],
  [7, "advanced-sql", "Advanced SQL", "part_2_mysql_database/session_07_advanced_sql.md", "Joins, subqueries, aggregation", 2, ["JOIN", "Subquery", "GROUP BY"]],
  [8, "review-and-midterm", "Review and Midterm", "part_3_integration_advanced/session_08_review_midterm.md", "PHP and SQL review", 3, ["Review", "Practice", "Checklists"]],
  [9, "error-handling-and-debugging", "Error Handling and Debugging", "part_3_integration_advanced/session_09_error_handling.md", "Exceptions, logs, debugging", 3, ["try/catch", "Logs", "Debugging"]],
  [10, "php-with-mysql", "PHP with MySQL", "part_3_integration_advanced/session_10_php_mysql.md", "PDO and database integration", 3, ["PDO", "Prepared", "CRUD"]],
  [11, "programming-techniques", "Programming Techniques", "part_3_integration_advanced/session_11_programming_techniques.md", "OOP and MVC", 3, ["OOP", "MVC", "Includes"]],
  [12, "web-application-development", "Web Application Development", "part_3_integration_advanced/session_12_web_app_development.md", "Application structure and CRUD", 3, ["Structure", "Routing", "Mini project"]],
  [13, "cookies-and-sessions", "Cookies and Sessions", "part_4_security_jquery/session_13_cookies_sessions.md", "State and authentication", 4, ["Cookies", "Sessions", "Login"]],
  [14, "security-methods", "Security Methods", "part_4_security_jquery/session_14_security_methods.md", "SQL injection, XSS, CSRF", 4, ["SQL injection", "XSS", "CSRF"]],
  [15, "jquery-and-ajax", "jQuery and AJAX", "part_4_security_jquery/session_15_jquery_intro.md", "DOM, events, AJAX", 4, ["jQuery", "Events", "AJAX"]],
];

/* Student-facing course signals. Keep these separate from the source-file
   allowlist: the Markdown remains the canonical lesson, while this compact
   layer gives cards and hubs a predictable answer to "what will I do this
   week?". Values mirror schedule.md's weekly deliverables and CLOs. */
const SESSION_DETAILS = {
  1: { prerequisites: "Basic HTML and CSS", objectives: ["Explain how PHP runs on a server", "Write and embed basic PHP output", "Run a first page through XAMPP"], deliverable: "info.php plus a page that prints server-side data", outcomes: ["CLO1"] },
  2: { prerequisites: "Session 01", objectives: ["Use variables, operators, and types", "Control program flow with conditions and loops", "Write reusable functions with arrays"], deliverable: "A function that loops over an array", outcomes: ["CLO1"] },
  3: { prerequisites: "Sessions 01–02", objectives: ["Receive and validate form input", "Choose GET or POST deliberately", "Return safe output and reusable page fragments"], deliverable: "A form that validates input and echoes it safely", outcomes: ["CLO1", "CLO2"] },
  4: { prerequisites: "XAMPP installed", objectives: ["Explain tables, rows, columns, and keys", "Use phpMyAdmin to inspect MySQL", "Create a database and tables with suitable types"], deliverable: "A club_hub database with its first three tables", outcomes: ["CLO3"] },
  5: { prerequisites: "Session 04", objectives: ["Read and change rows with CRUD queries", "Filter and sort query results", "Save repeatable SQL practice"], deliverable: "Seed data and eight working queries saved to .sql", outcomes: ["CLO4"] },
  6: { prerequisites: "Sessions 04–05", objectives: ["Translate requirements into an ERD", "Use primary and foreign keys", "Normalise a schema to third normal form"], deliverable: "An ERD and sql/schema.sql that recreates the database", outcomes: ["CLO3"] },
  7: { prerequisites: "Sessions 05–06", objectives: ["Combine tables with JOIN", "Summarise data with GROUP BY and aggregates", "Use subqueries and views where appropriate"], deliverable: "A join-based report query and an aggregate query", outcomes: ["CLO4"] },
  8: { prerequisites: "Sessions 01–07", objectives: ["Retrieve the core PHP and SQL patterns", "Practise under a time limit", "Identify gaps before integration work"], deliverable: "Midterm practical exam (90 minutes)", outcomes: ["CLO1–CLO4"] },
  9: { prerequisites: "Sessions 01–08", objectives: ["Distinguish common PHP error levels", "Handle failures with try/catch", "Record useful debugging evidence"], deliverable: "A try/catch page and a written error log", outcomes: ["CLO6"] },
  10: { prerequisites: "Sessions 04–07", objectives: ["Connect PHP to MySQL with PDO", "Read and write real rows", "Use prepared statements for user input"], deliverable: "events.php listing live rows from MySQL", outcomes: ["CLO2", "CLO5"] },
  11: { prerequisites: "Sessions 09–10", objectives: ["Extract reusable functions", "Share layouts with require/includes", "Separate responsibilities with classes and MVC ideas"], deliverable: "Shared includes/header.php and includes/footer.php", outcomes: ["CLO5"] },
  12: { prerequisites: "Sessions 09–11", objectives: ["Plan a small PHP application", "Implement create, edit, and delete flows", "Use POST-redirect-GET and safe uploads"], deliverable: "Working create, edit, and delete pages for events", outcomes: ["CLO2", "CLO5"] },
  13: { prerequisites: "Session 12", objectives: ["Persist state with cookies and sessions", "Build login and logout flows", "Guard pages by authentication state"], deliverable: "Register, login, logout, and a protected page", outcomes: ["CLO7"] },
  14: { prerequisites: "Sessions 10–13", objectives: ["Recognise injection and XSS risks", "Protect forms with CSRF tokens", "Hash passwords and validate uploads"], deliverable: "A secured form flow with hashed passwords and CSRF protection", outcomes: ["CLO6"] },
  15: { prerequisites: "Sessions 10–14", objectives: ["Select and update DOM elements with jQuery", "Respond to events without full reloads", "Fetch JSON through AJAX and handle the response"], deliverable: "Live search on events.php with no page reload", outcomes: ["CLO8"] },
};
const SESSIONS = RAW_SESSIONS.map(([n, slug, title, file, summary, part, tags]) => ({
  n, slug, title, summary, part, tags, source: `English/${file}`,
  duration: "3 hours",
  ...SESSION_DETAILS[n],
}));
const GUIDES = [
  ["student-handbook", "Student Handbook (A–Z)", "STUDENT_GUIDE.md", "Everything in one place: repo INS3064-StudentID, weekly folders, all exercises and homework, OBS videos, YouTube playlist, submission and midterm grading.", "Handbook"],
  ["start-here", "Start Here", "English/00_start_here.md", "How to use this portal, and what to do before Session 1.", "Start here"],
  ["course-overview", "Course Overview", "English/00_course_overview.md", "Outcomes, structure, and the learning path.", "Overview"],
  ["installation", "Installation Guide", "English/00_installation_guide.md", "Set up XAMPP, PHP, MySQL, and VS Code.", "Setup"],
  ["php-mysql-cheat-sheet", "PHP & MySQL Cheat Sheet", "English/appendix/cheat_sheet.md", "Quick syntax reference for practical work.", "Reference"],
  ["student-guide", "Student Guide", "English/00_student_guide.md", "Your complete learning roadmap: weekly plan, study tips, exam prep, and project milestones.", "Students"],
  ["instructor-guide", "Instructor Guide", "English/00_instructor_guide.md", "Course delivery handbook: grading workflows, weekly checklist, and common student issues.", "Instructors"],
].map(([slug, title, source, summary, kicker]) => ({ slug, title, source, summary, kicker }));

const pad = (n) => String(n).padStart(2, "0");
const partOf = (session) => PARTS.find((part) => part.id === session.part);
const checksum = (text) => createHash("sha256").update(text, "utf8").digest("hex");

function stripOpeningTitle(markdown) {
  let removed = 0;
  return markdown.split(/\r?\n/).filter((line) => {
    if (removed < 2 && /^#\s+/.test(line)) { removed += 1; return false; }
    return true;
  }).join("\n");
}

function localTarget(href) {
  const clean = decodeURIComponent(href).split("#")[0];
  const hash = href.includes("#") ? `#${href.split("#").slice(1).join("#")}` : "";
  const name = path.posix.basename(clean.replace(/\\/g, "/"));
  const match = /^session_(\d{2})_.*\.md$/i.exec(name);
  if (match) {
    const session = SESSIONS.find((item) => pad(item.n) === match[1]);
    return session ? `../ebook/${match[1]}-${session.slug}.html${hash}` : null;
  }
  if (name === "00_start_here.md") return `../guides/start-here.html${hash}`;
  if (name === "00_course_overview.md") return `../guides/course-overview.html${hash}`;
  if (name === "00_installation_guide.md") return `../guides/installation.html${hash}`;
  if (name === "00_student_guide.md") return `../guides/student-guide.html${hash}`;
  if (name === "00_instructor_guide.md") return `../guides/instructor-guide.html${hash}`;
  if (name === "cheat_sheet.md") return `../guides/php-mysql-cheat-sheet.html${hash}`;
  if (/^readme\.md$/i.test(name)) return `../index.html${hash}`;
  return null;
}

/* Homework sheets sit one directory below a session hub, so their relative
   links need the same treatment the chapters get: an explicit public target
   or no link at all — a broken relative path must never ship. */
function homeworkLocalTarget(href) {
  const clean = decodeURIComponent(href).split("#")[0];
  const hash = href.includes("#") ? `#${href.split("#").slice(1).join("#")}` : "";
  const name = path.posix.basename(clean.replace(/\\/g, "/"));
  const parent = path.posix.basename(path.posix.dirname(clean.replace(/\\/g, "/")));
  const homeworkMatch = /^(?:homework\.md|.*homework.*)$/i.test(name) && /^session-(\d{2})$/.test(parent) ? /^session-(\d{2})$/.exec(parent) : null;
  if (homeworkMatch) return `homework-${homeworkMatch[1]}.html${hash}`;
  const target = localTarget(href);
  return target ? `../../${target}` : null;
}

/* The public site never carries submission instructions that are not in force,
   and the portal's own pager replaces the chapters' hand-written back links. */
function preparePublicMarkdown(markdown) {
  return markdown
    .replace(/^##\s+📎\s+SUBMISSION GUIDELINES\s*$[\s\S]*?(?=^#{1,6}\s+)/gim,
      "## 💾 SAVE YOUR PRACTICE WORK\n\nThis portal does not collect or grade files. Save the completed work in your local project and follow instructions announced by your lecturer.\n\n")
    .replace(/\bFile to Submit\b/gi, "File to Save")
    .replace(/^\s*\*\*Previous:\s*\[[^\]]*\]\([^)]*\)\*\*\s*$/gim, "")
    /* Collapse the rules left behind, and any the sources already doubled up. */
    .replace(/(?:^[ \t]*---[ \t]*$\s*){2,}/gm, "---\n\n");
}

function lex(markdown) {
  return marked.lexer(stripOpeningTitle(preparePublicMarkdown(markdown)), { gfm: true });
}

/* Render a chapter, promoting the leading briefing block into a summary card. */
function renderChapter(markdown) {
  const headings = [];
  const renderer = makeRenderer({ headings, localTarget, mode: "doc" });
  const tokens = foldCallouts(lex(markdown));
  return { html: renderStream(tokens, renderer), headings };
}

function tocHtml(headings) {
  if (!headings.length) return "";
  const items = headings.map((h) => `<li class="depth-${h.depth}"><a href="#${h.id}">${esc(h.label)}</a></li>`).join("");
  /* Open by default so the outline works without JavaScript. On phones site.js
     collapses it, because a 49-entry list would otherwise bury the chapter. */
  return `<details class="toc" data-toc open><summary><span class="toc-title">On this page</span><span class="toc-count">${headings.length} sections</span></summary><ol>${items}</ol></details>`;
}

/* The shortest honest route through a chapter, for a student who is short on time
   or losing confidence: one theory section, one worked example, one exercise, and
   the error table to check the result against. Built from the real headings so
   every step is a working link. */
function minimumPath(headings) {
  const find = (pattern) => headings.find((h) => pattern.test(h.label));
  /* Source headings often start with an emoji; the badge is decoration here. */
  const clean = (label) => label.replace(/^(?:\p{Extended_Pictographic}|\uFE0F|\u200D)+\s*/u, "");
  const steps = [
    [find(/before you start/i), "Set up the database first"],
    [find(/^\d+\.\s/), "Read one theory section"],
    [find(/^Example 1\b/i), "Type the first worked example"],
    [find(/^(?:Exercise|Practical exercise) 1\b/i) || find(/^\d+\.\d+ Main Practice/i), "Build the first exercise yourself"],
    [find(/common error/i), "Check your errors against the table"],
    [find(/self-check|knowledge to achieve|key takeaways|theory summary/i), "Test yourself"],
  ].filter(([heading]) => heading);
  if (steps.length < 3) return "";
  const items = steps.map(([heading, copy]) =>
    `<li><a href="#${heading.id}">${esc(copy)}</a><span class="path-target">${esc(clean(heading.label))}</span></li>`).join("");
  return `<aside class="callout is-goal minimum-path" aria-labelledby="minimum-path-h">`
    + `<p class="callout-title" id="minimum-path-h">Minimum path</p>`
    + `<div class="callout-body"><p>Short on time, or stuck? These ${steps.length} steps are enough to keep up. Come back for the rest.</p>`
    + `<ol class="path-list">${items}</ol></div></aside>`;
}

function page({ title, heading, lead, body, depth = 0, section = "", eyebrow = "INS3064 student learning portal", extraHead = "", pageClass = "", meta = "", head = true }) {
  const base = depth ? "../".repeat(depth).replace(/\/$/, "") : ".";
  const pageHead = head
    ? `<header class="page-head"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(heading)}</h1><p class="lead">${esc(lead)}</p>${meta}</header>`
    : `<h1 class="visually-hidden">${esc(heading)}</h1>`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ${esc(COURSE)}</title>
<meta name="description" content="${esc(lead)}">
<meta name="generator" content="INS3064 static-site builder">
<meta name="color-scheme" content="light dark">
${extraHead}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="${base}/assets/site.css">
<script>(function(){try{var t=localStorage.getItem("ins3064.theme");if(!t&&matchMedia("(prefers-color-scheme: dark)").matches)t="dark";document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light");}catch(e){}})();</script>
</head>
<body class="${esc(pageClass)}">
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><span data-reading-progress></span></div>
<header class="topbar"><div class="topbar-inner">
<a class="brand" href="${base}/index.html" aria-label="INS3064 home"><span class="brand-mark" aria-hidden="true">PHP</span><span class="brand-copy"><strong>INS3064</strong><span>Web Development</span></span></a>
<nav class="primary-nav" aria-label="Learning resources"><a data-nav="home" href="${base}/index.html">Dashboard</a><a data-nav="sessions" href="${base}/sessions/index.html">Sessions</a><a data-nav="homework" href="${base}/homework/index.html">Homework</a><a data-nav="ebook" href="${base}/ebook/index.html">Ebook</a><a data-nav="slides" href="${base}/slides/index.html">Slides</a><a data-nav="guides" href="${base}/guides/index.html">Guides</a></nav>

<button class="theme-toggle" type="button" data-theme-toggle><span class="theme-dot" aria-hidden="true"></span><span data-theme-label>Dark</span></button>
</div></header>
${depth ? `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${base}/index.html">Home</a><span>${esc(section)}</span></nav>` : ""}
<main id="main">${pageHead}${body}</main>
<footer class="footer"><div><strong>INS3064</strong><p>${esc(SCHOOL)}</p></div><p>Student learning materials. Assessment files, solutions, rubrics, and lecturer-only resources are not published here.</p></footer>
<script src="${base}/assets/site.js" defer></script>
</body></html>`;
}

function sourceHead(source, raw) {
  return `<meta name="source-file" content="${esc(source)}">\n<meta name="source-sha256" content="${checksum(raw)}">\n`;
}

function chip(text) {
  return `<span class="chip">${esc(text)}</span>`;
}

function chapterPage(session, raw) {
  const rendered = renderChapter(raw);
  const part = partOf(session);
  const meta = `<div class="head-meta">${chip(`Part ${part.id} · ${part.name}`)}${session.tags.map(chip).join("")}</div>`
    + `<div class="head-actions"><a class="button-link primary" href="../slides/${pad(session.n)}-${session.slug}.html">Open the slide deck</a><a class="button-link" href="../sessions/session-${pad(session.n)}.html">Session hub</a></div>`;
  return page({
    title: `Chapter ${session.n}: ${session.title}`,
    heading: session.title,
    lead: session.summary,
    depth: 1,
    section: "Ebook",
    eyebrow: `Chapter ${pad(session.n)} · Ebook`,
    pageClass: "reading-page",
    extraHead: sourceHead(session.source, raw),
    meta,
    body: `<div class="reading-layout">${tocHtml(rendered.headings)}<article class="doc" data-source="${esc(session.source)}">${minimumPath(rendered.headings)}${rendered.html}</article></div>${pager(session, "chapters")}`,
  });
}

function guidePage(guide, raw) {
  const rendered = renderChapter(raw);
  return page({
    title: guide.title,
    heading: guide.title,
    lead: guide.summary,
    depth: 1,
    section: "Guides",
    eyebrow: `${guide.kicker} · Guides`,
    pageClass: "reading-page",
    extraHead: sourceHead(guide.source, raw),
    body: `<div class="reading-layout">${tocHtml(rendered.headings)}<article class="doc" data-source="${esc(guide.source)}">${rendered.html}</article></div>`,
  });
}

/* Graded homework sheets are student-facing and due weekly, so they ship on the
   public portal — but through the same student-safe markdown pipeline as the
   chapters, with their own link resolver for cross-sheet navigation. */
const HOMEWORK_SOURCES = SESSIONS
  .filter((session) => session.n !== 8)
  .map((session) => ({ session, source: `homework/session-${pad(session.n)}/homework.md` }));

function homeworkPage({ session, source, raw }) {
  const headings = [];
  const renderer = makeRenderer({ headings, localTarget: homeworkLocalTarget, mode: "doc" });
  const tokens = foldCallouts(lex(raw));
  const html = renderStream(tokens, renderer);
  const hw = HOMEWORKS[session.n] ?? session.summary;
  return page({
    title: `Homework ${session.n}: ${session.title}`,
    heading: `Homework ${session.n}`,
    lead: hw,
    depth: 2,
    section: "Homework",
    eyebrow: `Homework · Session ${pad(session.n)}`,
    pageClass: "reading-page",
    extraHead: sourceHead(source, raw),
    body: `<div class="reading-layout">${tocHtml(headings)}<article class="doc" data-source="${esc(source)}">${html}</article></div>
<nav class="pager" aria-label="Adjacent homework"><a class="pager-link is-prev" href="../../sessions/session-${pad(session.n)}.html"><span class="pager-label">Session hub</span><span class="pager-title">${esc(session.title)}</span></a><span class="pager-link is-empty"></span></nav>`,
  });
}

function deckPage(session, raw) {
  const slides = buildDeck({ session, tokens: lex(raw), localTarget });
  /* The rail and the select show the most specific label available, plus the
     step number when one section spans several slides. */
  const baseLabel = (slide) => (slide.kind === "part"
    /* Dividers are signposts, not content: say so, or a divider and the first
       slide under it end up with the same name in the list. */
    ? `Section: ${slide.title || "Next part"}`
    : `${slide.sub || slide.title || "Slide"}${slide.steps ? ` (${slide.step}/${slide.steps})` : ""}`);
  /* Two identical entries in the slide list are a navigation dead end, so
     qualify any remaining repeats with the section they belong to. */
  const seenLabels = new Map();
  for (const slide of slides) seenLabels.set(baseLabel(slide), (seenLabels.get(baseLabel(slide)) || 0) + 1);
  const labelOf = (slide) => {
    const label = baseLabel(slide);
    if (seenLabels.get(label) === 1) return label;
    const parent = slide.title && slide.title !== slide.sub ? slide.title : slide.part;
    return parent ? `${label} — ${parent}` : label;
  };
  const rail = slides.map((slide) => `<li><button type="button" data-deck-jump="${slide.index}"><span class="rail-index">${pad(slide.index + 1)}</span><span class="rail-title">${esc(labelOf(slide))}</span></button></li>`).join("");
  const options = slides.map((slide) => `<option value="${slide.index}">${slide.index + 1}. ${esc(labelOf(slide))}</option>`).join("");
  const sections = slides.map((slide) => {
    const kind = `deck-slide is-${slide.kind}${slide.listing ? " has-listing" : ""}`;
    const eyebrow = slide.kind === "content"
      ? `<p class="slide-eyebrow"><span class="slide-part">${esc(slide.part)}</span>${slide.sub ? `<span class="slide-sub">${esc(slide.sub)}</span>` : ""}</p>`
      : "";
    const heading = slide.kind === "content" && slide.title
      ? `<h2 class="slide-title">${decorateHeading(esc(slide.title))}${slide.steps ? `<span class="slide-cont">${slide.step} of ${slide.steps}</span>` : ""}</h2>`
      : "";
    return `<section class="${kind}" id="${slide.id}" tabindex="-1" data-slide data-slide-title="${esc(slide.title || "")}" aria-label="Slide ${slide.index + 1} of ${slides.length}">`
      + `<div class="slide-inner">${eyebrow}${heading}<div class="slide-body">${slide.html}</div></div>`
      + `<p class="slide-foot"><span>INS3064 · Session ${pad(session.n)}</span><span>${slide.index + 1} / ${slides.length}</span></p>`
      + `</section>`;
  }).join("\n");

  const body = `<div class="deck-shell">
<aside class="deck-rail" aria-label="Slide list"><p class="rail-head">Slides</p><ol>${rail}</ol></aside>
<div class="deck-main">
<nav class="deck-toolbar" aria-label="Slide controls">
<button class="deck-arrow" type="button" data-deck-prev aria-label="Previous slide">‹</button>
<label class="deck-select"><span class="visually-hidden">Choose a slide</span><select data-deck-select>${options}</select></label>
<span class="deck-counter" data-deck-counter>1 / ${slides.length}</span>
<button class="deck-arrow" type="button" data-deck-next aria-label="Next slide">›</button>
<button class="deck-mode" type="button" data-deck-mode aria-pressed="false">Overview</button>
</nav>
<div class="deck-progress" aria-hidden="true"><span data-deck-progress></span></div>
<div class="deck" data-deck>${sections}</div>
<p class="keyboard-help">Keyboard: ← → move, <kbd>O</kbd> overview, <kbd>Home</kbd>/<kbd>End</kbd> jump. Long slides scroll on their own.</p>
</div></div>`;

  return page({
    title: `Slides: ${session.title}`,
    heading: `Session ${session.n} slides`,
    lead: session.title,
    depth: 1,
    section: "Slides",
    eyebrow: `${slides.length} slides`,
    pageClass: "deck-page",
    extraHead: sourceHead(session.source, raw),
    head: false,
    body,
  });
}

/* ---------- index and hub pages ---------- */

function sessionCard(session, prefix) {
  const part = partOf(session);
  return `<li class="session-card" data-session-card data-part="${part.id}">
<div class="card-top"><span class="session-number">Session ${pad(session.n)}</span><span class="card-part">Part ${part.id}</span></div>
<span class="session-state" data-session-state="${session.n}">Not started</span>
<a class="card-link" href="${prefix}sessions/session-${pad(session.n)}.html"><h3>${esc(session.title)}</h3></a>
<p>${esc(session.summary)}</p>
<div class="session-card-meta"><span>${esc(session.duration)}</span><span>${esc(session.outcomes.join(" · "))}</span></div>
<p class="session-deliverable"><strong>By the end:</strong> ${esc(session.deliverable)}</p>
<div class="card-tags">${session.tags.map(chip).join("")}</div>
<div class="card-links"><a href="${prefix}sessions/session-${pad(session.n)}.html">Study plan →</a><a href="${prefix}ebook/${pad(session.n)}-${session.slug}.html">Chapter</a><a href="${prefix}slides/${pad(session.n)}-${session.slug}.html">Slides</a></div>
</li>`;
}

function partSections(prefix) {
  return PARTS.map((part) => {
    const cards = SESSIONS.filter((session) => session.part === part.id).map((session) => sessionCard(session, prefix)).join("\n");
    return `<section class="part-block" id="part-${part.id}" data-part-block="${part.id}">
<div class="part-head"><div><p class="eyebrow">Part ${part.id} · ${esc(part.range)}</p><h2>${esc(part.name)}</h2></div><p>${esc(part.blurb)}</p></div>
<ul class="session-grid">${cards}</ul></section>`;
  }).join("\n");
}

function sessionsIndex() {
  const body = `<div class="filter-box">
<label for="session-filter">Filter sessions</label>
<input id="session-filter" type="search" placeholder="Search a topic: forms, JOIN, sessions, AJAX…" data-filter="[data-session-card]" autocomplete="off">
<span class="filter-status" data-filter-status></span>
</div>${courseRoadmap()}${partSections("../")}`;
  return page({
    title: "Sessions", heading: "Your 15-session learning path",
    lead: "Read the chapter, review the deck, then build the practice files on your own machine.",
    depth: 1, section: "Sessions", eyebrow: "Course map", body,
  });
}

function courseRoadmap() {
  return `<section class="course-roadmap" aria-labelledby="roadmap-title"><p class="eyebrow">Four stages. One connected skill set.</p><h2 id="roadmap-title">See what you are building toward.</h2><ol>${PARTS.map((part) => `<li><a href="#part-${part.id}" data-roadmap-part="${part.id}"><span class="eyebrow">Stage ${part.id} · ${esc(part.range)}</span><h3>${esc(part.name)}</h3><p>${esc(part.milestone)}</p><span class="roadmap-progress" data-part-progress="${part.id}">Open stage →</span></a></li>`).join("")}</ol></section>`;
}

function sessionSelfCheck(session) {
  const nn = pad(session.n);
  return `<section class="session-self-check" aria-labelledby="self-check-title"><p class="eyebrow">Pause before moving on</p><h2 id="self-check-title">Can you show it, not just recognise it?</h2><p>Use these as a personal check, not a grade. Ticks are saved only in this browser when storage is available; they do not mark a session complete.</p><div class="self-check-list">${SESSION_GUIDANCE[session.n].checks.map((text, index) => `<label><input type="checkbox" data-study-check="${nn}-${index + 1}"><span>${esc(text)}</span></label>`).join("")}</div><p class="check-storage-status" data-check-storage-status role="status">With JavaScript off, ticks last only while this page stays open.</p><div class="hero-actions"><a class="button-link" href="../ebook/${nn}-${session.slug}.html">Revisit the examples</a>${session.n === 8 ? '<a class="button-link" href="../guides/student-guide.html">Review exam preparation</a>' : `<a class="button-link primary" href="../homework/session-${nn}/homework.html">Ready? Open the graded brief →</a>`}</div></section>`;
}

/* One-line homework summary per session, shown in step 04 of every session hub.
   Keyed by session number. Session 8 (midterm week) has no graded homework. */
const HOMEWORKS = {
  1: "Portfolio page — personal info rendered with PHP variables and a dynamic timestamp.",
  2: "Grade calculator — arrays, functions, loops, and an HTML results table.",
  3: "Registration & survey forms — multi-page flow with validation and sessions.",
  4: "University database — design 6 tables in SQL and seed them with data.",
  5: "University queries — 10 commented SQL queries against your Homework 4 database.",
  6: "Bookstore database — ERD, 3NF design, full schema and sample data.",
  7: "Bookstore queries — 10 advanced SQL queries: JOINs, aggregates, subqueries.",
  9: "Robust calculator — custom exceptions, try/catch, error log, history.",
  10: "Contact manager — full CRUD with PDO, prepared statements, and search.",
  11: "Contact manager MVC — refactor Homework 10 into OOP with a Router.",
  12: "Product management system — categories, products, uploads, pagination.",
  13: "Authentication — register, login, sessions, remember-me, guarded routes.",
  14: "Security audit — CSRF, XSS, SQL injection fixes plus a security checklist.",
  15: "AJAX product app — JSON endpoints, live search with debounce, jQuery UI.",
};

/* ---------- homework brief, extracted from the real sheet ---------- */

/* Render the small amount of inline markdown a brief carries (bold + code
   spans) after escaping, so sheet text can never inject markup. */
function inlineMd(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

/* Pull the detailed description out of a homework sheet: the first paragraph
   of its "## Overview" section plus the Due/Deliverable banner line. This is
   what makes step 04 of a session hub an actual assignment brief instead of
   a one-line teaser. */
function extractBrief(raw) {
  const lines = raw.split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Overview\s*$/.test(line));
  let overview = "";
  if (start !== -1) {
    const blocks = [];
    let current = [];
    for (const line of lines.slice(start + 1)) {
      if (/^#{1,6}\s/.test(line)) break;
      if (line.trim() === "") {
        if (current.length) { blocks.push(current.join(" ")); current = []; }
      } else {
        current.push(line.replace(/^>\s?/, "").trim());
      }
    }
    if (current.length) blocks.push(current.join(" "));
    overview = blocks.find((block) => block.length > 0) ?? "";
  }
  const dueMatch = /^>\s*\*\*Due:\*\*[^\n]*$/m.exec(raw);
  const due = dueMatch ? dueMatch[0].replace(/^>\s*/, "").trim() : "";
  return { overview, due };
}

/* Steps 04–06 of every session hub: the complete homework flow —
   the assignment (detailed brief), how to do it, and how to submit it. */
function homeworkCards(session, brief) {
  const href = `../homework/session-${pad(session.n)}/homework.html`;
  if (!HOMEWORKS[session.n]) {
    return `<li class="flow-card homework-card"><span class="step"><span class="step-number">04</span>Homework</span><h2>Midterm week</h2><p>No graded homework this week — the review sheet is your midterm study guide.</p></li>`;
  }
  const assignment = `<li class="flow-card homework-card"><span class="step"><span class="step-number">04</span>Homework · The assignment</span><h2>${esc(session.title)}</h2>`
    + `<p><strong>${esc(HOMEWORKS[session.n])}</strong></p>`
    + (brief.overview ? `<p>${inlineMd(brief.overview)}</p>` : "")
    + (brief.due ? `<p class="hw-due">${inlineMd(brief.due)}</p>` : "")
    + `<a class="button-link primary" href="${href}">Open homework sheet</a></li>`;
  const howTo = `<li class="flow-card homework-card"><span class="step"><span class="step-number">05</span>Homework · How to do it</span><h2>Work the task</h2>`
    + `<ol class="hw-steps"><li>Read the sheet <em>first</em> — Overview, Requirements, and the grading rubric are the contract you are marked against.</li>`
    + `<li>Build the task in your XAMPP <code>htdocs</code> folder until it runs at <code>http://localhost/…</code> without errors.</li>`
    + `<li>Test against <strong>every</strong> functional and technical requirement, then use the sheet's Tips &amp; Resources when stuck.</li>`
    + `<li>Rehearse the <strong>Video Checklist — What to Show</strong> at the bottom of the sheet; it is exactly what you will record.</li></ol>`
    + `<a class="button-link" href="${href}">Open requirements &amp; tips</a></li>`;
  const howToSubmit = `<li class="flow-card homework-card"><span class="step"><span class="step-number">06</span>Homework · How to submit</span><h2>Submit through GitHub + Sheet</h2>`
    + `<ol class="hw-steps"><li><strong>Push the source.</strong> Commit the required files to the correctly named GitHub repository announced by the instructor.</li>`
    + `<li><strong>Link the demo.</strong> Record a 1–2 minute narrated video, put its viewable URL in the repository README.md, and enter the repository and video links in the class Google Sheet.</li>`
    + `<li><strong>Deadline:</strong> Sunday 23:59; the exact deadline, repository naming, Sheet URL, and access settings come from Telegram. Test both links before submitting.</li></ol>`
    + `<a class="button-link" href="${href}">Open submission steps</a></li>`;
  return assignment + howTo + howToSubmit;
}

function sessionPage(session, brief) {
  const nn = pad(session.n);
  const part = partOf(session);
  const guidance = SESSION_GUIDANCE[session.n];
  const previous = SESSIONS.find((item) => item.n === session.n - 1);
  const next = SESSIONS.find((item) => item.n === session.n + 1);
  const adjacent = (item, label, direction) => (item
    ? `<a class="pager-link is-${direction}" href="session-${pad(item.n)}.html"><span class="pager-label">${label}</span><span class="pager-title">${esc(item.title)}</span></a>`
    : '<span class="pager-link is-empty"></span>');
  const steps = [
    ["01", "Before class · suggested 15–25 min", "Prepare one small step", guidance.before, `../ebook/${nn}-${session.slug}.html`, "Read the chapter", true],
    ["02", "In class · 3 hours scheduled", "Follow, predict, then try", guidance.during, `../slides/${nn}-${session.slug}.html`, "Open the lecture deck", false],
    ["03", "After class · suggested 30–60 min", "Make the pattern yours", guidance.after, `../ebook/${nn}-${session.slug}.html`, "Return to practice examples", false],
  ];
  const cards = steps.map(([number, when, title, copy, href, cta, primary]) =>
    `<li class="flow-card"><span class="step"><span class="step-number">${number}</span>${esc(when)}</span><h2>${esc(title)}</h2><p>${esc(copy)}</p><a class="button-link${primary ? " primary" : ""}" href="${href}">${esc(cta)}</a></li>`).join("");
  const detail = `<section class="session-details" aria-labelledby="session-details-title"><div class="session-detail-lead"><p class="eyebrow">Session at a glance</p><h2 id="session-details-title">Know what success looks like.</h2><p>Use this outcome as your checkpoint before moving to the next session.</p></div><dl class="session-detail-list"><div><dt>Time</dt><dd>${esc(session.duration)}</dd></div><div><dt>Before you start</dt><dd>${esc(session.prerequisites)}</dd></div><div><dt>Course outcomes</dt><dd>${esc(session.outcomes.join(" · "))}</dd></div><div><dt>Deliverable</dt><dd>${esc(session.deliverable)}</dd></div></dl><div class="session-objectives"><h3>By the end, you can…</h3><ul>${session.objectives.map((objective) => `<li>${esc(objective)}</li>`).join("")}</ul></div></section>`;
  const body = `<div class="session-context"><div><p class="eyebrow">You are here</p><strong>Course map / Session ${nn}</strong><span>${esc(part.name)} · ${esc(part.range)}</span></div><div class="session-progress"><span>Course position · not completion</span><strong>${session.n} / ${SESSIONS.length}</strong><div class="course-progress" aria-hidden="true"><span style="width:${Math.round((session.n / SESSIONS.length) * 100)}%"></span></div></div></div>
<div class="head-meta">${chip(`Part ${part.id} · ${part.name}`)}${session.tags.map(chip).join("")}</div>
${detail}
<p class="study-estimate">The 3-hour class and weekly milestone follow the course plan. Preparation/practice estimates are suggestions; graded homework may take longer and follows its own requirements, not this milestone. <a href="../guides/installation.html">Need help with local setup?</a></p>
<ol class="session-flow">${cards}${homeworkCards(session, brief)}</ol>
${sessionSelfCheck(session)}
<aside class="notice"><p> Complete the tasks in your local project. ${session.n === 8 ? "Session 08 has no graded homework. Follow the lecturer's exam instructions." : "Homework requirements are in the linked sheet; push the required files to GitHub, put the viewable video URL in README.md, and enter both links in the class Google Sheet."} Grades, exam papers, and answer keys are not hosted here.</p></aside>
<nav class="pager" aria-label="Adjacent sessions">${adjacent(previous, "Previous", "prev")}${adjacent(next, "Next", "next")}</nav>`;
  return page({
    title: `Session ${session.n}: ${session.title}`, heading: session.title, lead: session.summary,
    depth: 1, section: "Sessions", eyebrow: `Session ${nn} of 15`, body,
  });
}

function listPage({ kind, heading, lead, items, href, meta }) {
  const cards = items.map((item) => `<li class="resource-card">
<div class="card-top"><span class="badge">${esc(meta(item))}</span></div>
<a class="card-link" href="${href(item)}"><h2>${esc(item.title)}</h2></a>
<p>${esc(item.summary)}</p>
${item.tags ? `<div class="card-tags">${item.tags.map(chip).join("")}</div>` : ""}
</li>`).join("\n");
  return page({
    title: heading, heading, lead, depth: 1, section: kind,
    eyebrow: `${items.length} resources`, body: `<ul class="resource-grid">${cards}</ul>`,
  });
}

function homeworkIndex() {
  const cards = HOMEWORK_SOURCES.map((item) => `<li class="resource-card">
<div class="card-top"><span class="badge">Homework ${pad(item.session.n)}</span><div class="card-tags">${chip(`Due Sunday · week ${item.session.n + 1}`)}</div></div>
<a class="card-link" href="session-${pad(item.session.n)}/homework.html"><h2>${esc(item.session.title)}</h2></a>
<p>${esc(HOMEWORKS[item.session.n] ?? item.session.summary)}</p>
</li>`).join("\n");
  const intro = `<article class="doc">
<p>Homework is the graded half of the course: each week you build a small task from the session you just covered, then <strong>prove it is done and it is yours</strong>. Homework is due Sunday 23:59; the exact deadline and submission settings come from the class Telegram announcement. (Week 8 is the midterm — no graded homework.)</p>
<p>Submit through the GitHub + Google Sheet workflow:</p>
<ol>
<li><strong>Push the source files.</strong> Commit the required project files to the correctly named GitHub repository announced by the instructor.</li>
<li><strong>Link the demo.</strong> Record a 1–2 minute narrated video, upload it to your own YouTube channel or Google Drive, and put the viewable video URL in the repository <code>README.md</code>.</li>
<li><strong>Enter both links.</strong> Add the GitHub repository link and video link to the correct row of the class Google Sheet shared in Telegram.</li>
</ol>
<p>Do not submit a ZIP or video link through LMS. Do not guess the GitHub name, Sheet URL, deadline, or access settings. Every sheet ends with a <strong>Video Checklist — What to Show</strong> so the grader can see the homework works and the code is yours.</p>
</article>`;
  return page({
    title: "Homework", heading: "Weekly homework",
    lead: "Fourteen graded sheets — build the task, push the source to GitHub, and submit repository + video links through the class Google Sheet.",
    depth: 1, section: "Homework",
    eyebrow: `${HOMEWORK_SOURCES.length} graded sheets`, body: `${intro}<ul class="resource-grid">${cards}</ul>`,
  });
}

function pager(session, folder) {
  const previous = SESSIONS.find((item) => item.n === session.n - 1);
  const next = SESSIONS.find((item) => item.n === session.n + 1);
  const link = (item, label, direction) => (item
    ? `<a class="pager-link is-${direction}" href="${pad(item.n)}-${item.slug}.html"><span class="pager-label">${label}</span><span class="pager-title">${esc(item.title)}</span></a>`
    : '<span class="pager-link is-empty"></span>');
  return `<nav class="pager" aria-label="Adjacent ${folder}">${link(previous, "Previous", "prev")}${link(next, "Next", "next")}</nav>`;
}

function learningProgress(current = 0) {
  const percent = Math.round((current / SESSIONS.length) * 100);
  return `<section class="learning-progress" aria-label="Course progress">
<div class="progress-heading"><div><p class="eyebrow">Your learning progress</p><h2 data-completion-label>${current} of ${SESSIONS.length} sessions completed</h2></div><strong data-completion-percent>${percent}%</strong></div>
<div class="course-progress" data-completion-bar role="progressbar" aria-valuemin="0" aria-valuemax="15" aria-valuenow="${current}" aria-label="Completed sessions"><span style="width:${percent}%"></span></div>
<div class="progress-meta"><span>Mark a session complete when you feel ready. Saved on this device.</span><a href="#course">Explore the course map →</a></div>
</section>`;
}

function nextStepPanel() {
  return `<section class="next-step-panel" aria-labelledby="next-step-title"><div class="next-step-copy"><span class="status-dot">Your next small win</span><p class="eyebrow">Learn a little. Build something.</p><h2 id="next-step-title" data-next-step-title>Start with the server, not the stress.</h2><p data-next-step-copy>Read one example, run it locally, then change one thing. The course gets easier when every session leaves you with something working.</p><div class="hero-actions"><a class="button-link primary" data-resume-link href="sessions/session-01.html">Start Session 01 →</a><a class="button-link" href="guides/start-here.html">New here? Start here</a></div><p class="resume-caption" data-resume-caption>Your place is saved automatically on this device.</p></div><div class="next-step-map" aria-label="The four-step learning rhythm"><div><span>01 / PREPARE</span><strong>Read & explore</strong><small>Understand the idea</small></div><div><span>02 / LEARN</span><strong>Follow & ask</strong><small>One concept at a time</small></div><div><span>03 / PRACTISE</span><strong>Code & experiment</strong><small>Make it work locally</small></div><div><span>04 / REFLECT</span><strong>Check & submit</strong><small>See how far you’ve come</small></div></div></section>`;
}

function homePage() {
  const resources = [
    ["Sessions", "Follow the 15-week course map from PHP foundations to secure AJAX.", "#course", "Course map", "app-resource app-resource--primary"],
    ["Homework", "Open the weekly brief, build locally, push your work to GitHub, and add the repository and video links to the class Google Sheet.", "#homework", "Practice", "app-resource app-resource--action"],
    ["Ebook", "Read the complete chapters with examples, exercises, and a minimum path.", "#library", "Read", "app-resource"],
    ["Slides", "Review focused lecture decks one idea at a time.", "slides/index.html", "Review", "app-resource"],
    ["Guides", "Set up XAMPP and keep the essential references nearby.", "#guides", "Setup", "app-resource"],
  ].map(([title, summary, href, badge, modifier]) => `<a class="${modifier}" href="${href}"><span class="app-resource-badge">${esc(badge)}</span><strong>${esc(title)}</strong><span>${esc(summary)}</span><b>Open <span aria-hidden="true">→</span></b></a>`).join("");

  const stats = `<div class="app-stat"><strong>15</strong><span>sessions</span></div><div class="app-stat"><strong>14</strong><span>homework sheets</span></div><div class="app-stat"><strong>4</strong><span>learning parts</span></div>`;
  const library = SESSIONS.map((session) => `<a class="app-list-item" data-session-item="${session.n}" data-part="${session.part}" data-session-title="${esc(session.title)}" data-search-text="${esc(session.tags.join(" "))}" href="ebook/${pad(session.n)}-${session.slug}.html"><span class="app-list-number">${pad(session.n)}</span><span><strong>${esc(session.title)}</strong><small>${esc(session.summary)}</small></span><span class="session-state" data-session-state="${session.n}">Not started</span></a>`).join("");
  const guideLinks = GUIDES.filter((guide) => guide.slug !== "instructor-guide").map((guide) => `<a class="app-list-item" href="guides/${guide.slug}.html"><span class="app-list-icon">${esc(guide.kicker.slice(0, 1))}</span><span><strong>${esc(guide.title)}</strong><small>${esc(guide.summary)}</small></span><b aria-hidden="true">→</b></a>`).join("");
  const homeworkList = SESSIONS.filter((session) => session.n !== 8).map((session) => `<a class="app-list-item homework-list-item" href="homework/session-${pad(session.n)}/homework.html"><span class="app-list-number">${pad(session.n)}</span><span><strong>${esc(session.title)}</strong><small>${esc(HOMEWORKS[session.n] || session.summary)}</small><span class="homework-meta">Due Sunday 23:59 · week ${session.n + 1} · GitHub repository + video links</span></span><b aria-hidden="true">→</b></a>`).join("");

  const appViews = `
<section class="app-view is-active" data-spa-view="dashboard" id="dashboard" aria-labelledby="dashboard-title">
  <div class="app-view-head"><div><p class="eyebrow">Your learning space</p><h2 id="dashboard-title" tabindex="-1">Small steps. Real progress.</h2></div><p>PHP, MySQL, and a little curiosity. Everything you need to prepare, practise, and build with confidence.</p></div>
  ${nextStepPanel()}
  ${learningProgress()}
  <div class="app-panel"><div class="app-panel-head"><div><p class="eyebrow">A simple study routine</p><h3>Understand it. Try it. Build it.</h3></div><span class="badge">At your own pace</span></div><div class="app-grid app-grid--3"><div class="app-stage"><span>01</span><strong>Before class</strong><p>Read the chapter and install XAMPP so the examples run locally.</p></div><div class="app-stage"><span>02</span><strong>In class</strong><p>Follow the deck and ask questions while the code is projected.</p></div><div class="app-stage"><span>03</span><strong>After class</strong><p>Rebuild the exercises in <code>htdocs</code> and keep a working copy.</p></div></div></div>
   <div class="app-grid app-grid--2"><div class="app-panel"><div class="app-panel-head"><div><p class="eyebrow">Resources</p><h3>Quick access</h3></div></div><div class="app-resource-grid">${resources}</div></div><div class="app-panel"><div class="app-panel-head"><div><p class="eyebrow">The journey ahead</p><h3>From your first echo to a web app</h3></div></div><div class="app-stat-grid">${stats}</div><p class="app-note">Stuck? Each chapter includes worked examples, exercises, and a minimum path to help you get moving again.</p><a class="study-tip" href="guides/php-mysql-cheat-sheet.html"><span aria-hidden="true">&lt;/&gt;</span><span><strong>Keep the cheat sheet nearby</strong><small>A quick reminder, not another thing to memorise.</small></span><b aria-hidden="true">→</b></a></div></div>
</section>
<section class="app-view" data-spa-view="course" id="course" hidden aria-labelledby="course-title">
  <div class="app-view-head"><div><p class="eyebrow">Course map</p><h2 id="course-title">Follow the four-part learning path.</h2></div><p>Each part builds on the previous one. Open a session hub when you want the chapter, slides, practice, and homework for that week.</p></div>
  ${courseRoadmap()}${partSections("")}
</section>
<section class="app-view" data-spa-view="library" id="library" hidden aria-labelledby="library-title">
  <div class="app-view-head"><div><p class="eyebrow">Library</p><h2 id="library-title">A chapter for every next step.</h2></div><p>Clear explanations, real examples, and exercises to make each concept click. Start at the beginning or find what you need.</p></div>
  <div data-filter-scope><label class="library-search" for="chapter-search"><span>Find a chapter</span><input id="chapter-search" type="search" placeholder="Try PHP, forms, JOIN, or security…" data-filter=".app-list-item" autocomplete="off"><kbd aria-hidden="true">/</kbd></label><div class="library-filters" data-library-filters hidden><label>Learning stage<select data-filter-part><option value="">All four stages</option>${PARTS.map((part) => `<option value="${part.id}">${part.id}. ${esc(part.name)}</option>`).join("")}</select></label><label>Learning status<select data-filter-learning><option value="">All sessions</option><option value="not-started">Not started</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></label><button type="button" class="button-link" data-filter-reset>Clear filters</button></div><p class="search-status" data-filter-status role="status"></p><div class="app-list">${library}</div><div class="search-empty" data-filter-empty hidden><strong>No chapters found.</strong><p>Try a shorter keyword, or clear the stage and status filters.</p></div></div>
</section>
<section class="app-view" data-spa-view="homework" id="homework" hidden aria-labelledby="homework-title">
  <div class="app-view-head"><div><p class="eyebrow">Homework</p><h2 id="homework-title">Build, record, submit.</h2></div><p>Fourteen sheets are linked here. Session 08 is midterm week, so it intentionally has no graded homework.</p></div>
  <div class="app-panel homework-guidance"><h3>Your submission in three steps</h3><ol><li><strong>Read &amp; build.</strong> The sheet's requirements and rubric are the contract. Weekly course milestones are separate practice checkpoints.</li><li><strong>Test &amp; explain.</strong> Check every requirement, then follow the sheet's Video Checklist in a 1–2 minute screen-and-voice demo.</li><li><strong>Submit both links.</strong> Push the source files to the correctly named GitHub repository, put the viewable video URL in its README.md, and enter the repository and video links in the class Google Sheet. The exact naming, Sheet URL, deadline, and access settings come from Telegram.</li></ol><a href="homework/index.html">Open the full submission guide →</a></div>
  <div class="app-list">${homeworkList}</div>
</section>
<section class="app-view" data-spa-view="guides" id="guides" hidden aria-labelledby="guides-title">
  <div class="app-view-head"><div><p class="eyebrow">Guides</p><h2 id="guides-title">Get set up before the first lesson.</h2></div><p>Start with the portal guide, then install XAMPP and keep the cheat sheet within reach.</p></div>
  <div class="app-list">${guideLinks}</div>
</section>
<section class="app-view" data-spa-view="resources" id="resources" hidden aria-labelledby="resources-title">
  <div class="app-view-head"><div><p class="eyebrow">Resources</p><h2 id="resources-title">Everything in one place.</h2></div><p>Jump into a lesson, review the slides, or grab a reference. Your learning workspace stays right here.</p></div>
  <div class="app-panel"><div class="app-resource-grid app-resource-grid--wide">${resources}</div></div>
</section>
<section class="app-view reader-view" data-spa-view="reader" id="reader" hidden aria-labelledby="reader-title">
  <div class="reader-toolbar"><div class="reader-heading"><a href="#library" class="reader-back">← Library</a><h2 id="reader-title" tabindex="-1">Learning material</h2></div><div class="reader-actions"><button type="button" class="button-link" data-complete-session hidden aria-pressed="false">Mark complete</button><button type="button" class="button-link" data-focus-toggle aria-pressed="false">Focus mode</button><a class="button-link" data-reader-original href="ebook/index.html" target="_blank" rel="noopener">Open page ↗</a></div></div>
  <p class="reader-status" data-reader-status role="status">Loading your learning material…</p>
  <iframe class="reader-frame" data-reader-frame title="Learning material" hidden></iframe>
  <noscript><p>Open the chapters from the library to read without JavaScript.</p></noscript>
</section>`;

  const materialPages = [
    ...["ebook", "slides", "sessions", "guides", "homework"].map((folder) => `${folder}/index.html`),
    ...SESSIONS.flatMap((session) => [`ebook/${pad(session.n)}-${session.slug}.html`, `slides/${pad(session.n)}-${session.slug}.html`, `sessions/session-${pad(session.n)}.html`]),
    ...GUIDES.map((guide) => `guides/${guide.slug}.html`),
    ...HOMEWORK_SOURCES.map((item) => `homework/session-${pad(item.session.n)}/homework.html`),
  ];
  const body = `<div class="app-shell" data-material-pages="${esc(materialPages.join(" "))}">
    <aside class="app-sidebar">
      <div class="app-side-head"><span class="status-dot">INS3064</span><p>A little progress, every day.</p></div>
      <nav class="app-nav" aria-label="Learning sections"><a class="app-nav-link is-active" href="#dashboard" data-spa-nav="dashboard"><span class="nav-icon" aria-hidden="true">⌂</span>Overview</a><a class="app-nav-link" href="#course" data-spa-nav="course"><span class="nav-icon" aria-hidden="true">◇</span>Course map<span class="nav-count">15</span></a><a class="app-nav-link" href="#library" data-spa-nav="library"><span class="nav-icon" aria-hidden="true">▤</span>Library</a><a class="app-nav-link" href="#homework" data-spa-nav="homework"><span class="nav-icon" aria-hidden="true">✓</span>Homework<span class="nav-count">14</span></a><a class="app-nav-link" href="#guides" data-spa-nav="guides"><span class="nav-icon" aria-hidden="true">⌘</span>Guides</a><a class="app-nav-link" href="#resources" data-spa-nav="resources"><span class="nav-icon" aria-hidden="true">⊞</span>Resources</a></nav>
      <div class="app-side-card"><p class="eyebrow">A friendly reminder</p><p>You don’t have to get it right the first time. Read, try, debug, repeat.</p><a href="guides/installation.html">Set up your workspace →</a></div>
    </aside>
    <div class="app-content">${appViews}</div>
  </div>`;

  return page({
    title: "Student Learning Portal", heading: "Learn the patterns. Build the app.",
    lead: "A practical INS3064 path from your first PHP page to a secure, database-backed web application — read, practise, and keep moving.",
    eyebrow: "INS3064 · Student learning portal", pageClass: "home-page", body,
    extraHead: '<noscript><style>.app-view[hidden]:not(.reader-view){display:block!important;margin-top:3rem}.reader-view{display:none}</style></noscript>',
  });
}

async function write(rel, content) {
  const target = path.join(OUT, rel);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

async function build() {
  for (const item of [...SESSIONS, ...GUIDES]) {
    if (!existsSync(path.join(ROOT, item.source))) throw new Error(`Missing allowlisted source: ${item.source}`);
  }
  for (const item of HOMEWORK_SOURCES) {
    if (!existsSync(path.join(ROOT, item.source))) throw new Error(`Missing allowlisted source: ${item.source}`);
  }
  await rm(OUT, { recursive: true, force: true });
  for (const dir of ["assets", "ebook", "slides", "sessions", "guides", "homework"]) await mkdir(path.join(OUT, dir), { recursive: true });
  await cp(path.join(ASSETS, "site.css"), path.join(OUT, "assets", "site.css"));
  await cp(path.join(ASSETS, "site.js"), path.join(OUT, "assets", "site.js"));
  await write(".nojekyll", "");

  /* Read every homework sheet once: it feeds both the public sheet page and
     the detailed assignment brief in steps 04–06 of the session hub. */
  const homeworkRaw = new Map();
  for (const item of HOMEWORK_SOURCES) {
    homeworkRaw.set(item.session.n, await readFile(path.join(ROOT, item.source), "utf8"));
  }

  let slideTotal = 0;
  for (const session of SESSIONS) {
    const raw = await readFile(path.join(ROOT, session.source), "utf8");
    await write(`ebook/${pad(session.n)}-${session.slug}.html`, chapterPage(session, raw));
    const deck = deckPage(session, raw);
    slideTotal += (deck.match(/data-slide(?:\s|>)/g) || []).length;
    await write(`slides/${pad(session.n)}-${session.slug}.html`, deck);
    const hwRaw = homeworkRaw.get(session.n);
    await write(`sessions/session-${pad(session.n)}.html`, sessionPage(session, hwRaw ? extractBrief(hwRaw) : { overview: "", due: "" }));
  }
  for (const item of HOMEWORK_SOURCES) {
    const raw = homeworkRaw.get(item.session.n);
    await write(`homework/session-${pad(item.session.n)}/homework.html`, homeworkPage({ ...item, raw }));
  }
  for (const guide of GUIDES) {
    const raw = await readFile(path.join(ROOT, guide.source), "utf8");
    await write(`guides/${guide.slug}.html`, guidePage(guide, raw));
  }
  await write("index.html", homePage());
  await write("sessions/index.html", sessionsIndex());
  await write("homework/index.html", homeworkIndex());
  await write("ebook/index.html", listPage({
    kind: "Ebook", heading: "The INS3064 ebook",
    lead: "Fifteen chapters in teaching order, from PHP syntax to secure AJAX applications.",
    items: SESSIONS, href: (s) => `${pad(s.n)}-${s.slug}.html`, meta: (s) => `Chapter ${pad(s.n)}`,
  }));
  await write("slides/index.html", listPage({
    kind: "Slides", heading: "Lecture slides",
    lead: "Focused review decks generated from the complete English chapters.",
    items: SESSIONS, href: (s) => `${pad(s.n)}-${s.slug}.html`, meta: (s) => `Session ${pad(s.n)}`,
  }));
  await write("guides/index.html", listPage({
    kind: "Guides", heading: "Setup and quick reference",
    lead: "Prepare your environment and keep the essential syntax nearby.",
    items: GUIDES, href: (g) => `${g.slug}.html`, meta: (g) => g.kicker,
  }));
  console.log(`Built site/: 15 chapters, 15 decks (${slideTotal} slides), 15 session hubs, ${GUIDES.length} guides, ${HOMEWORK_SOURCES.length} homework sheets + homework index.`);
}

build().catch((error) => { console.error(error.stack || error); process.exitCode = 1; });
