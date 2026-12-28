/** The last exercise of Merge once passed when the learner's own branch had never been merged. */
import { beforeAll, expect, test } from "bun:test";
import type { ReactElement } from "react";
import type { World } from "../toys/git/repo";
import { run } from "../toys/git/run";
import type { Entry } from "../toys/git/useGit";
import { change } from "./resep";

type Exercise = { id: string; start: World; judge: (world: World, last: Entry | undefined, log: Entry[]) => { goals: [string, boolean][]; wrong?: unknown } };
let two: Exercise;
beforeAll(async () => {
  const none = () => {};
  Object.assign(globalThis, { location: { origin: "http://tes" }, addEventListener: none, document: { addEventListener: none, visibilityState: "hidden", documentElement: { dataset: {} } } });
  const { scenes } = await import("./merge");
  two = (scenes[5]!({ lesson: "merge", onNext: none } as never) as ReactElement<Exercise>).props;
});
/** A number sets the water in the folder, and anything else is a command. */
function after(...steps: (string | number)[]) {
  let world = two.start;
  const log: Entry[] = [];
  for (const step of steps) {
    if (typeof step === "number") { world = change(world, (text) => text.replace(/air \d+/, `air ${step}`)); continue; }
    const reply = run(world, "dini", step);
    world = reply.world;
    log.push({ who: "dini", line: step, out: reply.out, ok: reply.ok, note: reply.note });
  }
  const { goals, wrong } = two.judge(world, log.at(-1), log);
  return { passed: goals.every(([, met]) => met), wrong };
}
const SAVE = ["git add sup.txt", 'git commit -m "Ubah air"'], OWN = ["git switch -c coba-air", 3, ...SAVE, "git switch main"];

test("both branches have to reach main, not only their water and celery", () => {
  expect(two.id).toBe("dua-usul");
  expect(after(...OWN, "git merge coba-air", "git merge raka").passed).toBe(true);
  expect(after(...OWN, "git merge raka", "git merge coba-air").passed).toBe(true);
  const around = after(...OWN, 4, ...SAVE, "git merge raka");
  expect(around.passed).toBe(false);
  expect(around.wrong).toContain("bukan dari coba-air");
});
