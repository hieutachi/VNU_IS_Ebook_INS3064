# Student portal enhancement — continuation log

## Constraints

- Keep the static Node builder and existing `marked` dependency. Edit sources, not `site/`.
- Preserve standalone URLs, reader allowlist, no-JS fallbacks and `ins3064.learning.v1` (`completed`, `last`).
- Do not overwrite the pre-existing uncommitted README, builder, CSS, JS and QA work.
- Publish only verified generated files to `hieutachi/INS3064-Student-Site`, never the authoring repository.
- Session objectives/deliverables follow `schedule.md` and the English chapters. Graded homework follows its own sheet; the weekly Club Hub milestone is not the homework assignment.
- Three hours is scheduled class time. Extra study estimates are explicitly advisory.

## Incremental plan

1. **Reconcile and validate homepage / smart next-step.** Inspect source and diff. Test fresh, valid resume, completed last session, invalid last material, and all-complete states.
2. **Session learning guidance.** Inventory all 15 chapters, decks and homework sheets; add specific before/during/after prompts and observable self-checks. Keep official requirements separate from suggested practice.
3. **Roadmap and hierarchy.** Add four stage milestones, richer cards, clear course-position labels, contextual practice/homework links, responsive and theme-token styles.
4. **Optional interactions.** Add library part/status filters and lightweight self-check persistence only after the core content works. Retain useful no-JS content and blocked-storage behavior.
5. **Final regression and release checkpoint.** Build, renderer/site QA, browser QA, mobile overflow, light/dark contrast, syntax and diff checks. Record what remains and whether deployment actually happened.

## Checkpoint — 2026-10-13, resumption baseline

- Actual working tree: modified README, builder, qa-site, CSS, JS; untracked qa-spa. The homepage and smart-next-step edits are present.
- `npm.cmd run verify`: PASS. 71 HTML pages; 2,580 internal links/anchors; 48 source hashes; 15 decks / 411 generated slides.
- Browser QA: PASS using existing `%APPDATA%/npm/node_modules/openclaw/node_modules/playwright-core/index.mjs` via `PLAYWRIGHT_MODULE`, Chrome headless. No dependency installed.
- Baseline browser checks cover routing, search, completion/undo, persistence/resume, reader integrations, four responsive widths, no-JS and blocked storage. They do **not yet** explicitly cover every smart-next-step branch or CTA contrast ratio.
- Inspected all 15 chapter objective/section inventories, the weekly schedule/CLO table, and all 14 homework submission banners. Decks are generated from these same allowlisted chapters, not a separate canonical content set.
- Existing session summaries already contain objectives, prerequisites, CLOs and weekly deliverables. Missing: session-specific study prompts/self-checks, stage milestone overview and regression coverage for new branches.
- Deployment: NOT performed in this resumption. Previous public CTA fix remains the last confirmed deployment in the handoff.

## How to continue

Read this file and `git diff` first. Run `npm.cmd run verify` before browser QA. Set `PLAYWRIGHT_MODULE` to the installed external module path above, then run `node _tools/qa-spa.mjs`. Browser screenshots are ignored under `_tools/backups/spa-previews/`.

## Checkpoint — content, roadmap and optional interactions

- Added `_tools/session-guidance.mjs`: specific before/during/after prompts and two observable self-checks for all 15 sessions, based on the inspected chapter/schedule topics. Security guidance is defensive and limited to the student's local app.
- Hubs now distinguish course position from completion, label study-time estimates as advisory, link practice back to the chapter, and separate weekly milestones from graded homework.
- Added four-stage roadmap with milestone links/local completion counts; course cards show learning state and study-plan links. Homework view adds submission guidance and due-week/ZIP/video metadata.
- Library combines text, stage and learning-status filters with reset. “In progress” represents the last opened session; there is deliberately no inferred reading-time tracker.
- Personal checks use separate `ins3064.self-checks.v1`, persist across embedded/standalone views and reload, support undo, and never mark completion or submit to LMS.
- Expanded static QA passed: 71 HTML pages, 2,664 internal links/anchors, 48 source hashes, all 15 guidance sets.
- Expanded browser QA initially exposed CSS specificity overriding CTA text to white in dark mode (1:1 contrast). Removed the old dark-specific override; added a primary-button text token and fixed hero CTA ink. Retest measured **8.13:1 in both themes**.
- Browser regression also required a more precise card-title selector because the new Study plan link intentionally shares its destination with the title. Fixed the test selector; expanded SPA suite then passed.
- Screenshot review caught cramped mobile session facts even though overflow tests passed. Added stacking breakpoints for the detail grid/objectives and a minimum-readable-column regression assertion. Final rerun still pending at this checkpoint.
- Fixed a pre-existing generic ZIP naming instruction that disagreed with homework sheet names: students are now told to use the filename in their own sheet.
- Deployment remains NOT performed. Generated files only are safe to publish after final verification.

## Final verified checkpoint — 2026-10-13

- Plan steps 1–4 implemented. Step 5 local validation complete; publication is still outstanding.
- Final `npm.cmd run verify`: PASS (71 HTML pages, 2,664 internal links/anchors, 48 allowlisted source hashes, 15 decks / 411 generated slides, all 15 session guidance sets).
- `node --check` for builder, guidance module, shared JS, qa-site and qa-spa: PASS. `git diff --check`: PASS; Git only reports existing CRLF-to-LF normalization warnings.
- Final expanded Chrome browser QA: PASS. Includes fresh/resume/completed-last/invalid-last/external-last/all-complete branches, combined text/stage/status filtering, status updates after completion, roadmap focus/deep links, personal-check persistence and undo across embedded/standalone pages, no-JS and blocked storage, existing reader integrations and fallback behavior.
- Responsive workspace checks: 900, 680, 390 and 320 pixels. All 15 standalone session hubs also tested at 320 pixels for overflow and readable fact-column widths. Mobile objectives stack in one column.
- Primary homepage CTA contrast measured 8.13:1 in light and dark. This is a focused regression check, not a complete WCAG accessibility audit.
- Reviewed regenerated full-page Session 01 mobile screenshots in light/dark. The cramped fact columns are fixed; guidance, homework and self-check content is visible and readable. Screenshots remain ignored in backups.
- No framework/backend/dependency added. Existing `ins3064.learning.v1`, reader routes, standalone URLs and source-publication boundary retained.
- Current work is uncommitted; it includes pre-existing changes. Do not stage/commit everything blindly.

### Remaining / next session

1. Review the source diff and this note before further edits. This increment is a verified local release candidate; do not claim it is live.
2. Optional broader polish: full contrast/accessibility audit beyond the primary CTA, compact mobile header/pager presentation, and human review of suggested study prompts. No remaining automated QA failures are known.
3. When publishing is requested, inspect `_tools/backups/deploy-student-site` status/remotes first, copy only the verified generated public output, and deploy to `hieutachi/INS3064-Student-Site`. Record the actual deployment commit and verify the public page afterward.
4. Re-run both static and browser QA after any source edit. Keep the log factual; old passes do not validate a newer build.

## Published checkpoint — 2026-10-13

- User requested deployment. Re-ran `npm.cmd run verify`, expanded Chrome SPA QA and `git diff --check`: PASS before publication.
- Confirmed the deployment checkout was clean and in sync with `origin/main`, with remote `hieutachi/INS3064-Student-Site`. GitHub Pages publishes that repository's `main` branch root.
- Copied only generated `site/` output; all 74 destination files matched the generated files by SHA-256 before committing. No unexpected destination files were present.
- Published commit `ad6af90c7b751ec6d60ba4b80df2fc5f3a382168` (`Publish session study guidance, roadmap and learning filters`), changing 19 generated files. Push to `main` succeeded; deployment checkout is clean.
- Pages build for that exact commit reached `built`. Actions run `38441699818` completed successfully: https://github.com/hieutachi/INS3064-Student-Site/actions/runs/38441699818
- Public URL: https://hieutachi.github.io/INS3064-Student-Site/
- Post-deploy verification: all 74 public files returned HTTP 200 and matched the verified build after CRLF/LF normalization, using a release query to avoid stale CDN responses.
- Live Chrome smoke test at the normal public URL: PASS for combined library filters, embedded session reader, roadmap navigation and 320px mobile layout/readable fact columns; no observed JavaScript or site HTTP errors. Screenshot: ignored `_tools/backups/spa-previews/live-deployed-session-mobile.png`.
- Authoring repository was not committed or pushed. Its existing source changes remain local and intact. Earlier notes saying publication is outstanding are superseded by this checkpoint.