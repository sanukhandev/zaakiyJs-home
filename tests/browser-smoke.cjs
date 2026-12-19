const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFile, stat } = require("node:fs/promises");
const path = require("node:path");
const playwright = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");

const root = path.resolve("dist");
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".svg":"image/svg+xml", ".json":"application/json", ".xml":"application/xml", ".txt":"text/plain" };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    let file = path.resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    try { if ((await stat(file)).isDirectory()) file = path.join(file,"index.html"); }
    catch { if (pathname === "/docs") file = path.join(root,"index.html"); }
    const data = await readFile(file);
    res.writeHead(200, {"Content-Type": types[path.extname(file)] || "application/octet-stream"}).end(data);
  } catch { res.writeHead(404).end("Not found"); }
});

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    const name = process.env.BROWSER || "chromium";
    assert.ok(["chromium","firefox","webkit"].includes(name));
    browser = await playwright[name].launch({
      ...(process.env.BROWSER_EXECUTABLE_PATH ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH } : {})
    });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    // Fonts are external in the existing site. Tests exercise fallback fonts deterministically.
    await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.addInitScript(() => {
      window.__flowTimers = new Set();
      const start = window.setInterval.bind(window);
      const stop = window.clearInterval.bind(window);
      window.setInterval = (callback, delay, ...args) => {
        const id = start(callback, delay, ...args);
        if (delay === 2800) window.__flowTimers.add(id);
        return id;
      };
      window.clearInterval = id => {
        window.__flowTimers.delete(id);
        return stop(id);
      };
    });
    await page.goto(origin + "/");
    await page.locator("#hero-heading").waitFor();
    assert.equal(await page.locator("h1:visible").count(), 1);
    assert.equal(await page.locator(".zk-docs-title").count(),0,"Docs must not mount on homepage");
    assert.equal(await page.evaluate(() => window.__flowTimers.size), 0, "No autoplay timer while paused");
    const flow = page.getByRole("button", { name: /auto-play flow/i });
    await flow.click();
    assert.equal(await page.evaluate(() => window.__flowTimers.size), 1, "Start exactly one autoplay timer");
    await page.getByRole("button", { name: /pause flow/i }).click();
    assert.equal(await page.evaluate(() => window.__flowTimers.size), 0, "Release autoplay timer on pause");
    assert.equal(await page.locator('link[rel="preload"][as="image"][href="/assets/hero-compiler.svg"][fetchpriority="high"]').count(), 1,
      "The browser can discover the hero artwork from HTML before JavaScript mounts it");
    await page.locator("#pipeline-tab-0").focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator("#pipeline-tab-1").getAttribute("aria-selected"),"true");
    const counter = page.locator("#live-signal-value");
    await counter.scrollIntoViewIfNeeded();
    const before = await counter.textContent();
    await page.locator("#developer-experience").getByRole("button", { name: /increment/i }).first().click();
    assert.notEqual(await counter.textContent(), before, "Counter must update");
    for (const width of [320, 390, 768, 1080, 1440, 1920, 2560]) {
      await page.setViewportSize({width, height: 900});
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const overflow = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth, elements: [...document.querySelectorAll("body *")].filter(el => { const r = el.getBoundingClientRect(); if (!r.width || r.right <= innerWidth + 1) return false; for (let p=el.parentElement; p && p!==document.body; p=p.parentElement) { if (/^(auto|scroll|hidden|clip)$/.test(getComputedStyle(p).overflowX) && p.getBoundingClientRect().right <= innerWidth + 1) return false; } return true; }).map(el=>({tag:el.tagName, class:el.getAttribute("class"), right:Math.round(el.getBoundingClientRect().right), width:Math.round(el.getBoundingClientRect().width)})).sort((a,b)=>b.right-a.right).slice(0,20) }));
      assert.ok(overflow.width <= overflow.viewport + 1, "Horizontal overflow at " + width + ": " + JSON.stringify(overflow));
      const type = await page.evaluate(() => {
        const body = getComputedStyle(document.body);
        const card = getComputedStyle(document.querySelector(".zk-feature-desc"));
        const hero = getComputedStyle(document.querySelector("#hero-heading"));
        return { body: parseFloat(body.fontSize), bodyLine: parseFloat(body.lineHeight), card: parseFloat(card.fontSize), hero: parseFloat(hero.fontSize), root: parseFloat(getComputedStyle(document.documentElement).fontSize), viewport: innerWidth };
      });
      assert.ok(type.body >= 16 && type.card >= 16 && type.bodyLine / type.body >= 1.6, "Readable body and card typography at " + width);
      assert.equal(type.viewport, width, "Viewport resize must settle before sampling type");
      // Evaluate the declared fluid scale at this viewport independently.
      // Allow only subpixel rounding and classic scrollbar differences.
      const expectedBody = Math.min(type.root * 1.125, Math.max(type.root, type.root * .97 + width * .0016));
      assert.ok(Math.abs(type.body - expectedBody) <= .15 && type.body <= 18.1 && type.hero <= 56.1,
        "Bounded fluid typography at " + width + ": " + JSON.stringify({ ...type, expectedBody }));
    }
    const navShell = await page.locator(".zk-header > .zk-container").boundingBox();
    assert.ok(navShell && navShell.width >= 2559 && Math.abs(navShell.x) <= 1, "Navbar must span the full desktop viewport");
    const shell = await page.locator("#home-hero .zk-container").boundingBox();
    assert.ok(shell && shell.width <= 1241, "Homepage must retain a contained desktop layout");
    assert.ok(Math.abs(shell.x - (2560 - shell.x - shell.width)) <= 2, "Homepage shell must be centered");
    await page.setViewportSize({width: 1440, height: 900});
    await page.locator(".zk-hero-actions").getByRole("link", {name: /get started/i}).click();
    await page.locator(".zk-docs-title").waitFor();
    assert.equal(new URL(page.url()).pathname, "/docs/");
    assert.equal(await page.locator("#hero-heading").count(),0,"Homepage must not mount in docs");
    await page.setViewportSize({width: 2560, height: 900});
    const docsNav = await page.locator(".zk-header > .zk-container").boundingBox();
    assert.ok(docsNav && docsNav.width >= 2559, "Docs navbar must span the full viewport");
    const reader = await page.locator(".zk-docs-content").boundingBox();
    const docShell = await page.locator(".zk-docs-page > .zk-container").boundingBox();
    const sidebar = await page.locator(".zk-docs-sidebar").boundingBox();
    assert.ok(reader && reader.width <= 801, "Documentation reading column must be capped");
    assert.ok(docShell && docShell.width <= 1241, "Documentation shell must be capped");
    assert.ok(sidebar && sidebar.height <= 789, "Sticky chapter list must fit in the viewport");
    await page.setViewportSize({width: 390, height: 844});
    const docType = await page.locator(".zk-doc-section p").first().evaluate(el => {
      const style = getComputedStyle(el);
      return { size: parseFloat(style.fontSize), line: parseFloat(style.lineHeight) };
    });
    assert.ok(docType.size >= 16 && docType.line / docType.size >= 1.7, "Mobile docs prose must remain readable");
    const mobileReader = await page.locator(".zk-docs-content").boundingBox();
    assert.ok(mobileReader && mobileReader.x >= 0 && mobileReader.x + mobileReader.width <= 391, "Documentation must fit mobile viewport");
    await page.setViewportSize({width: 1440, height: 900});
    const editor = page.locator(".zk-docs-content .zk-mac-code").first();
    await editor.scrollIntoViewIfNeeded();
    await editor.locator(".gh-line").first().waitFor();
    const codeSize = await editor.locator("pre").evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    assert.ok(codeSize >= 14, "Editor typography must remain readable");
    assert.equal(await editor.locator(".zk-code-dot").count(), 3, "macOS editor chrome");
    assert.ok(await editor.locator(".gh-line").count() > 1, "Code must have numbered lines");
    assert.equal(await editor.locator(".gh-ln").first().getAttribute("data-line"), "1");
    assert.ok(await editor.locator(".gh-cmt, .gh-kw, .gh-fn").count() > 0, "Syntax highlighting");
    const expectedCode = await page.evaluate(async () => {
      const raw = await (await fetch("/docs/")).text();
      const html = new DOMParser().parseFromString(raw, "text/html");
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
        writeText: async value => { window.__copiedEditorSource = value; }
      } });
      return html.querySelector(".zk-docs-content .zk-mac-code pre code").textContent;
    });
    await editor.getByRole("button", {name:/copy/i}).click();
    await editor.getByRole("status").filter({hasText:"Code copied."}).waitFor();
    assert.equal(await page.evaluate(() => window.__copiedEditorSource), expectedCode, "Copy must preserve raw source exactly");
    await page.locator("#doc-chapter-filter").fill("signals");
    assert.equal(await page.locator("#docs-chapter-list li:visible").count(),1);
    await page.locator("#doc-chapter-filter").fill("signals-owner.ts");
    assert.equal(await page.locator("#docs-chapter-list li:visible").count(), 0);
    await page.locator("#docs-search-mode").click();
    await page.locator('#docs-chapter-list a[href="#doc-signals"]:visible').waitFor();
    await page.locator("#docs-search-mode").click();
    await page.locator("#doc-chapter-filter").fill("");
    assert.equal(await page.locator("h1:visible").count(), 1);
    await page.locator('a[href="#doc-signals"]').click();
    await page.locator("#doc-signals").waitFor();
    assert.equal(new URL(page.url()).hash, "#doc-signals");
    await page.getByRole("button", {name: /back to homepage/i}).click();
    await page.locator("#hero-heading").waitFor();
    assert.deepEqual(errors, [], "Uncaught browser errors");
    await page.goto(origin + "/plugins/antigravity/");
    await page.locator("#antigravity-install-code").waitFor();
    assert.match(await page.locator("#antigravity-install-code").textContent(), /antigravity/i);
    await page.goto(origin + "/playground/");
    const playgroundStatus = page.getByRole("status").filter({hasText: "Compiled successfully"});
    await playgroundStatus.waitFor();
    await page.getByRole("button", { name: "Conditional", exact: true }).click();
    await playgroundStatus.waitFor();
    await page.getByRole("button", { name: "JavaScript", exact: true }).click();
    assert.match(await page.locator("#playground-artifact-code").textContent(), /ConditionalExample/);
    await page.goto(origin + "/");
    await page.locator("#hero-heading").waitFor();
    assert.deepEqual(errors, [], "Uncaught browser errors on entry pages");
    // Report known accessibility issues without claiming a passing WCAG audit.
    const results = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    console.log(JSON.stringify({browser:name, accessibilityViolations:results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))},null,2));
    assert.equal(results.violations.filter(v=>v.impact==="critical").length,0,"Critical accessibility violations");
    console.log("Browser smoke passed:", name);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
