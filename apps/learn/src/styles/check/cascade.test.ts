/** What the cascade check keeps for later has to be whole, or a gap would be handed on to every branch. */
import { expect, test } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const { keepWhole, load } = require("./cascade.cjs");
const { STATES, statesFor } = require("./states.cjs");
const { readsWhole } = require("../../../tests/lessons/common.cjs");

test("a build is asked for the lessons it has itself", () => {
  const list = fs.readFileSync(path.resolve(import.meta.dir, "../../lessons/index.ts"), "utf8"), last = [...list.matchAll(/\{ id: "([\w-]+)"/g)].at(-1)![1]!;
  const older = statesFor(list.replace(new RegExp(`\\n  \\{ id: "${last}"[\\s\\S]*?(?=\\n\\];)`), "")), ids = (states: { id: string }[]) => states.map((one) => one.id);
  const gone = ids(STATES).filter((id) => !ids(older.STATES).includes(id));
  // Nothing but the scenes of the lesson it does not have, and nobody is told that the lesson was finished.
  expect(gone.length).toBeGreaterThan(0);
  expect(gone.every((id) => id.startsWith(`${last}-`))).toBe(true);
  expect(ids(older.STATES).filter((id) => !ids(STATES).includes(id))).toEqual([]);
  expect(JSON.stringify(older.STATES.map((one: { saved?: unknown }) => one.saved))).not.toContain(`"${last}"`);
  expect(older.pick({ groups: [`lesson:${last}`] })).toEqual([]);
  // A list written in a way the reader does not know is not taken for a shorter one.
  expect([readsWhole(list), readsWhole(list.replace('code: "DASAR-01", mark:', 'code: "DASAR-01", tanda:'))]).toEqual([true, false]);
});

test("only a whole recording of the new build is kept, and one that is there is left alone", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rpn-rekam-")), file = path.join(dir, "a.json.gz"), made = { views: [{ id: "menu" }], failed: [] as string[] };
  expect(keepWhole(file, made, { groups: ["lesson:isi"] })).toBe(false);
  expect(keepWhole(file, made, { only: ["menu"] })).toBe(false);
  expect(keepWhole(file, { ...made, failed: ["pohon"] }, {})).toBe(false);
  expect(fs.existsSync(file)).toBe(false);
  expect(keepWhole(file, made, {})).toBe(true);
  expect(load(file)).toEqual(made);
  expect(keepWhole(file, { ...made, views: [] }, {})).toBe(false);
  expect(load(file).views.length).toBe(1);
  fs.rmSync(dir, { recursive: true });
});
