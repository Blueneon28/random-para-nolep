/** Moves for a lesson with a Git terminal, to put in an answer key. */
const assert = require("node:assert/strict");
const { press } = require("./gerak.cjs");

/** A whole command, typed as on a laptop, and run. */
const command = (text) => async (page) => { await page.getByLabel("Perintahmu").fill(text); await press("Jalankan")(page); };
/** Put together from the buttons. They must not open the keyboard of a phone. */
const pieces = (...list) => async (page) => {
  const keys = page.getByRole("group", { name: "Potongan perintah" });
  for (const one of list) await (page.touch ? keys.getByRole("button", { name: one, exact: true }).tap() : keys.getByRole("button", { name: one, exact: true }).click());
  assert.notEqual(await page.evaluate(() => document.activeElement?.tagName), "INPUT", "a piece of a command opened the keyboard");
};
/** On a phone the line to write on can be below the screen. Then the main button leads there, and is never dead. */
const toPrompt = async (page) => {
  await press("Tulis perintah")(page);
  await page.waitForFunction(() => {
    const line = document.querySelector("[data-prompt]").getBoundingClientRect(), pieces = document.querySelector("[data-pieces]").getBoundingClientRect();
    return line.top >= document.querySelector(".bar").getBoundingClientRect().bottom - 1 && pieces.bottom <= document.querySelector(".moves").getBoundingClientRect().top + 1;
  }, null, { timeout: 3000 }).catch(() => assert.fail("the line to write on and its pieces are not in sight"));
};
/** The same for a file with two versions in it. */
const toFile = (name) => async (page) => {
  await press(`Bereskan ${name}`)(page);
  await page.waitForFunction(() => { const at = document.querySelector("[data-torn]").getBoundingClientRect(); return at.top >= document.querySelector(".bar").getBoundingClientRect().bottom - 1 && at.bottom < document.querySelector(".moves").getBoundingClientRect().top; }, null, { timeout: 3000 }).catch(() => assert.fail("the lines to clear are not in sight"));
};
/** The same for a button on the site that can be pressed now. Where it is on the screen already, nothing has to lead there. */
const toSite = async (page) => {
  await page.waitForTimeout(600);
  if (await page.getByRole("button", { name: "Lihat GitHub", exact: true }).count()) await press("Lihat GitHub")(page);
  await page.waitForFunction(() => { const at = document.querySelector("[data-offer]").getBoundingClientRect(); return at.top >= document.querySelector(".bar").getBoundingClientRect().bottom - 1 && at.bottom <= document.querySelector(".moves").getBoundingClientRect().top + 1; }, null, { timeout: 3000 }).catch(() => assert.fail("the button on the site is not in sight"));
};
/** Runs a list of commands and waits for the last one. */
const script = async (page) => { await press("Jalankan")(page); await page.waitForFunction(() => ![...document.querySelectorAll(".dock button")].some((one) => one.textContent === "Lagi jalan")); };
/** The last answer says this. It can be read without scrolling, and so can the Indonesian line under it. */
const inSight = (words) => async (page) => {
  await page.waitForFunction((words) => [...document.querySelectorAll("[data-machine], [data-note]")].some((one) => one.textContent.includes(words)), words);
  await page.waitForFunction(() => {
    const at = document.querySelector("[data-machine]").getBoundingClientRect(), roof = document.querySelector(".bar").getBoundingClientRect().bottom, floor = innerWidth < 700 ? document.querySelector(".moves").getBoundingClientRect().top : innerHeight;
    const note = document.querySelector("[data-note]").getBoundingClientRect();
    if (note.bottom > floor + 1 && at.top > roof + 12) return false;
    return at.top >= roof - 1 && (at.bottom <= floor + 1 || at.top <= roof + 12);
  }, null, { timeout: 3000 }).catch(() => assert.fail(`the answer with "${words}" is out of sight`));
};
module.exports = { command, pieces, toPrompt, toFile, toSite, script, inSight };
