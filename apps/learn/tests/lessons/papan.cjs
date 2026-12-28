/**
 * Lessons on the board, when they open and after each answer listed below: nothing outside the screen, the title and the
 * task in full view, every control large enough and in reach, no words under the tag label, the chosen line and the piece
 * it makes in sight, and nothing axe can find. Every web lesson is on the board.
 *   node tests/lessons/papan.cjs --url http://127.0.0.1:4791 [--out <folder for pictures>]
 *   --board <lesson,...> only these   --semua-ukuran every lesson at all ten sizes, once before something goes live
 */
const assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const { launchChromium, parseCli, readRegistry } = require("./common.cjs");
const { settle } = require("../browser.cjs");
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const SIZES = [[1395, 700, "normal"], [768, 1024, "big"], [360, 740, "normal"], [360, 740, "big"], [375, 553, "normal"], [320, 568, "normal"]];
/** Here every part is opened, and not answered: with this much room the phones and the laptop find it first. */
const OPENED = new Set(["768x1024 big"]);
/** Names, roles and colours are the same in every window, so axe looks in one phone and one laptop. What lies over what is measured in all of them. */
const AXE_IN = new Set(["1395x700 normal", "360x740 big"]);
/** More sizes for the lessons with the most toys, and where a size once found something the ones above do not show. */
const MORE = [[942, 472, "big"], [360, 616, "big"], [320, 568, "big"], [568, 320, "normal"]];
const ALSO = { layar: MORE, bengkel: MORE, alamat: [[942, 472, "big"]] };
/** On this one the reply to a program once stayed under the fold. */
const PROGRAM = [[320, 568, "big"]];
const sizesOf = ({ id, code }) => [...SIZES, ...(process.argv.includes("--semua-ukuran") ? MORE : ALSO[id] ?? (code.startsWith("PRO-") ? PROGRAM : []))];
/** Too little room for the task, both panes and a reply at once, so there the screen itself may scroll. A screen to pull and the phone of the cats need more. */
const SCROLLS = (width, height, size) => height < 480 || (height < 680 && size === "big" && width < 700);
/** What to do in each part, by lesson: a name and a move, one after the other. Read from the answer keys in kunci/, which the play-through uses too. */
const ANSWERS = require("./main.cjs").walks();
/** Fields for a longer text, by lesson and part, each typed letter by letter. `fill` would miss what happens in between. */
const TYPED = { isi: { 4: [["Cerita di halaman", ".paper"], ["Cerita di kode", ".code"]] },
  struktur: { 6: [["halaman.html", ".sheet"]] }, alamat: { 6: [["halaman.html", ".sheet"]] }, online: { 5: [["halaman.html", ".sheet"]] }, layar: { 6: [["gaya.css", ".sheet"]] } };
/** Pages side by side at most. The selftest runs three of these at once, each with one lesson, and then two pages are enough. */
const PAGES = 6;
/** Here every hint of every part is opened one by one, before anything is answered and after the first wrong answer. */
const HINTED = new Set(["1395x700 normal", "360x740 normal"]);
/** Runs in the page: what is wrong with the hint that was opened last, or nothing. One taller than its room has to show how it begins. */
const lastHint = () => {
  const hint = [...document.querySelectorAll(".say > .hint")].at(-1), ways = document.querySelector(".moves"), box = (one) => one.getBoundingClientRect();
  if (!hint) return;
  const at = box(hint), say = hint.parentElement, own = /auto|scroll/.test(getComputedStyle(say).overflowY), dock = getComputedStyle(document.querySelector(".dock")), sticks = getComputedStyle(ways).position === "sticky" || (dock.position === "sticky" && dock.display !== "contents");
  const top = Math.max(box(document.querySelector(".bar")).bottom, own ? box(say).top : 0), bottom = Math.min(innerHeight, sticks ? box(ways).top : innerHeight, own ? box(say).bottom : innerHeight);
  if (at.top < top - 1 || at.bottom > bottom + 1 && at.top > top + 1 || at.top > bottom - 20) return `the hint that was opened last is out of sight, ${Math.round(at.top)} to ${Math.round(at.bottom)} between ${Math.round(top)} and ${Math.round(bottom)}`;
};
/** Phones to type on. The last one loses part of its height to the keyboard. */
const KEYBOARDS = [[375, 553, "normal"], [360, 740, "big"], [412, 800, "normal", 500]];
const STORY = "Suka mancing di kali belakang rumah, nonton bola sampai subuh, lalu buka warung kopi tiap sore bareng Bu Sri.";

/** The answers are also what other tools play, so they can be read without running this one. */
module.exports = { ANSWERS };
if (require.main === module) (async () => {
  const { url } = parseCli(), args = process.argv, out = args.includes("--out") ? args[args.indexOf("--out") + 1] : null;
  if (out) fs.mkdirSync(out, { recursive: true });
  const { all, web } = readRegistry();
  // Only for the selftest: another list than the one in the source.
  const listed = args.includes("--board") ? args[args.indexOf("--board") + 1].split(",") : web.map((one) => one.id);
  const board = all.filter((one) => listed.includes(one.id)), wrong = [];
  assert.ok(board.length, "No lesson is on the board");
  assert.deepEqual(board.filter((one) => !Object.keys(ANSWERS[one.id] ?? {}).length).map((one) => one.id), [], "On the board without answers to try in ANSWERS");
  const browser = await launchChromium();
  let seen = 0;
  const check = async (lesson, [width, height, size]) => {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 700 });
    await context.route("**/api/**", (route) => route.abort());
    const page = await context.newPage();
    // A screen that failed is empty, and an empty screen has nothing that sticks out.
    let doing = "";
    page.on("pageerror", (error) => wrong.push(`${doing} ${width}x${height} ${size}: the screen failed, ${error.message.slice(0, 160)}`));
    page.setDefaultTimeout(8000);
    await page.goto(url);
    const look = async (name, opened) => {
      // Twice: what grows in the first round moves the panes in the second.
      await settle(page);
      await settle(page);
      if (out) await page.screenshot({ path: path.join(out, `${width}x${height}-${size}-${name.replace(/\W+/g, "-")}.png`) });
      if (!(await page.locator(".scene").count())) { wrong.push(`${name} ${width}x${height} ${size}: the screen is empty`); return; }
      if (opened && await page.evaluate(() => scrollY)) wrong.push(`${name} ${width}x${height} ${size}: opens scrolled down, with its task out of sight`);
      const found = await page.evaluate(([all, opened]) => {
        const bad = [], scene = document.querySelector(".scene"), box = (one) => one.getBoundingClientRect();
        // A program on a phone may scroll. In return the button to run it never leaves the screen, the reply to a run is whole, and what it did is above it where both fit.
        const program = innerWidth < 700 && scene.querySelector("[data-machine]"), scrolls = all || !!program;
        if (program) {
          const ways = box(document.querySelector(".moves")), bar = box(document.querySelector(".bar")).bottom, reply = document.querySelector(".say[data-tone]");
          if (ways.bottom > innerHeight + 1 || ways.top < bar) bad.push("the button to run it is out of sight");
          if (reply) {
            const said = box(reply), room = ways.top - bar;
            if (said.top < bar - 1 || said.bottom > ways.top + 1 && said.height <= room - 30) bad.push("the reply is cut off");
            if (said.bottom - box(program).top <= room - 6 && box(program).top < bar - 1) bad.push("what the program did is out of sight");
          }
        }
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) bad.push("wider than the screen");
        // The label of a frame against every line of words inside it.
        for (const frame of document.querySelectorAll("[data-by][data-on], .paper h1")) {
          const label = getComputedStyle(frame, "::after"), at = box(frame);
          if (label.content === "none" || frame.dataset.by === "img") continue;
          const wide = parseFloat(label.width) + (label.boxSizing === "border-box" ? 0 : parseFloat(label.paddingLeft) * 2), left = at.right - parseFloat(label.right) - wide, bottom = at.top + parseFloat(label.top) + parseFloat(label.height);
          const words = document.createRange();
          words.selectNodeContents(frame);
          if (label.width === "auto" || [...words.getClientRects()].some((line) => line.width < at.width - 8 && line.right > left + 1 && line.top < bottom - 1)) bad.push(`the label <${frame.dataset.by ?? "h1"}> covers words`);
        }
        const hot = scene.querySelector(".line.hot"), code = hot?.closest(".code"), dock = document.querySelector(".dock"), reply = box(dock).height && getComputedStyle(dock).position === "sticky" ? box(dock).top : Infinity;
        if (!scrolls) {
          const roof = box(document.querySelector(".bar")).bottom;
          for (const [name, one] of [["title", ".ask>h1"], ["task", ".instruction"], ["reply", ".say"], ["way on", ".moves"]]) {
            const at = box(document.querySelector(one));
            if (at.height && (at.top < roof - 1 || at.bottom > innerHeight + 1)) bad.push(`the ${name} is not in full view`);
          }
          // From above as well as below. A piece taller than its pane has to show its beginning, or its end while someone adds to it there.
          const sight = (name, pane, piece) => {
            const at = box(pane), top = Math.max(at.top, roof), bottom = Math.min(at.bottom, reply, innerHeight), one = box(piece), field = document.activeElement;
            if (one.height > bottom - top && field.matches("textarea") && piece.contains(field)) { if (Math.abs(box(field).bottom - bottom) > 12) bad.push(`the cursor in the ${name} is out of sight`); return; }
            if (one.top < top - 2 || Math.min(one.bottom, one.top + bottom - top) > bottom + 2) bad.push(`the ${name} is out of sight`);
          };
          for (const [name, one, least] of [["page", ".toy>.page>.paper", 48], ["code", ".toy>.code:last-child", 76], ["code beside the answer", ".toy>.code:first-child", 34], ["answer", ".toy>:last-child", 76]]) {
            const pane = scene.querySelector(one);
            if (pane && innerWidth < 700 && getComputedStyle(pane).display !== "none" && box(pane).height < least) bad.push(`the ${name} has only ${Math.round(box(pane).height)}px`);
          }
          // Beside a reply that says what is wrong, the code it speaks of. The stamp on the reply hangs over its last line.
          const field = scene.querySelector(".files .sheet textarea"), told = document.querySelector(".say[data-tone=wrong]");
          if (field && told && innerWidth >= 700) {
            const style = getComputedStyle(field), row = parseFloat(style.lineHeight), first = box(field).top + parseFloat(style.paddingTop), rows = Math.round((field.scrollHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)) / row);
            const panes = [field.closest(".sheet"), field.closest(".files")].map(box), top = Math.max(roof, ...panes.map((one) => one.top)), bottom = Math.min(box(told).top - 14, ...panes.map((one) => one.bottom));
            const whole = Array.from({ length: rows }, (_, i) => first + i * row).filter((at) => at >= top - 1 && at + row <= bottom + 1).length;
            if (whole < Math.min(3, rows)) bad.push(`only ${whole} lines of the code are in sight beside the reply`);
          }
          if (hot) sight("chosen line", code, hot);
          const picked = scene.querySelector(".options [aria-pressed=true]");
          if (picked) sight("pressed choice", picked.closest(".stack, .desk") ?? picked.closest(".options"), picked);
          const made = scene.querySelector(".paper [data-on]");
          if (made) sight("piece it makes", made.closest(".paper"), made);
          const example = scene.querySelector(".try .choices button:last-child[aria-pressed=true]")?.closest(".try").querySelector(".screen-page");
          // On a wide screen the blocks around it have no box of their own, and the example is its own pane.
          const around = scene.querySelector(".toy");
          if (example) sight("result of the example", box(around).height ? around : example, example.lastElementChild);
        }
        const ways = scene.querySelector(".options:has([aria-pressed=true])");
        // A part that was just opened begins with its task, also when a choice below it is pressed already.
        if (!opened && scrolls && ways && reply !== Infinity && box(ways).bottom > reply + 2) bad.push("the reply covers the choices");
        const answer = document.querySelector("#ingat");
        if (answer && answer.scrollWidth > answer.clientWidth) bad.push("the longest answer does not fit its box");
        // After a miss, what was typed is compared with the reply, so both are read together.
        if (answer?.readOnly) {
          const own = box(answer.parentElement), pane = box(answer.closest(".ask-me")), said = box(document.querySelector(".say")), ways = box(document.querySelector(".moves"));
          if (own.top < Math.max(pane.top, box(document.querySelector(".bar")).bottom) - 1 || own.bottom > Math.min(pane.bottom, said.top) + 1 || Math.max(said.bottom, ways.bottom) > innerHeight + 1) bad.push("what was typed and the reply to it are not both in full view");
        }
        const from = scrollY;
        for (const one of scene.querySelectorAll("button, input, select, textarea, a")) {
          if (one.disabled || one.closest("[data-istilah]")) continue;
          one.scrollIntoView({ block: "center" });
          const at = box(one), name = one.ariaLabel || one.textContent.trim() || one.id, hit = document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2);
          if (at.height < 43.5 || at.width < 43.5) bad.push(`"${name}" is ${Math.round(at.width)}x${Math.round(at.height)}`);
          if (!hit || !(one.contains(hit) || hit.contains(one))) bad.push(`"${name}" cannot be reached, ${hit?.className || hit?.tagName} is over it`);
        }
        scrollTo(0, from);
        return bad;
      }, [SCROLLS(width, height, size) || (width < 700 && height < (size === "big" ? 800 : 680) && !!(await page.locator(".phone, .stretch").count())), !!opened]);
      const axed = AXE_IN.has(`${width}x${height} ${size}`);
      if (axed && !(await page.evaluate(() => !!window.axe))) await page.evaluate(AXE);
      const axe = !axed ? { violations: [] } : await page.evaluate(async () => {
        const seen = await window.axe.run(document.querySelector("main"), { resultTypes: ["violations"] });
        // The pale words next to the dark ones are the question itself.
        for (const one of seen.violations) if (one.id === "color-contrast") one.nodes = one.nodes.filter((node) => !document.querySelector(node.target[0])?.closest("[data-pale]"));
        return { violations: seen.violations.filter((one) => one.nodes.length) };
      });
      for (const one of axe.violations) found.push(`axe ${one.id}: ${one.nodes.map((node) => node.target.join(" ")).slice(0, 3).join(", ")}`);
      for (const one of found) wrong.push(`${name} ${width}x${height} ${size}: ${one}`);
      seen++;
    };
    /** Opens the part anew, with nothing answered. */
    const enter = async (at) => {
      await page.evaluate(({ lesson, at, size, ids }) => {
        const now = Date.now();
        localStorage.setItem("rpn.learn.settings.v1", JSON.stringify({ texture: "full", motion: "off", size }));
        localStorage.setItem("rpn.learn.journal.v1", JSON.stringify(ids.map((id, i) => ({ id, v: 1, at: new Date(now - 9e5 + i).toISOString(), lesson: id, scene: "akhir", kind: "passed" }))));
        localStorage.setItem("rpn.learn.place.v1", JSON.stringify([{ lesson, at, changed: new Date(now).toISOString() }]));
        location.hash = `#/${lesson}`;
      }, { lesson: lesson.id, at, size, ids: all.map((one) => one.id) });
      await page.reload();
      await page.locator(".ask>h1").waitFor();
      await page.evaluate(() => { document.querySelectorAll("dialog[open]").forEach((one) => one.close()); return document.fonts.ready; });
    };
    const openHints = async (name) => {
      for (let i = 1; ; i++) {
        const more = page.locator(".moves button", { hasText: /^Petunjuk/ });
        if (!(await more.count())) return i > 1;
        doing = `${name}, hint ${i}`;
        await more.first().click();
        await settle(page);
        await settle(page);
        const bad = await page.evaluate(lastHint);
        if (bad) wrong.push(`${doing} ${width}x${height} ${size}: ${bad}`);
      }
    };
    for (let at = 0; at < lesson.sceneCount; at++) {
      await enter(at);
      doing = `${lesson.id} ${at + 1}`;
      await look(doing, true);
      const answers = OPENED.has(`${width}x${height} ${size}`) && !process.argv.includes("--semua-ukuran") ? [] : ANSWERS[lesson.id][at + 1] ?? [];
      for (const [name, act] of answers) {
        doing = `${lesson.id} ${at + 1} ${name}`;
        // What cannot be pressed is one finding. The other parts are still looked at.
        try { await act(page); } catch (error) { wrong.push(`${lesson.id} ${at + 1} ${name} ${width}x${height} ${size}: ${error.message.split("\n").filter((line) => /Timeout|waiting for (get|loc)|intercepts/.test(line)).slice(0, 3).join(" ")}`); break; }
        await look(`${lesson.id} ${at + 1} ${name}`);
      }
      if (!HINTED.has(`${width}x${height} ${size}`)) continue;
      await enter(at);
      if (!(await openHints(`${lesson.id} ${at + 1}`)) || !/^salah/.test(answers[0]?.[0] ?? "")) continue;
      await enter(at);
      await answers[0][1](page);
      await settle(page);
      await openHints(`${lesson.id} ${at + 1} ${answers[0][0]}`);
    }
    await context.close();
  };
  /** A device that asks for less movement gets none, also when the app itself has it on. */
  const still = async () => {
    const context = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: "reduce" });
    await context.route("**/api/**", (route) => route.abort());
    const page = await context.newPage();
    await context.addInitScript((ids) => {
      localStorage.setItem("rpn.learn.settings.v1", JSON.stringify({ texture: "full", motion: "on", size: "normal" }));
      localStorage.setItem("rpn.learn.journal.v1", JSON.stringify(ids.map((id, i) => ({ id, v: 1, at: new Date(Date.now() - 9e5 + i).toISOString(), lesson: id, scene: "akhir", kind: "passed" }))));
    }, all.map((one) => one.id));
    for (const { id } of board) {
      const part = Object.keys(ANSWERS[id])[0];
      await page.addInitScript(({ id, at }) => localStorage.setItem("rpn.learn.place.v1", JSON.stringify([{ lesson: id, at, changed: new Date().toISOString() }])), { id, at: part - 1 });
      await page.goto("about:blank");
      await page.goto(`${url}/#/${id}`);
      await page.locator(".ask>h1").waitFor();
      await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((one) => one.close()));
      await ANSWERS[id][part][0][1](page);
      const moving = await page.evaluate(() => [[".say", "::before"], [".instruction", null]].map(([one, pseudo]) => getComputedStyle(document.querySelector(one), pseudo).animationName));
      if (moving.some((one) => one !== "none")) wrong.push(`${id} ${part}: moves on a device that asked for less movement (${moving.join(", ")})`);
    }
    await context.close();
  };
  /** The line with the cursor, while a story grows, and when the keyboard of the phone takes its share. */
  const type = async (id, part, label, pane, [width, height, size, left]) => {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true });
    await context.route("**/api/**", (route) => route.abort());
    await context.addInitScript(({ ids, id, at, size }) => {
      const now = Date.now();
      localStorage.setItem("rpn.learn.settings.v1", JSON.stringify({ texture: "full", motion: "on", size }));
      localStorage.setItem("rpn.learn.journal.v1", JSON.stringify(ids.map((one, i) => ({ id: one, v: 1, at: new Date(now - 9e5 + i).toISOString(), lesson: one, scene: "akhir", kind: "passed" }))));
      localStorage.setItem("rpn.learn.place.v1", JSON.stringify([{ lesson: id, at, changed: new Date(now).toISOString() }]));
    }, { ids: all.map((one) => one.id), id, at: part - 1, size });
    const page = await context.newPage(), where = `${id} ${part} "${label}" ${width}x${left ?? height} ${size}`;
    await page.goto(`${url}/#/${id}`);
    const field = page.getByLabel(label);
    await field.waitFor();
    await page.evaluate(() => document.fonts.ready);
    await field.focus();
    const cursor = () => page.evaluate((pane) => {
      const one = document.activeElement, look = getComputedStyle(one), at = document.querySelector(pane).getBoundingClientRect(), dock = document.querySelector(".dock").getBoundingClientRect();
      const copy = one.closest(".editor")?.querySelector("pre");
      if (copy) {
        // The coloured text under the field has the same letters in the same places.
        const letter = document.createRange(), walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
        let left = one.selectionEnd, text = walk.nextNode();
        while (left >= text.length) { left -= text.length; text = walk.nextNode(); }
        letter.setStart(text, left);
        letter.setEnd(text, left + 1);
        const line = letter.getClientRects()[0];
        return line.top >= at.top - 2 && line.bottom <= Math.min(at.bottom, dock.height ? dock.top : innerHeight, innerHeight) + 2;
      }
      // The field grows with its text, so the end of the text is its last line.
      const bottom = one.getBoundingClientRect().bottom - parseFloat(look.paddingBottom) - parseFloat(look.borderBottomWidth), top = bottom - parseFloat(look.lineHeight);
      return top >= at.top - 2 && bottom <= Math.min(at.bottom, dock.top) + 2;
    }, pane);
    if (left) {
      await page.setViewportSize({ width, height: left });
      await settle(page);
      if (!(await cursor())) wrong.push(`${where}: the field is hidden once the keyboard opens`);
    }
    let hidden = 0;
    if (pane === ".sheet") {
      // Code is mended in the middle: down through every line, and then some more at the end.
      await field.evaluate((one) => one.setSelectionRange(0, 0));
      const lines = (await field.inputValue()).split("\n").length;
      for (let i = 1; i < lines; i++) { await page.keyboard.press("ArrowDown"); if (!(await cursor())) hidden++; }
      await page.keyboard.press("End");
      for (const letter of "\n<h2>Bawa</h2>\n<ul>\n  <li>Jaket\n<li>Senter") { await (letter === "\n" ? page.keyboard.press("Enter") : page.keyboard.type(letter)); if (!(await cursor())) hidden++; }
      if (hidden) wrong.push(`${where}: the cursor is hidden after ${hidden} keys`);
      await context.close();
      return;
    }
    await page.keyboard.press("Control+A");
    for (const letter of STORY) { await page.keyboard.type(letter); if (!(await cursor())) hidden++; }
    if (hidden) wrong.push(`${where}: the cursor is hidden after ${hidden} of ${STORY.length} letters`);
    await context.close();
  };
  try {
    // One browser with a few pages, because this laptop has run out of memory before.
    const views = board.flatMap((lesson) => sizesOf(lesson).map((size) => () => check(lesson, size)));
    const typed = board.flatMap(({ id }) => Object.entries(TYPED[id] ?? {}).flatMap(([part, fields]) => fields.flatMap(([label, pane]) => KEYBOARDS.map((one) => () => type(id, part, label, pane, one)))));
    const queue = [still, ...views, ...typed];
    await Promise.all(Array.from({ length: Math.min(PAGES, board.length + 1) }, async () => { for (let one; (one = queue.shift());) await one(); }));
  } finally { await browser.close(); }
  assert.deepEqual(wrong, []);
  console.log(`PASS ${seen} views of ${board.length} lesson${board.length > 1 ? "s" : ""} on the board`);
})().catch((error) => { console.error("FAIL", error.message); process.exitCode = 1; });
