/**
 * The library as a visitor meets it: from the menu, through the book to its last page, and back to where they were. In the built app, where it was once left out.
 *   node tests/library.cjs --url http://127.0.0.1:4740 [--pictures <folder>]
 */
const assert = require("node:assert/strict"), path = require("node:path"), { chromium } = require("playwright-core"), { safeUrl, chromiumPath } = require("./browser.cjs");
const after = (flag) => process.argv.includes(flag) ? process.argv[process.argv.indexOf(flag) + 1] : undefined;
const { origin } = new URL(safeUrl(after("--url"))), pictures = after("--pictures");
const axe = require.resolve("axe-core/axe.min.js");
const KEY = "rpn.learn.library.v1.", BOOK = "/library/internet/satu-ketukan";

/** The pages in sight: what runs past the bottom, how far each is filled, and the size of the paper. */
const look = () => {
  const book = document.querySelector("dialog [data-spread]"), flow = document.querySelector("[data-chapter]").parentElement, view = flow.parentElement.getBoundingClientRect(), spread = Number(book.dataset.spread), wide = view.width / spread;
  const parts = [...flow.querySelectorAll("header > *, h3, [data-block] > *, [data-block] li")].flatMap((one) => [...one.getClientRects()].map((rect) => ({ rect, name: one.textContent.slice(0, 30) }))).filter(({ rect }) => rect.right > view.left + 1 && rect.left < view.right - 1);
  return {
    over: parts.filter(({ rect }) => rect.bottom > view.bottom + 1 || rect.right > view.right + 1).map(({ name }) => name),
    filled: Array.from({ length: spread }, (_, side) => Math.max(0, ...parts.filter(({ rect }) => Math.floor((rect.left - view.left + 1) / wide) === side).map(({ rect }) => (rect.bottom - view.top) / view.height))),
    shape: book.getBoundingClientRect().height / (book.getBoundingClientRect().width / spread),
  };
};

(async () => {
  const browser = await chromium.launch({ executablePath: chromiumPath() });
  try {
    // Side by side: the book grows with every chapter, and each size reads all of it.
    await Promise.all([[320, 568], [393, 760], [820, 1180], [1366, 768]].map(async ([width, height]) => {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 900, reducedMotion: "reduce" }), page = await context.newPage(), errors = [], at = `${width} px`;
      page.setDefaultTimeout(8000);
      page.on("pageerror", (error) => errors.push(error.message));
      // Nothing is asked of another site before the reader chooses it.
      page.on("request", (one) => { if (/^http/.test(one.url()) && new URL(one.url()).origin !== origin) errors.push(`meminta ${one.url()}`); });
      await page.route("**/api/**", (one) => one.abort());
      const picture = async (name) => { if (pictures) await page.screenshot({ path: path.join(pictures, `${width}-${name}.png`) }); };
      const fits = async (where) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${where} lebih lebar dari layar ${at}`);
      const sound = async (where) => {
        const bad = await page.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map((one) => `${one.id}: ${one.nodes[0].target} ${one.nodes[0].failureSummary}`));
        assert.deepEqual(bad, [], `${where} di ${at}`);
      };
      const place = () => page.evaluate(() => location.pathname);
      await page.goto(`${origin}/#/`);
      await page.addScriptTag({ path: axe });
      await page.locator('a[href="/library"]').first().click();
      await page.getByRole("heading", { level: 1, name: "Perpustakaan Moci" }).waitFor();
      await fits("rak"); await sound("rak"); await picture("rak");

      // Every other book says that it is not there yet, on its cover and when it is pressed.
      const coming = page.getByRole("button", { name: /segera hadir$/ });
      assert.equal(await coming.count(), 5);
      for (let i = 0; i < 5; i++) {
        await coming.nth(i).click();
        const box = page.getByRole("dialog");
        await box.getByText("Segera hadir").waitFor(); await fits(`buku ${i}`);
        if (!i) await sound("buku yang belum ada");
        assert.equal(await box.getByRole("button").count(), 1);
        await box.getByRole("button", { name: "Kembali ke rak" }).click();
        assert.equal(await coming.nth(i).evaluate((one) => one === document.activeElement), true);
      }

      await page.getByRole("button", { name: "Mulai membaca" }).click();
      const reader = page.getByRole("dialog", { name: "Bagaimana Internet Bekerja?" }), first = reader.locator('[data-chapter="satu-ketukan"]'), next = reader.getByRole("button", { name: "Halaman berikutnya" }), count = reader.locator("output");
      // The numbers come when every chapter has its pages. The reader does not wait for that.
      const numbered = () => page.waitForFunction(() => /\d/.test(document.querySelector("dialog output")?.textContent));
      await count.waitFor(); await sound("halaman pertama"); await numbered();
      // One book: from the first page to the last, straight through every chapter that is written.
      const filled = [], total = Number((await count.innerText()).split("/")[1]), begins = await page.evaluate(() => {
        const flow = document.querySelector("[data-section]").closest("[data-chapter]").parentElement, left = flow.getBoundingClientRect().left, wide = document.querySelector("dialog [data-spread]").getBoundingClientRect().width / Number(document.querySelector("dialog [data-spread]").dataset.spread);
        return [...flow.querySelectorAll("[data-chapter] > header")].map((one) => Math.floor((one.getClientRects()[0].left - left + 1) / wide));
      });
      assert.ok(begins.length >= 5 && begins.every((one, i) => !i || one > begins[i - 1]), `bab mulai di halaman ${begins}`);
      for (;;) {
        const now = await page.evaluate(look), where = `halaman ${await count.innerText()} di ${at}`;
        assert.deepEqual(now.over, [], where);
        if (width > 700) assert.ok(Math.abs(now.shape - 210 / 148) < .02, `kertasnya ${now.shape.toFixed(2)} kali lebarnya`);
        filled.push(...now.filled); await fits(where);
        await picture(`hal-${String(filled.length).padStart(3, "0")}`);
        if (await next.isDisabled()) break;
        await next.click();
      }
      assert.match(await place(), /\/(ringkas|sumber)/);
      // The paper is full. The last page of a chapter is as long as what is left, and a large picture may leave some room on a few others, more of them where the paper is small.
      const ends = [...begins.slice(1), total].map((one) => one - 1), full = filled.slice(0, total).filter((_, page) => !ends.includes(page)), loose = full.filter((one) => one < .72);
      assert.ok(loose.length <= Math.ceil(total / (width < 360 ? 7 : 10)), `${loose.length} dari ${total} halaman longgar di ${at}: ${filled.map((one) => Math.round(one * 100))}`);
      await reader.getByText(/^Bab \d+, .+ Segera hadir\.$/).waitFor();
      assert.equal(await reader.getByRole("button", { name: /^Lanjut ke Bab/ }).count(), 0);

      // The pictures that can be pressed keep their page in every state.
      for (const [address, presses] of [["apa-itu-internet/bangun/3", ["Tambah rumah Raka", "Hubungkan melalui ISP"]], ["sejarah/tumbuh/2", ["1969", "1997"]], ["indonesia/warnet/4", [/^IPTEKNET/, /^Contoh/]], ["lapisan/bungkus/2", ["Lanjut ke lapisan transport", "Lanjut ke lapisan internet", "Lanjut ke lapisan link", "Kirim ke router"]],
        ["bit-byte/pola/3", [/^Bit bernilai 2:/, /^Bit bernilai 128:/]], ["jadi-angka/piksel/3", ["8 × 8", "48 × 48"]], ["jadi-angka/suara/2", ["8 kali", "40 kali"]], ["kompresi/ulang/2", ["Gedung", "Acak"]], ["kabel/sinyal/3", [/^o$/, /^i$/]], ["radio/frekuensi/3", ["0,9 GHz", "5 GHz"]],
        ["wifi/sambung/2", ["Mulai", "Lanjut"]], ["wifi/giliran/2", ["4 perangkat", "10 perangkat"]], ["switch/belajar/2", ["Laptop mengirim ke TV", "TV menjawab", "Laptop mengirim lagi"]], ["router-modem/tujuan/2", ["Situs web", "TV di rumah"]], ["seluler/pindah/2", ["Bus berjalan", "Bus terus berjalan", "Bus menjauh"]], ["isp/paket/2", ["16 rumah", "32 rumah"]],
        ["ipv4/angka/3", [/^192$/, /^5$/]], ["ipv6/tulis/3", ["Hapus nol di depan", "Gabungkan kelompok nol"]], ["dhcp/minta/3", ["Kirim pertanyaan", "Tunggu tawaran", "Pilih tawaran", "Tunggu persetujuan"]], ["nat/catat/4", ["HP membuka situs", "Laptop membuka situs", "Jawaban datang"]], ["nat/ganda/2", ["Ditambah CGNAT"]], ["dns/tanya/3", ["Tanya server akar", "Tanya server .contoh", "Tanya server foto.contoh"]], ["domain/mirip/2", ["bankmoci.hadiah.contoh"]],
        ["paket/batas/3", ["Jalur kedua"]], ["paket/hop/3", ["Kirim ke router pertama", "Kirim ke router kedua", "Kirim ke router ketiga"]], ["routing/cocok/2", ["203.0.113.20", "192.0.2.9"].map((name) => new RegExp(`^${name}$`))], ["routing/biaya/3", ["Putuskan Surabaya ke Makassar", "Hitung ulang jalurnya"]], ["bgp/umumkan/2", ["Umumkan ke ISP kampus", "Teruskan ke ISP Moci"]], ["internet-exchange/tanpa/3", ["Di kota yang sama"]], ["internet-exchange/satu/2", ["100 jaringan"]], ["kabel-laut/putus/3", ["Langkah berikutnya", "Langkah berikutnya", "Langkah berikutnya", "Langkah berikutnya"]], ["satelit/tinggi/3", ["Orbit rendah"]]]) {
        await page.goto(`${origin}/library/internet/${address}`); await count.waitFor();
        for (const name of presses) {
          await reader.locator(`[data-chapter="${address.split("/")[0]}"]`).getByRole("button", { name }).first().click();
          // What was pressed stays before the reader. It once grew, and went to the next page.
          assert.ok(await page.evaluate(() => { const sees = ({ left, right, top, bottom }) => left >= 0 && right <= innerWidth && top >= 0 && bottom <= innerHeight, figure = [...document.activeElement.closest("figure").getClientRects()]; return sees(document.activeElement.getBoundingClientRect()) && sees(figure[0]) && (innerWidth < 360 || figure.length === 1); }), `${address} ${name} pindah halaman di ${at}`);
          assert.deepEqual((await page.evaluate(look)).over, [], `${address} ${name} di ${at}`); await fits(address);
        }
        await picture(address.replaceAll("/", "-"));
      }

      // A source is one press away and brings the reader back.
      await page.goto(origin + BOOK + "/jalan"); await page.addScriptTag({ path: axe });
      const source = reader.getByRole("link", { name: /^Sumber \d+, Paket dan router/ });
      // It may stand on the next page of a small screen. What gets the focus is brought into sight.
      await source.focus(); await source.click();
      const note = page.getByRole("dialog", { name: "Paket dan router" });
      await note.getByRole("link", { name: /RFC 8200/ }).waitFor(); await fits("sumber"); await sound("sumber"); await page.keyboard.press("Escape");
      assert.equal(await source.evaluate((one) => one === document.activeElement), true);

      // A word says what it means, and where in the book it is explained.
      const word = first.getByRole("button", { name: "router", exact: true });
      await word.focus(); await word.click();
      const meaning = page.getByRole("dialog", { name: "Ensiklopedia" });
      assert.equal(await meaning.getByRole("link", { name: /^Bagaimana Internet Bekerja/ }).getAttribute("href"), "/library/internet/router-modem/router");
      await fits("ensiklopedia"); await sound("ensiklopedia"); await page.keyboard.press("Escape");
      assert.equal(await word.evaluate((one) => one === document.activeElement), true);
      await page.goto(origin + BOOK + "/jalan"); await count.waitFor(); await page.addScriptTag({ path: axe });

      // A bookmark, larger letters and a new visit all keep the paragraph.
      const mark = reader.getByRole("button", { name: /^Tandai halaman/ }).first();
      await mark.click(); assert.equal(await mark.getAttribute("aria-pressed"), "true");
      const before = await place();
      await reader.getByRole("button", { name: "Huruf besar" }).click();
      await page.waitForFunction((old) => { const now = document.querySelector("dialog output").textContent.split("/")[1]; return now && now !== old; }, ` ${total}`);
      assert.equal(await place(), before);
      assert.deepEqual((await page.evaluate(look)).over, []); await fits("huruf besar"); await picture("besar");
      await reader.getByRole("button", { name: "Huruf besar" }).click();
      await page.reload(); await count.waitFor(); await page.addScriptTag({ path: axe });
      assert.equal(await place(), before);
      assert.equal(await mark.getAttribute("aria-pressed"), "true");

      await reader.getByRole("button", { name: "Cari di buku" }).click();
      await reader.getByRole("searchbox").fill("dasar laut");
      await picture("cari"); await sound("pencarian");
      await reader.getByRole("button", { name: /Jalur yang dilewati/ }).last().click();
      assert.match(await place(), new RegExp(`${BOOK}/peta/\\d`));
      await reader.getByRole("button", { name: "Daftar isi" }).click();
      await picture("isi"); await sound("daftar isi"); await fits("daftar isi");
      await reader.getByRole("button", { name: "Latihan" }).click();
      await reader.getByRole("button", { name: "Tidak bisa" }).focus();
      await reader.getByRole("button", { name: "Tidak bisa" }).click();
      await reader.locator("[aria-live]").getByText("× Belum tepat.").waitFor();
      await reader.getByRole("button", { name: "Bisa", exact: true }).focus();
      await reader.getByRole("button", { name: "Bisa", exact: true }).click();
      await reader.locator("[aria-live]").getByText("✓ Benar.").waitFor();

      // From pages to the long sheet and back, the paragraph stays open. A picture that moves for its page once put it a page away.
      await page.goto(`${origin}${BOOK}/peta/2`); await numbered();
      await reader.getByRole("button", { name: "Gulir" }).click();
      await reader.getByRole("button", { name: "Halaman", exact: true }).click();
      await page.waitForFunction(() => { const { left } = document.querySelector('[data-chapter="satu-ketukan"] [data-section="peta"] [data-block="2"]').getClientRects()[0]; return left >= 0 && left < innerWidth; });

      // Tab reaches what stands on another page, and the book turns to it.
      await page.goto(origin + BOOK); await count.waitFor();
      await first.getByRole("button", { name: "server", exact: true }).focus();
      await page.waitForFunction(() => { const one = document.activeElement.getBoundingClientRect(); return one.left >= 0 && one.right <= innerWidth; });

      await reader.getByRole("button", { name: "Gulir" }).click();
      await reader.getByRole("button", { name: "Kirim foto" }).scrollIntoViewIfNeeded();
      await fits("gulir"); await picture("gulir");
      await page.waitForFunction((book) => location.pathname.startsWith(`${book}/titip`), BOOK);
      await reader.getByRole("button", { name: "Kirim foto" }).click();
      await reader.locator("[aria-live]").getByText("Server sudah menyimpan foto.").waitFor();
      // The next chapter follows on the same sheet, and the address goes with it.
      await reader.getByRole("heading", { name: "Di mana letak internet?" }).evaluate((one) => one.scrollIntoView({ block: "start" }));
      await page.waitForFunction(() => location.pathname.includes("/apa-itu-internet/kotak"));
      await picture("gulir-bab-2");
      await reader.getByRole("button", { name: "← Rak" }).click();
      await page.getByRole("button", { name: /^Lanjut Bab 2/ }).waitFor();
      await page.getByText("Penanda (1)").click();
      await page.locator("details").filter({ hasText: "Penanda (1)" }).getByRole("button").click();
      await reader.getByRole("button", { name: "Halaman", exact: true }).click();
      // It opens on the page that has the ribbon.
      await reader.locator('button[aria-label^="Tandai halaman"][aria-pressed=true]').waitFor();

      // What was sent or saved with the first version still works. What is not there says so.
      await page.goto(`${origin}/library`);
      await page.evaluate((key) => { localStorage.clear(); localStorage.setItem(`${key}place.internet`, "foto/3"); localStorage.setItem(`${key}mark.internet/foto/4`, "1"); }, KEY);
      await page.reload();
      await page.getByRole("button", { name: /^Lanjut Bab 1 Foto dibagi menjadi paket/ }).waitFor();
      await page.getByText("Penanda (1)").waitFor();
      await page.goto(`${origin}/#/library/internet/foto/4`);
      await page.waitForFunction((path) => location.pathname === path, `${BOOK}/minta`);
      for (const [address, says] of [["internet/port", "Port: segera hadir."], ["detektif/cuplikan/1", "Detektif Algoritma: segera hadir."], ["bukan-buku", "Halaman ini tidak ditemukan."]]) {
        await page.goto(`${origin}/library/${address}`);
        await page.getByText(says).waitFor();
      }
      await page.getByRole("button", { name: "Kembali ke rak" }).click();
      await page.waitForFunction(() => location.pathname === "/library");
      assert.deepEqual(errors, []);
      console.log(`ok ${width} x ${height}, ${total} halaman, bab mulai di ${begins.map((one) => one + 1)}, terisi ${Math.round(full.reduce((sum, one) => sum + one, 0) / full.length * 100)}%`);
      await context.close();
    }));
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exit(1); });
