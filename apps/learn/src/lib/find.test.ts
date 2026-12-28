import { expect, test } from "bun:test";
import { find } from "./find";
import { treeOf } from "./tree";

const trunks = treeOf([]), names = (typed: string) => find(trunks, typed).map(({ skill }) => skill.label ?? skill.name);

test("a skill is found by its name first, then by a word it teaches, its place and its question", () => {
  expect(names("")).toEqual([]);
  expect(find(trunks, "heap")[0]!.skill.lesson?.id).toBe("heap");
  expect(names("  BRANCH ")[0]).toBe("Branch");
  // Two words may each come from somewhere else.
  expect(names("git konflik")).toEqual(["Konflik"]);
  // A part brings everything in it.
  expect(names("algoritma")).toEqual(expect.arrayContaining(["Memecah masalah", "Mencari", "Mengurutkan", "Menghitung langkah"]));
  // Someone who already knows the word finds the lesson, though the map does not say it yet.
  const cookie = find(trunks, "cookie")[0]!;
  expect([cookie.skill.lesson?.id, cookie.word]).toEqual(["ingat", "cookie"]);
  expect(names("zzz")).toEqual([]);
});
