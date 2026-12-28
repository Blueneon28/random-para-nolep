/** What a site for shared repos adds to Git itself: a proposal to merge one branch, looked at before it goes in. */
import { linesOf, mergeLines } from "./lines";
import { before, type Commit, type Files, filesAt, history, type Hub, meeting, type World, written } from "./repo";

export const propose = (world: World, from: string, title: string): World => ({ ...world, asks: [...(world.asks ?? []), { number: (world.asks?.length ?? 0) + 1, title, from }] });

const hubAt = (world: World, url: string): Hub => world.hubs[url]!;
/** What a branch has that main does not, newest first. A commit pushed later turns up by itself. */
export function commitsIn(world: World, url: string, from: string): Commit[] {
  const { commits, branches, head } = hubAt(world, url), known = before(commits, branches[head]);
  return branches[from] ? history(commits, branches[from]).filter(({ id }) => !known.has(id)) : [];
}
/** Both sides of what a proposal would change: where the branch left main, and where it is now. */
export function sidesOf(world: World, url: string, from: string): [old: Files, now: Files] {
  const hub = hubAt(world, url), mine = hub.branches[from]!;
  return [filesAt(hub, meeting(hub.commits, hub.branches[hub.head]!, mine)), filesAt(hub, mine)];
}
/**
 * The button on the site. It always makes a commit that joins the two, also where Git itself would only move main forward.
 * The site writes the title under this message, which is left out here. A conflict is a mistake in the lesson.
 */
export function accept(world: World, url: string, number: number, who: { name: string; mail: string; account: string }): World {
  const hub = hubAt(world, url), asks = world.asks!, one = asks.find((proposal) => proposal.number === number)!, main = hub.branches[hub.head]!, theirs = hub.branches[one.from]!;
  const was = filesAt(hub, meeting(hub.commits, main, theirs)), ours = filesAt(hub, main), now = filesAt(hub, theirs), files: Files = {};
  for (const file of new Set([...Object.keys(was), ...Object.keys(ours), ...Object.keys(now)])) {
    const [a, b, c] = [was[file], ours[file], now[file]], kept = b === c || a === c ? b : a === b ? c : undefined;
    if (b !== c && a !== b && a !== c) {
      if (b === undefined || c === undefined) throw new Error(`${file} dihapus di satu sisi`);
      const joined = mergeLines(linesOf(a ?? ""), linesOf(b), linesOf(c), [hub.head, one.from]);
      if (joined.conflict) throw new Error(`${file} konflik di pull request ${number}`);
      files[file] = joined.text;
    } else if (kept !== undefined) files[file] = kept;
  }
  const made = written({ files, parents: [main, theirs], name: who.name, mail: who.mail, at: world.clock, message: `Merge pull request #${number} from ${who.account}/${one.from}` });
  const next: Hub = { ...hub, commits: { ...hub.commits, [made.id]: made }, branches: { ...hub.branches, [hub.head]: made.id } };
  return { ...world, hubs: { ...world.hubs, [url]: next }, clock: world.clock + 60, asks: asks.map((proposal) => (proposal.number === number ? { ...proposal, merged: made.id } : proposal)) };
}
