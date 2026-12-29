import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement, type ReactElement } from "react";
import { briefings } from "./lessons/briefing";
import { cases as examCases, exams } from "./lessons/kasus-ujian";
import { tasks } from "./lessons/proyek";
import { enBriefings, enExams, enLessons, enStages, enTasks } from "./lib/en/meta";
import { MARK, terms } from "./lib/istilah";
import { enTerms } from "./lib/istilah-en";
import { getLang, type Pack, registerPack, setLang, tx, txNode } from "./lib/lang";

const SRC = resolve(import.meta.dir);
const indexSource = readFileSync(resolve(SRC, "lessons/index.ts"), "utf8");

function readLessons() {
  const out: { id: string; hasTease: boolean; hasCan: boolean; stages: string[] }[] = [];
  const stageConst = new Map<string, string[]>();
  for (const m of indexSource.matchAll(/const (\w+)\s*=\s*\[([^\]]+)\];/g)) {
    stageConst.set(m[1]!, [...m[2]!.matchAll(/"([^"]+)"/g)].map((x) => x[1]!));
  }
  for (const chunk of indexSource.split('  { id: "').slice(1)) {
    const id = chunk.split('"', 1)[0]!;
    const hasTease = /\btease:\s*"/.test(chunk);
    const hasCan = /\bcan:\s*"/.test(chunk);
    let stages: string[] = [];
    const inlineStages = chunk.match(/stages:\s*\[([^\]]+)\]/);
    const refStages = chunk.match(/stages:\s*(\w+)/);
    if (inlineStages) stages = [...inlineStages[1]!.matchAll(/"([^"]+)"/g)].map((x) => x[1]!);
    else if (refStages && stageConst.has(refStages[1]!)) stages = stageConst.get(refStages[1]!)!;
    out.push({ id, hasTease, hasCan, stages });
  }
  return out;
}

const lessonList = readLessons();

describe("bilingual i18n coverage", () => {
  test("every lesson has English metadata and a pack file", async () => {
    expect(lessonList.length).toBeGreaterThanOrEqual(88);
    const missingMeta: string[] = [];
    const missingPack: string[] = [];
    const emptyPack: string[] = [];

    for (const lesson of lessonList) {
      const meta = enLessons[lesson.id];
      if (!meta?.name || !meta?.about) missingMeta.push(lesson.id);
      if (lesson.hasTease && !meta?.tease) missingMeta.push(`${lesson.id}.tease`);
      if (lesson.hasCan && !meta?.can) missingMeta.push(`${lesson.id}.can`);

      const lessonPath = resolve(SRC, `lib/en/lessons/${lesson.id}.ts`);
      const comicPath = resolve(SRC, `lib/en/comic/${lesson.id}.ts`);
      const file = existsSync(lessonPath) ? lessonPath : existsSync(comicPath) ? comicPath : undefined;
      if (!file) {
        missingPack.push(lesson.id);
      } else {
        const mod = (await import(file)) as { default?: Pack };
        const count = Object.keys(mod.default?.exact ?? {}).length + (mod.default?.patterns?.length ?? 0);
        if (count === 0) emptyPack.push(lesson.id);
      }
    }

    expect(missingMeta).toEqual([]);
    expect(missingPack).toEqual([]);
    expect(emptyPack).toEqual([]);
  });

  test("every plain sentence in a lesson has English copy", async () => {
    // Read from the source, so only sentences written whole are seen. One put together with ${} is not.
    const text = String.raw`"(?:[^"\\\n]|\\.)*"`, fields = "ask|todo|title|text|no|good|yes|rule|why|found|says|more|task|hint|thought|truth|line|done|say|label|note";
    const finds = [
      new RegExp(String.raw`\b(?:${fields})(?:=|: )(${text})(?! \+)`, "g"),
      // What was believed, and what turned out: [wrong, right].
      new RegExp(String.raw`(?:belief: |\[string, string\] = |const \w+ = )\[(${text}), (${text})\]`, "g"),
      new RegExp(String.raw`(?:thought|truth): [^\n]*? \? (${text}) : (${text})`, "g"),
    ];
    // Shown as they are: output of a program, lines of code and of the files in the Git lessons.
    const asIs = /;$|; \}$|^true false$|^\+?air \d+ liter$|^salam is not|^(?:Buka toko|beras, telur|Halo, Dini!)$/;
    const packOf = async (path: string) => ((await import(resolve(SRC, path))) as { default: Pack }).default;
    const shared = await packOf("lib/en/global.ts"), missing: string[] = [];
    for (const dir of ["lessons", "comic/dasar"]) {
      for (const file of readdirSync(resolve(SRC, dir)).filter((name) => name.endsWith(".tsx"))) {
        const base = file.slice(0, -4).replace(/^teori-/, "");
        const lesson = lessonList.map((one) => one.id).filter((id) => base === id || base.startsWith(`${id}-`)).sort((a, b) => b.length - a.length)[0];
        if (!lesson) continue;
        const own = await packOf(existsSync(resolve(SRC, `lib/en/lessons/${lesson}.ts`)) ? `lib/en/lessons/${lesson}.ts` : `lib/en/comic/${lesson}.ts`);
        const source = readFileSync(resolve(SRC, dir, file), "utf8");
        for (const find of finds) for (const [, ...strings] of source.matchAll(find)) for (const raw of strings) {
          const said = raw!.slice(1, -1).replace(/\\(.)/g, "$1");
          if (said.startsWith(" ") || !/[a-z]{3}.* .*[a-z]{2}/i.test(said) || asIs.test(said)) continue;
          if (![own, shared].some((pack) => said in pack.exact || said.trim() in pack.exact || pack.patterns?.some(([pattern]) => pattern.test(said)))) missing.push(`${dir}/${file}: ${said}`);
        }
      }
    }
    expect([...new Set(missing)]).toEqual([]);
  });

  test("every lesson stage has an English label", () => {
    const missing: string[] = [];
    for (const lesson of lessonList) {
      for (const stage of lesson.stages) {
        if (!enStages[stage] && !missing.includes(stage)) missing.push(stage);
      }
    }
    expect(missing).toEqual([]);
  });

  test("every briefing has an English translation with matching read lines", () => {
    const missing: string[] = [];
    for (const [id, brief] of Object.entries(briefings)) {
      const en = enBriefings[id];
      if (!en || !en.why || !en.how || (en.read?.length ?? 0) !== (brief.read?.length ?? 0)) missing.push(id);
    }
    expect(missing).toEqual([]);
  });

  test("every technical term in istilah.ts has an English entry", () => {
    const missing = Object.keys(terms).filter((key) => !enTerms[key]?.means);
    expect(missing).toEqual([]);
  });

  test("every exam, exam case, and project task has English copy", async () => {
    const missingExams = Object.keys(exams).filter((id) => !enExams[id]);
    expect(missingExams).toEqual([]);

    const ujian = (await import(resolve(SRC, "lib/en/lessons/ujian.ts"))).default as Pack;
    const missingCases: string[] = [];
    for (const one of examCases) {
      if (!ujian.exact[one.symptom]) missingCases.push(`${one.id}:symptom`);
      if (!ujian.exact[one.truth]) missingCases.push(`${one.id}:truth`);
      if (one.given && !ujian.exact[one.given]) missingCases.push(`${one.id}:given`);
    }
    expect(missingCases).toEqual([]);

    const missingTasks = Object.entries(tasks)
      .filter(([id, task]) => !enTasks[id] || enTasks[id]!.checks.length !== task.checks.length)
      .map(([id]) => id);
    expect(missingTasks).toEqual([]);
  });

  test("every [term] marker inside English packs resolves in istilah.ts", async () => {
    const broken: string[] = [];
    for (const lesson of lessonList) {
      const lessonPath = resolve(SRC, `lib/en/lessons/${lesson.id}.ts`);
      const comicPath = resolve(SRC, `lib/en/comic/${lesson.id}.ts`);
      const file = existsSync(lessonPath) ? lessonPath : existsSync(comicPath) ? comicPath : undefined;
      if (!file) continue;
      const mod = (await import(file)) as { default?: Pack };
      for (const [k, v] of Object.entries(mod.default?.exact ?? {})) {
        if (!MARK.test(k)) continue;
        const pieces = v.split(MARK);
        for (let i = 1; i < pieces.length; i += 2) {
          const term = pieces[i]!;
          if (!terms[term.toLowerCase()]) broken.push(`${lesson.id}: [${term}] in "${v}"`);
        }
      }
    }
    expect(broken).toEqual([]);
  });

  test("tx translates exact strings and patterns in EN and leaves ID unchanged", () => {
    const prev = getLang();
    try {
      registerPack("_test", {
        exact: { "Halo dunia": "Hello world" },
        patterns: [[/^Langkah (\d+)$/, "Step $1"]],
      });
      setLang("id");
      expect(tx("Halo dunia", "_test")).toBe("Halo dunia");
      expect(tx("Langkah 3", "_test")).toBe("Langkah 3");
      setLang("en");
      expect(tx("Halo dunia", "_test")).toBe("Hello world");
      expect(tx("  Halo dunia  ", "_test")).toBe("  Hello world  ");
      expect(tx("Langkah 3", "_test")).toBe("Step 3");
      // Another key would start an exercise over when the language changes, and what was typed would be gone.
      const [said, box] = (txNode(createElement("div", null, "Halo dunia", createElement("input")), "_test") as ReactElement<{ children: [string, ReactElement] }>).props.children;
      expect([said, box.key]).toEqual(["Hello world", null]);
    } finally {
      setLang(prev);
    }
  });
});
