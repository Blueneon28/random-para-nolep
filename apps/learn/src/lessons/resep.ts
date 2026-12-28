/** The recipe all branch lessons work on, and short ways to bring it where a scene starts. */
import { newWorld, put, type Repo, tip, type World } from "../toys/git/repo";
import { play } from "../toys/git/run";

export const SOUP = "Sup Nenek\nair 2 liter\nwortel 2\nkentang 3\ngaram 1 sendok";
export const recipe = (text = SOUP) => play(newWorld({ dini: { path: "/home/dini/resep", files: { "sup.txt": text } } }), "dini", "git init", "git add .", 'git commit -m "Resep sup Nenek"');
export const go = (world: World, ...lines: string[]) => play(world, "dini", ...lines);
export const soupIn = (world: World) => world.desks.dini!.files["sup.txt"] ?? "";
export const change = (world: World, how: (text: string) => string) => put(world, "dini", "sup.txt", how(soupIn(world)));
export const keep = (world: World, message: string) => go(world, "git add .", `git commit -m "${message}"`);
export const repoIn = (world: World) => world.desks.dini!.repo!;
export const headOf = (world: World) => repoIn(world).head;
/** The recipe as the last commit of a branch has it. */
export const soupOn = (world: World, branch: string) => { const repo = repoIn(world), id = repo.branches[branch]; return id ? repo.commits[id]!.files["sup.txt"] ?? "" : ""; };
export const lastOn = (world: World) => { const repo = repoIn(world); return repo.commits[tip(repo)!]!; };
/** The water, and whatever was added under the first five lines. */
export const taste = (_: string, text: string) => { const lines = text.trimEnd().split("\n"); return [lines.find((line) => line.startsWith("air")), ...lines.slice(5)].filter(Boolean).join(", ") || undefined; };
/** Git says to add and commit first. For work that belongs on a branch, doing that on main puts it in the wrong place. */
export function besideMain({ line, note }: { line: string; note: string }, { head }: Repo, own?: string) {
  if (head !== "main" || !/Jalankan git (add|commit)/.test(note)) return;
  const first = own ? `Pindah dulu ke ${own}` : "Buat dulu branch-mu";
  if (line.includes(" commit ")) return `Belum ada yang disiapkan. ${first}, lalu git add dan git commit di sana.`;
  if (line.includes(" merge ")) return `Isi sup.txt di folder belum masuk commit, jadi Git berhenti. ${first}, lalu commit di sana.`;
  if (line.includes(" switch ")) return "Isi sup.txt di folder belum masuk commit dan akan tertimpa, jadi Git berhenti. Kembalikan dulu isinya seperti di main, baru pindah.";
}
