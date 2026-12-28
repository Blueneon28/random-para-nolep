import { afterAll, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { newWorld, put, type World, withHub } from "./repo";
import { run } from "./run";

/* The same commands go to this Git and to the real one, in a folder of its own that knows nothing of anyone's settings. */
const made: string[] = [];
afterAll(() => made.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function pair(...people: string[]) {
  const root = mkdtempSync(join(tmpdir(), "rpn-git-")), url = join(root, "moci.git");
  made.push(root);
  const at: Record<string, string> = Object.fromEntries(people.map((who) => [who, join(root, who, "proyek")]));
  let world: World = withHub(newWorld(Object.fromEntries(people.map((who) => [who, { path: at[who]! }]))), url), last = "";
  const real = (line: string, cwd: string, who: string) => {
    const mail = `${who}@rumah.example`, name = who[0]!.toUpperCase() + who.slice(1), date = `${world.clock} +0700`;
    const { stdout, stderr, exitCode } = Bun.spawnSync(["sh", "-c", line], { cwd, env: {
      PATH: process.env.PATH!, HOME: root, LC_ALL: "C", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_SYSTEM: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_CEILING_DIRECTORIES: root, GIT_EDITOR: "true",
      GIT_CONFIG_COUNT: "2", GIT_CONFIG_KEY_0: "init.defaultBranch", GIT_CONFIG_VALUE_0: "main", GIT_CONFIG_KEY_1: "diff.renames", GIT_CONFIG_VALUE_1: "false",
      GIT_AUTHOR_NAME: name, GIT_AUTHOR_EMAIL: mail, GIT_AUTHOR_DATE: date, GIT_COMMITTER_NAME: name, GIT_COMMITTER_EMAIL: mail, GIT_COMMITTER_DATE: date } });
    return { out: stdout.toString().replace(/\n$/, ""), err: stderr.toString().replace(/\n$/, ""), ok: !exitCode };
  };
  people.forEach((who) => mkdirSync(at[who]!, { recursive: true }));
  real(`git init -q --bare ${url}`, root, people[0]!);
  const folder = (dir: string) => Object.fromEntries(readdirSync(dir).filter((file) => file !== ".git").sort().map((file) => [file, readFileSync(join(dir, file), "utf8")]));
  return {
    url,
    get world() { return world; },
    /** Whether both did the same, and what was said if not. */
    git(who: string, line: string) {
      const cloning = line.startsWith("git clone "), theirs = real(line.replace(/^git log/, "git log --decorate"), cloning ? join(root, who) : at[who]!, who), mine = run(world, who, line);
      if (cloning && mine.ok) at[who] = mine.world.desks[who]!.path;
      world = mine.world;
      last += `\n${who}$ ${line}`;
      // Two streams reach a terminal in an order the pipes do not keep, so then only the lines are compared.
      const mixed = theirs.out && theirs.err, order = (text: string) => (mixed ? text.split("\n").sort().join("\n") : text);
      expect({ last, ok: mine.ok, out: order(mine.out), files: world.desks[who]!.files }).toEqual({ last, ok: theirs.ok, out: order([theirs.err, theirs.out].filter(Boolean).join("\n")), files: folder(at[who]!) });
      expect(mine.note).not.toBe("");
      return mine;
    },
    write(who: string, file: string, text: string | null) {
      world = put(world, who, file, text);
      last += `\n${who}: ${file} = ${JSON.stringify(text)}`;
      if (text === null) rmSync(join(at[who]!, file), { force: true }); else writeFileSync(join(at[who]!, file), world.desks[who]!.files[file]!);
    },
  };
}
const numbers = "satu\ndua\ntiga\nempat\nlima\nenam\ntujuh\ndelapan\nsembilan\n";
const swap = (text: string, ...pairs: [string, string][]) => pairs.reduce((now, [a, b]) => now.replace(a, b), text);

test("saving versions and getting them back answers as real Git does", () => {
  const { git, write } = pair("dini"), d = (line: string) => git("dini", line);
  d("git status"); d("git init"); d("git init"); d("git status"); d("git log"); d("git branch"); d("git branch coba"); d("git diff"); d("git restore --staged a.txt"); d('git commit -m "x"');
  write("dini", "a.txt", numbers); d('git commit -m "x"'); d("git add zz"); d("git add"); d("git add a.txt"); d("git status"); d("git restore --staged a.txt"); d('git commit -m "Daftar angka"'); d("git status"); d('git commit -m "lagi"');
  write("dini", "a.txt", swap(numbers, ["dua", "DUA"])); write("dini", "b.txt", "baru"); d("git status"); d("git diff"); d("git diff a.txt"); d('git commit -m "lagi"'); d("git add ."); d("git diff"); d("git diff --staged"); d("git status");
  write("dini", "a.txt", swap(numbers, ["dua", "DUA"], ["sembilan", "SEMBILAN"])); d("git status"); d("git diff"); d("git diff HEAD"); d("git restore --staged b.txt"); d('git commit -m "Dua jadi besar"'); d("git log --oneline"); d("git log");
  d("git restore a.txt"); d("git restore --source=HEAD~1 a.txt"); d("git status"); d("git diff"); d("git restore ."); d("git restore zz"); d("git restore b.txt"); d("git restore"); d("git restore --source=abc1234 a.txt"); d("git diff HEAD~1 HEAD"); d("git diff zzz"); d("git log zzz");
  write("dini", "a.txt", null); d("git status"); d("git diff"); d("git add a.txt"); d("git status"); d('git commit -m "Hapus"'); d("git restore --source=HEAD~1 a.txt"); d("git status"); d("git add -A"); d('git commit -m satu dua'); d('git commit -m ""'); d('git commit -m "Balik"'); d("git commit -m"); d("git log --oneline");
  d("git comit"); d("git brnach"); d("git stats");
});
test("branches, merges and conflicts end the same way", () => {
  const { git, write, world: _ } = pair("dini"), d = (line: string) => git("dini", line), w = (file: string, text: string | null) => write("dini", file, text);
  d("git init"); w("a.txt", numbers); d("git add ."); d('git commit -m "Awal"'); d("git branch topi"); d("git branch"); d("git branch topi"); d('git branch "topi baru"'); d("git switch zz"); d("git switch"); d("git switch main"); d("git switch -c"); d("git switch -c main"); d("git switch HEAD"); d("git merge zz"); d("git merge --abort");
  d("git switch topi"); w("a.txt", swap(numbers, ["dua", "topi"])); d("git switch main"); d("git switch topi"); d("git add ."); d('git commit -m "Topi"'); w("b.txt", "baru"); d("git add ."); d("git switch main"); d("git switch topi"); d('git commit -m "File baru"'); d("git switch main");
  w("a.txt", swap(numbers, ["dua", "lain"])); d("git switch topi"); d("git merge topi"); d("git add ."); d("git switch topi"); d("git merge topi"); d("git restore --staged ."); d("git restore ."); w("b.txt", "asing"); d("git switch topi"); d("git merge topi"); w("b.txt", null);
  d("git merge topi"); d("git merge topi"); d("git log --oneline");
  // Two lines that touch different places.
  d("git switch -c kaki"); w("a.txt", swap(numbers, ["dua", "topi"], ["sembilan", "kaki"])); d("git add ."); d('git commit -m "Kaki"'); d("git switch main"); w("a.txt", swap(numbers, ["dua", "topi"], ["satu", "kepala"])); d("git add ."); d('git commit -m "Kepala"');
  w("a.txt", numbers); d("git merge kaki"); d("git add ."); d("git merge kaki"); d("git restore --staged ."); d("git restore ."); w("c.txt", "ikut"); d("git merge kaki"); d("git log"); d("git log --oneline"); w("c.txt", null);
  // The same place, twice.
  const now = _.desks.dini!.files["a.txt"] ?? numbers;
  d("git switch -c merah"); w("a.txt", swap(now, ["dua", "merah"], ["topi", "merah"])); d("git add ."); d('git commit -m "Merah"'); d("git switch main"); w("a.txt", swap(now, ["dua", "biru"], ["topi", "biru"])); d("git add ."); d('git commit -m "Biru"');
  d("git merge merah"); d("git status"); d("git branch"); d('git commit -m "x"'); d("git switch merah"); d("git merge merah"); d("git restore a.txt"); d("git merge --abort"); d("git status"); d("git merge merah");
  w("a.txt", swap(now, ["dua", "ungu"], ["topi", "ungu"])); d("git status"); d("git add a.txt"); d("git status"); d("git merge merah"); d("git switch merah"); d('git commit -m "Merah dan biru jadi ungu"'); d("git status"); d("git log --oneline"); d("git switch merah"); d("git merge main");
  // One side threw the file away, and both made the same new one.
  d("git switch -c buang"); w("a.txt", null); w("c.txt", "dari buang"); d("git add ."); d('git commit -m "Buang"'); d("git switch main"); w("a.txt", numbers); w("c.txt", "dari main"); d("git add ."); d('git commit -m "Ubah"'); d("git merge buang"); d("git status"); d("git add ."); d("git status"); d('git commit -m "Tetap ada"');
});
test("sharing through a second repo goes the same way", () => {
  const { git, write, url } = pair("dini", "raka"), d = (line: string) => git("dini", line), r = (line: string) => git("raka", line);
  d("git init"); d("git push"); d("git pull"); d("git push origin main"); d("git remote"); write("dini", "a.txt", numbers); d("git add ."); d('git commit -m "Awal"'); d(`git remote add origin ${url}`); d(`git remote add origin ${url}`); d("git remote -v"); d("git push"); d("git push origin zz"); d("git push -u origin main"); d("git status"); d("git push"); d("git log --oneline");
  r(`git clone ${url}x`); r(`git clone ${url}`); r("git status"); r("git log --oneline"); write("raka", "a.txt", swap(numbers, ["dua", "raka"])); r("git add ."); r("git status"); r('git commit -m "Raka"'); r("git status"); r("git push");
  d("git pull origin zz"); write("dini", "a.txt", swap(numbers, ["tiga", "dini"])); d("git pull"); d("git restore ."); d("git pull"); d("git pull"); d("git switch -c topi"); d("git push"); d("git pull"); write("dini", "b.txt", "topi"); d("git add ."); d('git commit -m "Topi"'); d("git push -u origin topi"); d("git status"); d("git switch main"); d("git merge topi"); d("git push");
  write("raka", "c.txt", "raka"); r("git add ."); r('git commit -m "C"'); r("git push"); r("git pull"); r("git status"); r("git push"); r("git switch main"); r("git pull --no-rebase"); r("git log"); r("git push"); r("git switch topi"); r("git branch"); r("git switch origin/main"); r("git switch main"); r("git push origin topi");
  // The same line on both sides, met while pulling.
  write("raka", "a.txt", "raka"); r("git add ."); r('git commit -m "Pendek"'); r("git push"); write("dini", "a.txt", "dini"); d("git add ."); d('git commit -m "Pendek juga"'); d("git push"); d("git pull --no-rebase"); d("git status"); d("git pull"); write("dini", "a.txt", "dini dan raka"); d("git add ."); d("git status"); d("git pull"); d('git commit -m "Dua-duanya"'); d("git status"); d("git push"); r("git pull origin main"); r("git log --oneline");
});

/** The same draws every time, so a failure can be played again. */
const dice = (seed: number) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
test("commands in any order leave both in the same place", () => {
  // SEEDS=7-120 draws other ones, for after a change in here.
  const [first, last] = (process.env.SEEDS ?? "1-6").split("-").map(Number) as [number, number];
  for (let seed = first; seed <= last; seed++) {
    const { git, write, url, ...now } = pair("dini", "raka"), roll = dice(seed * 7919), one = <T,>(all: T[]) => all[Math.floor(roll() * all.length)]!;
    git("dini", "git init"); write("dini", "a.txt", numbers.replace(/^/gm, "a ").replace(/a $/, "")); write("dini", "b.txt", numbers.replace(/^/gm, "b ").replace(/b $/, "")); git("dini", "git add ."); git("dini", 'git commit -m "Awal"'); git("dini", `git remote add origin ${url}`); git("dini", "git push -u origin main"); git("raka", `git clone ${url}`);
    for (let i = 0; i < 45; i++) {
      const who = one(["dini", "dini", "raka"]), file = one(["a.txt", "a.txt", "b.txt", "c.txt"]), name = one(["main", "topi", "kaki"]);
      // Each file has words of its own: Git takes a file that looks like a deleted one for the same file with a new name.
      const text = numbers.trim().split("\n").map((line) => `${file[0]} ${line}`).flatMap((line, at) => (roll() < 0.12 ? [`${line} ${who} ${i}`] : roll() < 0.04 ? [] : roll() < 0.05 ? [line, `sisipan ${i} ${at}`] : [line])).join("\n");
      const does = one<() => unknown>([
        () => write(who, file, roll() < 0.08 ? null : text), () => write(who, file, text), () => write(who, file, text), () => git(who, "git add ."), () => git(who, "git add ."), () => git(who, `git commit -m "Langkah ${i}"`), () => git(who, `git commit -m "Langkah ${i}"`), () => git(who, "git status"), () => git(who, "git switch " + name),
        () => git(who, `git switch -c ${name}`), () => git(who, `git merge ${name}`), () => git(who, `git merge ${name}`), () => git(who, `git restore ${one([".", file, `--staged ${file}`, `--source=HEAD~1 ${file}`])}`), () => git(who, `git log${one(["", " --oneline"])}`), () => git(who, "git push"), () => git(who, `git push -u origin ${name}`),
        () => git(who, `git pull${one(["", " --no-rebase", ` origin ${name}`])}`), () => git(who, "git diff --staged"), () => git(who, "git branch"), () => git(who, "git merge --abort"),
      ]);
      // The one answer this Git does not give: a diff in the middle of a conflict.
      if (!(Object.keys(now.world.desks[who]!.repo?.merging?.clash ?? {}).length && does.toString().includes("diff"))) does();
    }
  }
}, 60000);

test("what cannot be done yet says what to do, without a made-up answer", () => {
  const start = newWorld({ dini: { files: { "a.txt": "satu" } } }), said = (line: string, world = start) => { const { ok, out, note } = run(world, "dini", line); return [ok, out, note]; };
  expect(said("git add a.txt")).toEqual([false, "fatal: not a git repository (or any of the parent directories): .git", "Folder ini belum jadi repo. Jalankan git init dulu."]);
  expect(said("status")).toEqual([false, "bash: status: command not found", "Awali dengan git, jadi git status."]);
  expect(said("git stash")).toEqual([false, "", "git stash ada di Git asli, tapi belum dipakai di latihan ini."]);
  expect(said('git commit -m "belum')).toEqual([false, "", "Tanda kutipnya belum ditutup."]);
  expect(said("git")[2]).toBe("Sesudah git harus ada perintahnya, misalnya git status.");
});
