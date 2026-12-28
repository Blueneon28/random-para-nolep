import { commitId, type Files, type Written } from "./ids";

export type { Files } from "./ids";
export type Commit = Written & { id: string };
type Commits = Record<string, Commit>;
/** Why a file waits for someone to choose. These are Git's own words. */
export type Clash = "both modified" | "both added" | "deleted by them" | "deleted by us";
export type Repo = {
  commits: Commits;
  branches: Record<string, string>;
  /** The branch someone stands on. Before the first commit it has no entry in `branches` yet. */
  head: string;
  /** What the next commit will hold: every file, not only the changed ones. */
  index: Files;
  /** A merge that stopped halfway. */
  merging?: { id: string; clash: Record<string, Clash> };
  /** Where this repo sends to and gets from, and what it last saw there. */
  origin?: { url: string; branches: Record<string, string>; /** Which branch the other side opens with. Only a clone knows. */ head?: string };
  /** Branches that know which one on the other side they belong to. */
  tracks: string[];
};
/** One person at one folder. Without `repo` it is a folder like any other. */
export type Desk = { name: string; mail: string; path: string; files: Files; repo?: Repo };
/** A repo without a folder, the way GitHub keeps it. */
export type Hub = { commits: Commits; branches: Record<string, string>; head: string };
/** A pull request: one branch that someone would like in main. `merged` is the commit that took it in. */
export type Proposal = { number: number; title: string; from: string; merged?: string };
export type World = { desks: Record<string, Desk>; hubs: Record<string, Hub>; /** Proposals on the site, which Git itself knows nothing about. */ asks?: Proposal[]; /** Seconds, for the dates in the history. Each command takes a minute. */ clock: number };

/** Monday 28 December 2026, nine in the morning in Jakarta. */
const MORNING = 1798423200;
export const newWorld = (desks: Record<string, Partial<Desk>>, clock = MORNING): World => ({
  desks: Object.fromEntries(Object.entries(desks).map(([who, desk]) => {
    const name = who[0]!.toUpperCase() + who.slice(1), { files = {}, ...own } = desk;
    return [who, { name, mail: `${who}@rumah.example`, path: `/home/${who}/proyek`, ...own, files: Object.fromEntries(Object.entries(files).map(([file, text]) => [file, whole(text)])) }];
  })),
  hubs: {}, clock,
});
/** Every line is closed, the way an editor for code saves it. */
const whole = (text: string) => (!text || text.endsWith("\n") ? text : `${text}\n`);

export const withDesk = (world: World, who: string, desk: Desk): World => ({ ...world, desks: { ...world.desks, [who]: desk } });
/** Someone writes a file, or throws it away with `null`. Folders inside the folder are left out on purpose. */
export function put(world: World, who: string, file: string, text: string | null): World {
  if (file.includes("/")) throw new Error(`Repo latihan cuma mengenal file langsung di foldernya: ${file}`);
  const desk = world.desks[who]!, { [file]: _, ...rest } = desk.files;
  return withDesk(world, who, { ...desk, files: text === null ? rest : { ...rest, [file]: whole(text) } });
}
/** An empty repo on the other side. */
export const withHub = (world: World, url: string): World => ({ ...world, hubs: { ...world.hubs, [url]: { commits: {}, branches: {}, head: "main" } } });

export const short = (id: string) => id.slice(0, 7);
export const tip = (repo: Repo) => repo.branches[repo.head];
export const filesAt = (repo: { commits: Commits }, id?: string): Files => (id ? repo.commits[id]!.files : {});
export const written = (one: Written): Commit => ({ ...one, id: commitId(one) });

/** A commit with everything before it, itself included. */
export function before(commits: Commits, id?: string) {
  const seen = new Set<string>(), wait = id ? [id] : [];
  while (wait.length) { const one = wait.pop()!; if (!seen.has(one)) { seen.add(one); wait.push(...commits[one]!.parents); } }
  return seen;
}
/** The history as `git log` lists it: newest first. */
export const history = (commits: Commits, id?: string) => [...before(commits, id)].map((one) => commits[one]!).sort((a, b) => b.at - a.at);
/** The last commit two lines have in common. */
export function meeting(commits: Commits, a: string, b: string) {
  const mine = before(commits, a);
  return history(commits, b).find(({ id }) => mine.has(id))?.id;
}
/** Everything needed to have these commits, taken from someone who has them. */
export const taken = (mine: Commits, from: Commits, ids: string[]): Commits => ({ ...mine, ...Object.fromEntries(ids.flatMap((id) => [...before(from, id)].map((one) => [one, from[one]!]))) });

export type Change = "new file" | "modified" | "deleted";
export type State = { ready: [Change, string][]; changed: [Change, string][]; fresh: string[]; clash: [Clash, string][] };
const compared = (old: Files, now: Files) => [...new Set([...Object.keys(old), ...Object.keys(now)])].sort()
  .flatMap((file): [Change, string][] => (old[file] === now[file] ? [] : [[old[file] === undefined ? "new file" : now[file] === undefined ? "deleted" : "modified", file]]));
/** What stands where: ready for the next commit, changed since, never seen before, or waiting for a choice. */
export function stateOf({ files }: Desk, repo: Repo): State {
  const clash = Object.entries(repo.merging?.clash ?? {}).sort(([a], [b]) => (a < b ? -1 : 1)).map(([file, why]): [Clash, string] => [why, file]);
  const free = ([, file]: [Change, string]) => !(file in (repo.merging?.clash ?? {}));
  return {
    ready: compared(filesAt(repo, tip(repo)), repo.index).filter(free),
    changed: compared(repo.index, Object.fromEntries(Object.entries(files).filter(([file]) => file in repo.index))).filter(free),
    fresh: Object.keys(files).filter((file) => !(file in repo.index) && !(file in (repo.merging?.clash ?? {}))).sort(),
    clash,
  };
}
