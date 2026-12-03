/* Optional live-browser QA. Use an installed Playwright, without shipping it. */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const PREVIEWS = path.join(ROOT, "_tools", "backups", "spa-previews");
await mkdir(PREVIEWS, { recursive: true });
const moduleName = process.env.PLAYWRIGHT_MODULE;
const { chromium } = await import(moduleName ? pathToFileURL(moduleName).href : "playwright");
const server = createServer(async (request, response) => {
  try {
    const relative = decodeURIComponent(new URL(request.url, "http://localhost").pathname).replace(/^\//, "") || "index.html";
    const target = path.resolve(SITE, relative);
    if (!target.startsWith(SITE + path.sep)) throw new Error("Outside site");
    const type = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" }[path.extname(target)] || "application/octet-stream";
    response.setHeader("Content-Type", type + "; charset=utf-8");
    response.end(await readFile(target));
  } catch { response.writeHead(404); response.end("Not found"); }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}/index.html`;
let browser;
try {
  browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400 && response.url().startsWith(base.split("/index")[0])) errors.push(`${response.status()} ${response.url()}`); });
  let navigations = 0;
  page.on("request", (request) => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) navigations += 1; });
  const visible = (selector) => page.locator(selector).waitFor({ state: "visible" });
  const reader = () => page.frameLocator("[data-reader-frame]");
  const ready = async () => {
    await page.waitForFunction(() => {
      const frame = document.querySelector("[data-reader-frame]");
      const requested = decodeURIComponent(location.hash.slice("#reader=".length));
      return location.hash.startsWith("#reader=") && !frame.hidden &&
        frame.contentDocument?.location.pathname === new URL(requested, location.href).pathname &&
        document.querySelector("[data-reader-status]").hidden;
    });
    await visible("[data-reader-frame]");
    await reader().locator("body.embedded-page").waitFor();
  };
  const checkWidth = async () => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "workspace horizontal overflow");
    if (await page.locator("[data-reader-frame]").isVisible()) {
      assert(await reader().locator("html").evaluate((element) => element.scrollWidth <= window.innerWidth + 1), "reader horizontal overflow");
    }
  };

  await page.goto(base);
  assert.match(await page.locator("[data-completion-label]").textContent(), /^0 of 15/);
  assert.equal(await page.locator("[data-resume-link]").getAttribute("href"), "sessions/session-01.html");
  for (const theme of ["light", "dark"]) {
    if (await page.locator("html").getAttribute("data-theme") !== theme) await page.locator("[data-theme-toggle]").click();
    const ratio = await page.locator("[data-resume-link]").evaluate((link) => {
      const style = getComputedStyle(link);
      const luminance = (color) => {
        const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => v / 255);
        const linear = rgb.map((v) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
        return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
      };
      const a = luminance(style.color), b = luminance(style.backgroundColor);
      return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    });
    assert(ratio >= 4.5, `${theme} primary CTA contrast ${ratio.toFixed(2)} must reach 4.5:1`);
    console.log(`CTA contrast (${theme}): ${ratio.toFixed(2)}:1`);
  }
  await page.locator("[data-theme-toggle]").click();
  for (const state of [
    { completed: [], last: "ebook/02-programming-with-php.html", href: "ebook/02-programming-with-php.html" },
    { completed: [2], last: "ebook/02-programming-with-php.html", href: "sessions/session-01.html" },
    { completed: [1, 2], last: "sessions/session-02.html", href: "sessions/session-03.html" },
    { completed: [], last: "guides/start-here.html", href: "sessions/session-01.html" },
    { completed: [], last: "ebook/99-not-published.html", href: "sessions/session-01.html" },
    { completed: [1], last: "https://example.com/ebook/02-programming-with-php.html", href: "sessions/session-02.html" },
    { completed: Array.from({ length: 15 }, (_, i) => i + 1), last: "sessions/session-15.html", href: "#course" },
  ]) {
    const scenario = await browser.newPage();
    scenario.on("pageerror", (error) => errors.push(error.message));
    await scenario.addInitScript((saved) => localStorage.setItem("ins3064.learning.v1", JSON.stringify(saved)), { completed: state.completed, last: state.last });
    await scenario.goto(base);
    assert.equal(await scenario.locator("[data-resume-link]").getAttribute("href"), state.href);
    if (state.completed.length === 15) assert.match(await scenario.locator("[data-next-step-title]").textContent(), /Course complete/);
    await scenario.close();
  }
  await page.screenshot({ path: path.join(PREVIEWS, "qa-desktop.png"), fullPage: true });
  for (const section of ["course", "homework", "guides", "resources", "dashboard"]) {
    await page.locator(`[data-spa-nav="${section}"]`).click();
    await visible(`[data-spa-view="${section}"]`);
    assert.equal(await page.locator("[data-spa-view]:visible").count(), 1);
  }
  await page.keyboard.press("/");
  await page.locator("#chapter-search").waitFor({ state: "visible" });
  assert(await page.locator("#chapter-search").evaluate((input) => input === document.activeElement));
  await page.locator("#chapter-search").fill("JOIN");
  assert.equal(await page.locator("[data-session-item]:visible").count(), 1);
  await page.locator("#chapter-search").fill("nonexistent-topic");
  await visible("[data-filter-empty]");
  await page.locator("#chapter-search").fill("");
  assert.equal(await page.locator("[data-session-item]:visible").count(), 15);
  await page.locator("[data-filter-part]").selectOption("2");
  assert.equal(await page.locator("[data-session-item]:visible").count(), 4);
  await page.locator("#chapter-search").fill("JOIN");
  assert.equal(await page.locator("[data-session-item]:visible").count(), 1);
  await page.locator("[data-filter-learning]").selectOption("completed");
  await visible("[data-filter-empty]");
  await page.locator("[data-filter-reset]").click();
  assert.equal(await page.locator("[data-session-item]:visible").count(), 15);
  await page.locator('[data-session-item="1"]').click();
  await ready();
  assert.match(await page.locator("#reader-title").textContent(), /PHP/i);
  await page.locator("[data-complete-session]").click();
  assert.equal(await page.locator("[data-complete-session]").getAttribute("aria-pressed"), "true");
  await page.locator("[data-complete-session]").click();
  assert.equal(await page.locator("[data-complete-session]").getAttribute("aria-pressed"), "false");
  await page.locator("[data-complete-session]").click();
  await page.locator("[data-theme-toggle]").click();
  assert.equal(await reader().locator("html").getAttribute("data-theme"), "dark");
  await page.locator("[data-focus-toggle]").click();
  assert(await page.locator("body").evaluate((body) => body.classList.contains("is-focused")));
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("[data-focus-toggle]").getAttribute("aria-pressed"), "false");
  await page.locator("[data-focus-toggle]").click();
  await reader().locator("h1").click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("[data-focus-toggle]").getAttribute("aria-pressed"), "false", "Escape inside the iframe exits focus mode");
  await page.locator("[data-theme-toggle]").click();
  await page.screenshot({ path: path.join(PREVIEWS, "qa-reader.png") });
  await checkWidth();
  await reader().locator("[data-toc] summary").click();
  const tocLink = reader().locator(".toc a[href^='#']").first();
  const anchor = await tocLink.getAttribute("href");
  await tocLink.click();
  await page.waitForFunction((hash) => document.querySelector("[data-reader-frame]").contentWindow.location.hash === hash, anchor);
  assert.match(page.url(), /reader=/, "local anchors keep the workspace route");
  // Stub only the clipboard service so this also runs on locked-down desktops.
  await reader().locator("body").evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
      writeText(text) { window.qaCopiedText = text; return Promise.resolve(); }
    } });
  });
  const copy = reader().locator("[data-code-copy]").first();
  await copy.click();
  await page.waitForFunction(() => Boolean(document.querySelector("[data-reader-frame]").contentWindow.qaCopiedText));
  assert.equal(await copy.textContent(), "Copied");
  await reader().locator(".pager-link.is-next").click();
  await page.waitForURL(/reader=.*02-programming/);
  await ready();
  assert.match(await page.locator("#reader-title").textContent(), /Programming/i);
  await page.reload();
  await ready();
  await page.locator('[data-spa-nav="dashboard"]').click();
  assert.match(await page.locator("[data-completion-label]").textContent(), /^1 of 15/);
  assert.match(await page.locator("[data-resume-link]").getAttribute("href"), /02-programming/);
  await page.locator("[data-resume-link]").click();
  await ready();
  assert.match(await page.title(), /Programming/i, "cached reader restores the document title");
  await page.goBack();
  await visible('[data-spa-view="dashboard"]');
  await page.goForward();
  await ready();
  assert.match(await page.title(), /Programming/i);
  await page.locator('[data-spa-nav="course"]').click();
  await page.locator('[data-spa-view="course"] .card-link[href="sessions/session-01.html"]').click();
  await ready();
  await reader().locator('a[href="../slides/01-introduction-to-php.html"]').first().click();
  await page.waitForURL(/reader=.*slides/);
  await ready();
  await reader().locator("[data-deck-next]").click();
  assert.match(await reader().locator("[data-deck-counter]").textContent(), /^2\s*\//);
  assert.equal(navigations, 2, "only initial load and explicit reload should navigate the main document");

  for (const material of ["guides/start-here.html", "homework/session-02/homework.html"]) {
    await page.goto(base + "#reader=" + encodeURIComponent(material));
    await ready();
    assert.equal(await page.locator("[data-reader-original]").getAttribute("href"), material);
    assert.equal(await page.locator("[data-complete-session]").isVisible(), material.startsWith("homework"));
  }
  const popupPromise = page.waitForEvent("popup");
  await page.locator("[data-reader-original]").click();
  const standalone = await popupPromise;
  await standalone.waitForLoadState();
  assert(await standalone.locator(".topbar").isVisible(), "standalone fallback retains navigation");
  assert.equal(await standalone.locator("body").evaluate((body) => body.classList.contains("embedded-page")), false);
  await standalone.close();

  for (const width of [900, 680, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + "#dashboard");
    await checkWidth();
    for (const view of ["course", "homework", "library"]) {
      await page.locator(`[data-spa-nav="${view}"]`).click();
      await visible(`[data-spa-view="${view}"]`);
      await checkWidth();
    }
    await page.locator('[data-spa-nav="course"]').click();
    await page.locator('[data-roadmap-part="4"]').click();
    await page.waitForURL(/#part-4$/);
    assert(await page.locator('[data-spa-view="course"]').isVisible());
    assert.equal(await page.locator("#part-4 h2").evaluate((heading) => heading === document.activeElement), true);
    await page.goto(base + "#reader=" + encodeURIComponent("sessions/session-01.html"));
    await ready();
    await checkWidth();
    if (width <= 680) {
      const minDetailWidth = await reader().locator(".session-detail-list").evaluate((list) => Math.min(...Array.from(list.children, (item) => item.getBoundingClientRect().width)));
      assert(minDetailWidth >= 160, `session facts must have readable columns, got ${minDetailWidth}px at ${width}px viewport`);
      assert.equal(await reader().locator(".session-objectives ul").evaluate((list) => getComputedStyle(list).gridTemplateColumns.split(" ").length), 1, "mobile objectives must stack");
    }
    if (width === 390) await page.screenshot({ path: path.join(PREVIEWS, "qa-session-mobile.png"), fullPage: true });
    if (width <= 680) assert.equal(await page.locator(".primary-nav a").first().evaluate((link) => getComputedStyle(link).whiteSpace), "nowrap");
    await page.locator('[data-spa-nav="library"]').click();
    await page.locator('[data-session-item="1"]').click();
    await ready();
    await checkWidth();
    if (width === 390) await page.screenshot({ path: path.join(PREVIEWS, "qa-mobile.png"), fullPage: true });
  }
  const previousSource = await page.locator("[data-reader-frame]").getAttribute("src");
  await page.goto(base + "#reader=" + encodeURIComponent("guides/not-published.html"));
  await visible('[data-spa-view="library"]');
  assert.equal(await page.locator("[data-reader-frame]").getAttribute("src"), previousSource, "invalid route cannot load a document");
  const noJs = await browser.newPage({ javaScriptEnabled: false });
  await noJs.goto(base);
  assert(await noJs.locator('[data-session-item="1"]').isVisible(), "no-JS library fallback");
  assert.equal(await noJs.locator("[data-library-filters]").isVisible(), false);
  await noJs.goto(new URL("sessions/session-01.html", base).href);
  assert.equal(await noJs.locator("[data-study-check]").count(), 2);
  assert(await noJs.locator(".session-self-check").isVisible());
  await noJs.close();
  const blocked = await browser.newPage();
  await blocked.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage blocked"); } });
  });
  blocked.on("pageerror", (error) => errors.push(error.message));
  await blocked.goto(base + "#library");
  await blocked.locator('[data-session-item="1"]').click();
  await blocked.locator("[data-reader-frame]").waitFor({ state: "visible" });
  await blocked.locator("[data-complete-session]").click();
  assert.equal(await blocked.locator("[data-complete-session]").getAttribute("aria-pressed"), "true");
  await blocked.goto(new URL("sessions/session-01.html", base).href);
  await blocked.locator("[data-study-check]").first().check();
  assert.match(await blocked.locator("[data-check-storage-status]").textContent(), /Storage unavailable/);
  await blocked.close();
  const failed = await browser.newPage();
  failed.on("pageerror", (error) => errors.push(error.message));
  await failed.route("**/guides/start-here.html", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!DOCTYPE html><html><body>Unavailable</body></html>" }));
  await failed.goto(base + "#reader=" + encodeURIComponent("guides/start-here.html"));
  await failed.waitForFunction(() => document.querySelector("[data-reader-status]").textContent.includes("cannot embed"));
  assert.equal(await failed.locator("[data-reader-frame]").isVisible(), false);
  assert(await failed.locator("[data-reader-original]").isVisible(), "failed reader offers standalone fallback");
  await failed.close();
  const checks = await browser.newPage();
  checks.on("pageerror", (error) => errors.push(error.message));
  await checks.goto(base + "#reader=" + encodeURIComponent("sessions/session-01.html"));
  const checkFrame = () => checks.frameLocator("[data-reader-frame]");
  await checkFrame().locator("[data-study-check]").first().check();
  assert.match(await checkFrame().locator("[data-check-storage-status]").textContent(), /^1 of 2/);
  assert.equal(await checks.locator("[data-complete-session]").getAttribute("aria-pressed"), "false", "self-checks do not mark completion");
  await checks.reload();
  assert(await checkFrame().locator("[data-study-check]").first().isChecked(), "self-check reload persistence");
  await checks.goto(new URL("sessions/session-01.html", base).href);
  assert(await checks.locator("[data-study-check]").first().isChecked(), "standalone shares checks");
  await checks.locator("[data-study-check]").first().uncheck();
  await checks.reload();
  assert.equal(await checks.locator("[data-study-check]").first().isChecked(), false, "unchecked state persists");
  await checks.goto(base + "#library");
  await checks.locator("[data-filter-learning]").selectOption("in-progress");
  assert.equal(await checks.locator("[data-session-item]:visible").count(), 1);
  await checks.locator('[data-session-item="1"]').click();
  await checks.locator("[data-reader-frame]").waitFor({ state: "visible" });
  await checks.locator("[data-complete-session]").click();
  await checks.locator('[data-spa-nav="library"]').click();
  assert.equal(await checks.locator("[data-session-item]:visible").count(), 0, "status filter updates after completion");
  await checks.locator("[data-filter-learning]").selectOption("completed");
  assert.equal(await checks.locator("[data-session-item]:visible").count(), 1);
  await checks.close();
  const hubs = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  hubs.on("pageerror", (error) => errors.push(error.message));
  for (let n = 1; n <= 15; n += 1) {
    const nn = String(n).padStart(2, "0");
    await hubs.goto(new URL(`sessions/session-${nn}.html`, base).href);
    assert.equal(await hubs.locator("[data-study-check]").count(), 2);
    assert(await hubs.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `session ${nn}: mobile overflow`);
    const facts = await hubs.locator(".session-detail-list").evaluate((list) => Math.min(...Array.from(list.children, (item) => item.getBoundingClientRect().width)));
    assert(facts >= 160, `session ${nn}: unreadably narrow facts`);
  }
  await hubs.setViewportSize({ width: 390, height: 844 });
  await hubs.goto(new URL("sessions/session-01.html", base).href);
  await hubs.screenshot({ path: path.join(PREVIEWS, "qa-session-standalone-mobile.png"), fullPage: true });
  await hubs.locator("[data-theme-toggle]").click();
  await hubs.screenshot({ path: path.join(PREVIEWS, "qa-session-standalone-dark.png"), fullPage: true });
  await hubs.close();
  assert.deepEqual(errors, [], "browser errors");
  console.log("SPA QA PASS: smart next-step branches, CTA contrast in both themes, roadmap routes, combined library filters, self-check persistence/undo, section routes, reader deep links, back/forward, search shortcut, completion/undo, persistence/resume, themes, focus/iframe Escape, TOC, code-copy integration, slides, guides, homework, standalone fallback, 4 responsive widths including session hubs, invalid routes, reader failure, no-JS and blocked storage.");
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
  // Screenshots live in the ignored backups folder, never the public site.
}