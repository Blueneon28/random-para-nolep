/**
 * The library as a visitor meets it: from the menu, through every book, to its last page. In the built app, where it was once left out.
 *   node tests/library.cjs --url http://127.0.0.1:4740
 */
const assert = require("node:assert/strict"), { chromium } = require("playwright-core"), { safeUrl, chromiumPath } = require("./browser.cjs");
const { origin } = new URL(safeUrl(process.argv[process.argv.indexOf("--url") + 1]));
const axe = require.resolve("axe-core/axe.min.js");

(async () => {
  const browser = await chromium.launch({ executablePath: chromiumPath() });
  try {
    for (const [width, height] of [[320, 568], [1280, 800]]) {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 500, reducedMotion: "reduce" }), page = await context.newPage(), errors = [];
      page.setDefaultTimeout(8000);
      page.on("pageerror", (error) => errors.push(error.message));
      // Nothing is asked of another site before the reader chooses it.
      page.on("request", (one) => { if (/^http/.test(one.url()) && new URL(one.url()).origin !== origin) errors.push(`meminta ${one.url()}`); });
      await page.route("**/api/**", (one) => one.abort());
      const fits = async (where) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${where} lebih lebar dari layar ${width} px`);
      const sound = async (where) => {
        const bad = await page.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map((one) => `${one.id}: ${one.nodes[0].target}`));
        assert.deepEqual(bad, [], `${where} di ${width} px`);
      };
      await page.goto(`${origin}/#/`);
      await page.addScriptTag({ path: axe });
      await page.locator('a[href="#/library"]').first().click();
      const shelf = page.locator("main button, button").filter({ has: page.locator('img[src*="/assets/"]') });
      await page.getByRole("heading", { level: 1, name: "Perpustakaan Moci" }).waitFor();
      await shelf.first().waitFor(); await fits("rak"); await sound("rak");
      const count = await shelf.count();
      assert.equal(count, 6);
      for (let i = 0; i < count; i++) {
        await shelf.nth(i).click();
        const preview = page.getByRole("dialog"), title = await preview.getByRole("heading", { level: 2 }).innerText(), said = await preview.innerText();
        const pages = Number(said.match(/(\d+) halaman/)[1]);
        await fits(`pratinjau ${title}`);
        await preview.getByRole("button", { name: /^Mulai membaca/ }).click();
        const reader = page.getByRole("dialog", { name: title, exact: true }), next = reader.getByRole("button", { name: "Berikutnya" });
        await reader.waitFor(); await fits(title); await sound(title);
        while (await next.isEnabled()) { await next.click(); await fits(title); }
        assert.match(await reader.locator("output").innerText(), new RegExp(`${pages} / ${pages}$`), title);
        // A book that stops halfway says so before it is opened.
        assert.equal(/Cuplikan/.test(said), /Cuplikan .+ berakhir di sini/.test(await reader.innerText()), title);
        await reader.getByRole("button", { name: "Kembali ke rak" }).click();
        await reader.waitFor({ state: "detached" });
      }
      // An address someone was sent opens on that page, and a wrong one says so.
      await page.evaluate(() => { location.hash = "#/library/internet/foto/3"; });
      await page.getByRole("heading", { name: "Apa yang dikirim?" }).waitFor();
      await page.evaluate(() => { location.hash = "#/library/bukan-buku"; });
      await page.getByText("Halaman ini tidak ditemukan.").waitFor();
      assert.deepEqual(errors, []);
      console.log(`ok ${width} x ${height}, ${count} buku`);
      await context.close();
    }
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exit(1); });
