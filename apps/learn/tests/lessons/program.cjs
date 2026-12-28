/** What a hand does in the programming lessons, as moves for their answer keys. The rest is in gerak.cjs. */
const assert = require("node:assert/strict");
const { press, pick, write, then } = require("./gerak.cjs");

/** Runs the program and waits for its last line. */
const run = async (page) => { await press("Jalankan")(page); await page.waitForFunction(() => ![...document.querySelectorAll(".dock button")].some((one) => one.textContent === "Lagi jalan")); };
/** A guess, and the reply once the program has run. */
const guess = (text) => async (page) => { await page.getByRole("button", { name: text, exact: true }).click(); await page.locator(".say[data-tone]").waitFor(); };
/** A line that is offered, and one that goes back out of the program. */
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
/** A whole program at once, also after it has run. */
const code = (file, text) => async (page) => { const again = page.getByRole("button", { name: "Ubah kode", exact: true }); if (await again.count()) await press("Ubah kode")(page); await write(file, text)(page); await run(page); };
/** Puts a program together with the buttons above the code, starting where the cursor is. Only names, numbers and texts are typed. A move, such as endOf, is made as it is. */
const pieces = (file, start, ...list) => async (page) => {
  const again = page.getByRole("button", { name: "Ubah kode", exact: true }), keys = page.getByRole("group", { name: "Potongan kode" });
  if (await again.count()) await press("Ubah kode")(page);
  await write(file, start)(page);
  await page.locator(".files textarea").blur();
  for (const one of list) {
    if (typeof one === "function") await one(page);
    else if (one.type) await page.keyboard.type(one.type);
    else await keys.getByRole("button", { name: one, exact: true }).click();
  }
  await run(page);
};
/** Moves the cursor of the code to the end of a line, counted from 1. */
const endOf = (row) => (page) => page.locator(".files textarea").evaluate((field, row) => { const at = field.value.split("\n").slice(0, row).join("\n").length; field.focus(); field.setSelectionRange(at, at); }, row);
/** What the reply has to say. */
const said = (text) => async (page) => { const reply = await page.locator(".say").textContent(); assert.ok(reply.includes(text), `The reply should say "${text}", it says "${reply}"`); };
/** Without the walk through the lines, for a row of wrong answers after the first one has shown it. */
const calm = (...moves) => async (page) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await then(...moves)(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
};
/** Writes one program after the other and hears what is wrong with each. */
const tried = (file, ...list) => calm(...list.map(([code, reply]) => then(write(file, code), run, said(reply), press("Ubah kode"))));

module.exports = { run, guess, line, back, code, pieces, endOf, said, calm, tried };
