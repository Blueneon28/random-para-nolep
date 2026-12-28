import type { Look } from "./Places";
import css from "./Graph.module.css";
import { type Commit, history, type Repo, short } from "./repo";

/** A site keeps its history the same way, only without a folder. */
type Lines = Pick<Repo, "commits" | "branches" | "head">;

const STEP = 16;
type Row = { commit: Commit; lane: number; names: string[]; /** Lines through the upper and the lower half, as [from, to] lanes. */ above: [number, number][]; below: [number, number][] };

/** Places every commit in a lane: main on the left, and each branch beside it from where it left. */
export function rowsOf(repo: Lines): { rows: Row[]; lanes: number } {
  const names = Object.keys(repo.branches).sort((a, b) => Number(b === "main") - Number(a === "main") || (a < b ? -1 : 1));
  const seen: Record<string, Commit> = Object.fromEntries(names.flatMap((name) => history(repo.commits, repo.branches[name])).map((one) => [one.id, one]));
  const lane: Record<string, number> = {};
  let lanes = 0;
  for (const name of names) {
    let one: Commit | undefined = seen[repo.branches[name]!], used = false;
    while (one && lane[one.id] === undefined) { lane[one.id] = lanes; used = true; one = seen[one.parents[0]!]; }
    if (used) lanes++;
  }
  // What a merged branch leaves behind when its name is gone.
  for (const id of Object.keys(seen)) lane[id] ??= lanes;
  let open: { to: string; lane: number }[] = [];
  const rows = Object.values(seen).sort((a, b) => b.at - a.at).map((commit): Row => {
    const here = lane[commit.id]!, above = open.map((line): [number, number] => [line.lane, line.to === commit.id ? here : line.lane]);
    const on = open.filter(({ to }) => to !== commit.id), parents = commit.parents.map((to, i) => ({ to, lane: i ? lane[to]! : here }));
    open = [...on, ...parents];
    return { commit, lane: here, names: names.filter((name) => repo.branches[name] === commit.id), above, below: [...on.map((line): [number, number] => [line.lane, line.lane]), ...parents.map((line): [number, number] => [here, line.lane])] };
  });
  return { rows, lanes: Math.max(lanes, ...Object.values(lane).map((one) => one + 1)) };
}

/** The history as lines that part and meet. A branch is a name on its last commit, and the one in use has the star Git gives it. */
export function Graph({ repo, look }: { repo: Lines; look: Look }) {
  const { rows, lanes } = rowsOf(repo), x = (lane: number) => 9 + lane * STEP, wide = 18 + (lanes - 1) * STEP;
  return (
    <ol className={css.graph}>{rows.map(({ commit, lane, names, above, below }) => (
      <li key={commit.id} style={{ paddingLeft: wide + 8 }}>
        <svg aria-hidden="true" width={wide} viewBox={`0 0 ${wide} 100`} preserveAspectRatio="none">
          {above.map(([from, to], i) => <path key={`a${i}`} d={`M${x(from)} 0L${x(to)} 50`} />)}{below.map(([from, to], i) => <path key={`b${i}`} d={`M${x(from)} 50L${x(to)} 100`} />)}
        </svg>
        <i aria-hidden="true" style={{ left: x(lane) }} />
        <p>{names.map((name) => <b key={name} data-here={name === repo.head || undefined}>{name === repo.head ? `* ${name}` : name}</b>)}<code>{short(commit.id)}</code> {commit.message}
          {!!names.length && Object.keys(commit.files).map((file) => { const more = look(file, commit.files[file]!); return more && <small key={file}>{more}</small>; })}</p>
      </li>
    ))}</ol>
  );
}
