#!/usr/bin/env node
/**
 * Plays comics in one browser, four at a time, each in a window of its own. Measured with 48 of them: 29 seconds and
 * 1,059 MB in one place of the queue, where a browser each took 131 seconds and 557 MB a place.
 *   node tests/komik.cjs --url http://127.0.0.1:4651 [--only wifi,byte] [--lanes 4]
 *   DASAR_PORT=4651 node tests/komik/wifi.cjs    one comic by itself
 */
const fs = require("node:fs"), path = require("node:path");
const { safeUrl, runTests } = require("./browser.cjs");
const dasar = require("./main-dasar.cjs");

const args = process.argv.slice(2), option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const folder = path.join(__dirname, "komik"), every = fs.readdirSync(folder).filter((name) => name.endsWith(".cjs")).map((name) => name.slice(0, -4)).sort();

async function main() {
  if (!option("--url")) throw new Error("Pakai --url <server tes>, misalnya http://127.0.0.1:4651");
  const origin = new URL(safeUrl(option("--url"))).origin, ids = option("--only")?.split(",").filter(Boolean) ?? every;
  // A name that fits no comic is a mistake, not a pass.
  const unknown = ids.filter((id) => !every.includes(id));
  if (unknown.length || !ids.length) throw new Error(`Nggak ada tes komik untuk: ${unknown.join(", ") || "(kosong)"}. Yang ada di tests/komik/: ${every.join(", ")}`);
  const plays = (dasar.together = new Map());
  for (const id of ids) {
    require(`./komik/${id}.cjs`);
    if (!plays.has(id)) throw new Error(`tests/komik/${id}.cjs nggak memainkan "${id}" lewat main-dasar.cjs`);
  }
  await runTests(Object.fromEntries(ids.map((id) => [id, (browser) => plays.get(id)(browser, origin)])), "", Number(option("--lanes") ?? 4));
}

main().catch((error) => { console.error(`GAGAL ${error.message}`); process.exitCode = 1; });
