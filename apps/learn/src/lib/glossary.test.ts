/** What the glossary at #/kamus may name. Run with `bun test`. */
import { beforeAll, expect, test } from "bun:test";
import type { Entry } from "./journal";
import { terms } from "./istilah";

let glossaryOf: typeof import("./glossary").glossaryOf, lessons: typeof import("../lessons").lessons;
beforeAll(async () => {
  // The lessons draw themselves for a browser; only their list matters here.
  const none = () => {};
  Object.assign(globalThis, { location: { origin: "http://tes" }, addEventListener: none, document: { addEventListener: none, visibilityState: "hidden", documentElement: { dataset: {} } } });
  [{ glossaryOf }, { lessons }] = await Promise.all([import("./glossary"), import("../lessons")]);
});
const entry = (lesson: string, kind: Entry["kind"] = "passed"): Entry => ({ id: `${lesson}-${kind}`, v: 1, at: new Date().toISOString(), lesson, scene: "x", kind });
const named = (all: Entry[]) => glossaryOf(all).groups.map((group) => [group.id, group.words.map((word) => word.name)]);
const from = (...ids: string[]) => Object.keys(terms).filter((name) => ids.includes(terms[name]!.from.split("/")[0]!));

test("the glossary names no word of a lesson that is not mastered, and every word has a lesson on the map", () => {
  const total = Object.keys(terms).length;
  expect(glossaryOf([])).toEqual({ groups: [], hidden: total });
  // An exam covers its lessons. One that was only started counts for nothing, and the map decides the order.
  const some = [entry("ujian-tampilan"), entry("memori"), entry("ramai", "guess")];
  expect(named(some)).toEqual([["mesin", from("memori")], ["tampilan", [...from("jarak"), ...from("layar")]]]);
  expect(glossaryOf(some).hidden).toBe(total - from("memori", "jarak", "layar").length);
  const every = lessons.map(({ id }) => entry(id));
  expect(named(every).flatMap(([, names]) => names).sort()).toEqual(Object.keys(terms).sort());
  expect(glossaryOf(every).hidden).toBe(0);
});
