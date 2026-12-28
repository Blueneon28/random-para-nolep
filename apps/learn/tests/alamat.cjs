/** The addresses of the app, from src/lib/route.ts itself. `to("penjawab")` is "/materi/server". */
const fs = require("node:fs"), path = require("node:path"), { stripTypeScriptTypes } = require("node:module");
const read = (name) => stripTypeScriptTypes(fs.readFileSync(path.join(__dirname, "../src/lib", name), "utf8")).replace(/^import .*$/gm, "").replace(/^export /gm, "");
const { to } = new Function(`${read("slugs.ts")}\n${read("route.ts")}\nreturn { to };`)();
module.exports = { to };
