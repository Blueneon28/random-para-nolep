/**
 * The small Git the Git lessons use: a folder, what is ready for the next commit, the history, and a second repo to share
 * with. It answers what real Git answers, in Git's own English, with a line in Indonesian beside it. git.test.ts gives the
 * same commands to the real one and compares. A command that exists but is not taught here says so, and never makes up an answer.
 */
import { diffText, linesOf, mergeLines, statText } from "./lines";
import { before, type Clash, type Commit, type Desk, type Files, filesAt, history, type Hub, meeting, type Repo, short, stateOf, taken, tip, withDesk, type World, written } from "./repo";

export type Reply = { world: World; /** What the terminal shows. */ out: string; ok: boolean; /** What happened, or what to do instead. */ note: string };
/** A command that did not do what was asked. It may still have changed something, as a stopped merge does. */
class Refused extends Error { constructor(readonly out: string[], readonly note: string, readonly world?: World) { super(note); } }
const refuse = (out: string | string[], note: string, world?: World): never => { throw new Refused([out].flat(), note, world); };
type Done = { world?: World; out?: string[]; note: string };
type At = { world: World; who: string; desk: Desk; repo: Repo; args: string[] };

const keep = ({ world, who, desk }: At, repo: Repo, files: Files = desk.files) => withDesk(world, who, { ...desk, files, repo });
const without = <T,>(all: Record<string, T>, names: string[]) => Object.fromEntries(Object.entries(all).filter(([name]) => !names.includes(name)));
const listed = (names: string[]) => (names.length < 3 ? names.join(" dan ") : `${names.slice(0, -1).join(", ")}, dan ${names.at(-1)}`);
const rows = (names: string[], mark = "\t") => names.map((name) => `${mark}${name}`);
const unknown = (what: string) => refuse([`fatal: ambiguous argument '${what}': unknown revision or path not in the working tree.`, "Use '--' to separate paths from revisions, like this:", "'git <command> [<revision>...] -- [<file>...]'"], `Tidak ada commit, branch, atau file bernama ${what}. Lihat nomor commit-nya lewat git log --oneline.`);
const unused = (what: string) => refuse([], `${what} ada di Git asli, tapi belum dipakai di latihan ini.`);
const noSwitch = (args: string[], allowed: string[] = []) => { const odd = args.find((one) => one.startsWith("-") && !allowed.includes(one)); if (odd) unused(odd); };

/** HEAD, HEAD~2, a branch, one seen on the other side, or the start of a number. */
function idOf(repo: Repo, name: string): string | undefined {
  const [, base = "", steps] = /^(.*?)(?:~(\d*))?$/.exec(name)!;
  let id = base === "HEAD" ? tip(repo) : repo.branches[base] ?? (base.startsWith("origin/") ? repo.origin?.branches[base.slice(7)] : undefined);
  if (!id && /^[0-9a-f]{4,40}$/.test(base)) { const near = Object.keys(repo.commits).filter((one) => one.startsWith(base)); if (near.length === 1) id = near[0]; }
  for (let left = steps === undefined ? 0 : Number(steps || 1); id && left; left--) id = repo.commits[id]!.parents[0];
  return id;
}

/* What it tells about where things stand. */

const plural = (n: number) => `${n} commit${n === 1 ? "" : "s"}`;
function compass(repo: Repo): string[] {
  const { head } = repo, mine = tip(repo), theirs = repo.origin?.branches[head], name = `'origin/${head}'`;
  if (!repo.tracks.includes(head) || !mine) return [];
  if (!theirs) return [`Your branch is based on ${name}, but the upstream is gone.`, '  (use "git branch --unset-upstream" to fixup)'];
  const a = before(repo.commits, mine), b = before(repo.commits, theirs), ahead = [...a].filter((id) => !b.has(id)).length, behind = [...b].filter((id) => !a.has(id)).length;
  if (ahead && behind) return [`Your branch and ${name} have diverged,`, `and have ${ahead} and ${behind} different commits each, respectively.`, '  (use "git pull" if you want to integrate the remote branch with yours)'];
  if (ahead) return [`Your branch is ahead of ${name} by ${plural(ahead)}.`, '  (use "git push" to publish your local commits)'];
  if (behind) return [`Your branch is behind ${name} by ${plural(behind)}, and can be fast-forwarded.`, '  (use "git pull" to update your local branch)'];
  return [`Your branch is up to date with ${name}.`];
}
function statusText(desk: Desk, repo: Repo, unborn = "No commits yet") {
  const { ready, changed, fresh, clash } = stateOf(desk, repo), first = !tip(repo), where = compass(repo);
  const part = (title: string, hints: string[], body: string[]) => (body.length ? [title, ...hints.map((hint) => `  (${hint})`), ...body, ""] : []);
  const change = ([kind, file]: [string, string]) => `\t${`${kind}:`.padEnd(12)}${file}`;
  return [
    `On branch ${repo.head}`, ...(where.length ? [...where, ""] : []), ...(first ? ["", unborn, ""] : []),
    ...(!repo.merging ? [] : clash.length ? ["You have unmerged paths.", '  (fix conflicts and run "git commit")', '  (use "git merge --abort" to abort the merge)', ""] : ["All conflicts fixed but you are still merging.", '  (use "git commit" to conclude merge)', ""]),
    ...part("Changes to be committed:", repo.merging ? [] : [first ? 'use "git rm --cached <file>..." to unstage' : 'use "git restore --staged <file>..." to unstage'], ready.map(change)),
    ...part("Unmerged paths:", [clash.some(([why]) => why.startsWith("deleted")) ? 'use "git add/rm <file>..." as appropriate to mark resolution' : 'use "git add <file>..." to mark resolution'], clash.map(([why, file]) => `\t${`${why}:`.padEnd(17)}${file}`)),
    ...part("Changes not staged for commit:", [`use "git add${changed.some(([kind]) => kind === "deleted") ? "/rm" : ""} <file>..." to update what will be committed`, 'use "git restore <file>..." to discard changes in working directory'], changed.map(change)),
    ...part("Untracked files:", ['use "git add <file>..." to include in what will be committed'], rows(fresh)),
    ...(ready.length ? [] : [changed.length || clash.length ? 'no changes added to commit (use "git add" and/or "git commit -a")' : fresh.length ? 'nothing added to commit but untracked files present (use "git add" to track)'
      : first ? 'nothing to commit (create/copy files and use "git add" to track)' : "nothing to commit, working tree clean"]),
  ];
}
/** The next thing to do, read from the same state. */
function advice(desk: Desk, repo: Repo) {
  const { ready, changed, fresh, clash } = stateOf(desk, repo), loose = [...changed.map(([, file]) => file), ...fresh];
  if (clash.length) return `${listed(clash.map(([, file]) => file))} masih konflik. Pilih isinya, lalu git add.`;
  if (repo.merging) return "Konfliknya sudah beres. Tutup dengan git commit.";
  if (ready.length) return `${listed(ready.map(([, file]) => file))} siap masuk commit berikutnya.${loose.length ? ` Perubahan di ${listed(loose)} belum ikut.` : ""}`;
  if (loose.length) return `${listed(loose)} ${!fresh.length ? "berubah, tapi belum disiapkan" : changed.length ? "belum disiapkan" : "belum pernah masuk riwayat"}. Siapkan dengan git add.`;
  return tip(repo) ? "Isi folder sama persis dengan commit terakhir." : "Belum ada file dan belum ada commit.";
}
const status = ({ desk, repo, args }: At): Done => { if (args.length) unused(`git status ${args[0]}`); return { out: statusText(desk, repo), note: advice(desk, repo) }; };

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateOf = (at: number) => { const d = new Date((at + 7 * 3600) * 1000), two = (n: number) => String(n).padStart(2, "0"); return `${DAYS[d.getUTCDay()]} ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}:${two(d.getUTCSeconds())} ${d.getUTCFullYear()} +0700`; };
/** The branches that stand on a commit, as a terminal shows them behind its number. */
export function signsAt(repo: Repo, id: string) {
  const at = (all: Record<string, string>) => Object.keys(all).filter((name) => all[name] === id).sort().reverse(), { origin } = repo;
  const here = at(repo.branches);
  return [...(here.includes(repo.head) ? [`HEAD -> ${repo.head}`] : []), ...(origin ? at(origin.branches).map((name) => `origin/${name}`) : []),
    ...(origin?.head && origin.branches[origin.head] === id ? ["origin/HEAD"] : []), ...here.filter((name) => name !== repo.head)];
}
function log({ repo, desk, args }: At): Done {
  noSwitch(args, ["--oneline"]);
  const brief = args.includes("--oneline"), [name, more] = args.filter((one) => !one.startsWith("-"));
  if (more || (name && !idOf(repo, name) && name in desk.files)) unused("git log dengan nama file");
  if (!name && !tip(repo)) refuse(`fatal: your current branch '${repo.head}' does not have any commits yet`, "Belum ada commit, jadi riwayatnya masih kosong.");
  const from = name ? idOf(repo, name) ?? unknown(name) : tip(repo), all = history(repo.commits, from);
  const out = all.flatMap((one, i) => {
    const signs = signsAt(repo, one.id), tail = signs.length ? ` (${signs.join(", ")})` : "";
    return brief ? [`${short(one.id)}${tail} ${one.message}`] : [...(i ? [""] : []), `commit ${one.id}${tail}`, ...(one.parents.length > 1 ? [`Merge: ${one.parents.map(short).join(" ")}`] : []), `Author: ${one.name} <${one.mail}>`, `Date:   ${dateOf(one.at)}`, "", `    ${one.message}`];
  });
  return { out, note: `${all.length} commit, yang terbaru paling atas.` };
}
function diff({ desk, repo, args }: At): Done {
  noSwitch(args, ["--staged", "--cached", "--"]);
  if (repo.merging && Object.keys(repo.merging.clash).length) refuse([], "Masih ada konflik. Buka file-nya dan lihat bagian di antara <<<<<<< dan >>>>>>>.");
  const staged = args.includes("--staged") || args.includes("--cached"), names: string[] = [], ids: string[] = [];
  for (const one of args.filter((arg) => !arg.startsWith("--"))) {
    const id = names.length ? undefined : idOf(repo, one);
    if (id) ids.push(id); else if (one in desk.files || one in repo.index) names.push(one); else unknown(one);
  }
  if (ids.length > 2 || (staged && ids.length)) unused("git diff dengan pilihan sebanyak itu");
  const known = Object.fromEntries(Object.entries(desk.files).filter(([file]) => file in repo.index)), only = (files: Files) => (names.length ? Object.fromEntries(Object.entries(files).filter(([file]) => names.includes(file))) : files);
  const [old, now] = ids.length ? [filesAt(repo, ids[0]), ids[1] ? filesAt(repo, ids[1]) : known] : staged ? [filesAt(repo, tip(repo)), repo.index] : [repo.index, known];
  const out = diffText(only(old), only(now)), waiting = !ids.length && !staged && stateOf(desk, repo).ready.length;
  return { out, note: out.length ? "Baris dengan - ada di versi lama. Baris dengan + ada di versi baru." : waiting ? "Tidak ada bedanya dengan yang sudah disiapkan. Untuk melihat yang disiapkan, pakai git diff --staged." : "Tidak ada bedanya." };
}

/* Saving a version, and getting one back. */

function init({ world, who, desk, args }: Omit<At, "repo">): Done {
  if (args.length) unused(`git init ${args[0]}`);
  if (desk.repo) return { out: [`Reinitialized existing Git repository in ${desk.path}/.git/`], note: "Folder ini sudah repo. Riwayatnya tidak berubah." };
  return { world: withDesk(world, who, { ...desk, repo: { commits: {}, branches: {}, head: "main", index: {}, tracks: [] } }), out: [`Initialized empty Git repository in ${desk.path}/.git/`], note: "Folder ini sekarang repo. Riwayatnya masih kosong." };
}
function add(at: At): Done {
  const { desk, repo, args } = at;
  noSwitch(args, ["-A", "--all"]);
  if (!args.length) return { out: ["Nothing specified, nothing added.", "hint: Maybe you wanted to say 'git add .'?", 'hint: Disable this message with "git config set advice.addEmptyPathspec false"'], note: `Sebut file-nya, misalnya git add ${Object.keys(desk.files)[0] ?? "catatan.txt"}. Titik berarti semua file.` };
  const all = args.some((one) => one === "." || one.startsWith("-")), names = all ? [...new Set([...Object.keys(desk.files), ...Object.keys(repo.index), ...Object.keys(repo.merging?.clash ?? {})])] : args;
  const lost = args.find((one) => one !== "." && !one.startsWith("-") && !(one in desk.files) && !(one in repo.index) && !(one in (repo.merging?.clash ?? {})));
  if (lost) refuse(`fatal: pathspec '${lost}' did not match any files`, `Tidak ada file bernama ${lost} di folder ini. Cek ejaannya.`);
  const index = { ...without(repo.index, names), ...Object.fromEntries(names.filter((name) => name in desk.files).map((name) => [name, desk.files[name]!])) };
  const next: Repo = { ...repo, index, ...(repo.merging && { merging: { ...repo.merging, clash: without(repo.merging.clash, names) } }) };
  const marked = names.filter((name) => name in (repo.merging?.clash ?? {}) && /^(<{7} |>{7} )/m.test(desk.files[name] ?? ""));
  return { world: keep(at, next), note: marked.length ? `${listed(marked)} masih berisi tanda <<<<<<< atau >>>>>>>. Git tidak memeriksanya, jadi hapus dulu lalu git add lagi.` : advice(desk, next) };
}
function commit(at: At): Done {
  const { world, desk, repo, args } = at, { merging } = repo, clash = Object.keys(merging?.clash ?? {}).sort();
  let message: string | undefined;
  const rest: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "-m") { if (i + 1 >= args.length) refuse("error: switch `m' requires a value", 'Tulis pesannya sesudah -m, misalnya git commit -m "Tambah jam buka".'); message = args[++i]!; } else rest.push(args[i]!);
  }
  noSwitch(rest);
  const [stray] = rest.filter((one) => !one.startsWith("-"));
  if (stray) refuse(merging ? "fatal: cannot do a partial commit during a merge." : `error: pathspec '${stray}' did not match any file(s) known to git`, 'Pesan yang lebih dari satu kata harus diapit tanda kutip, misalnya -m "Tambah jam buka".');
  if (clash.length) refuse([...rows(clash, "U\t"), ...STUCK("Committing"), "fatal: Exiting because of an unresolved conflict."], `${listed(clash)} masih konflik. Pilih isinya, lalu git add.`);
  const old = filesAt(repo, tip(repo)), nothing = !stateOf(desk, repo).ready.length;
  if (nothing && !merging) refuse(statusText(desk, repo, "Initial commit"), Object.keys(desk.files).length || tip(repo) ? (stateOf(desk, repo).changed.length || stateOf(desk, repo).fresh.length ? "Belum ada yang disiapkan. Jalankan git add dulu, baru git commit." : "Tidak ada yang berubah sejak commit terakhir, jadi tidak ada commit baru.") : "Foldernya masih kosong.");
  if (message === undefined) refuse([], 'Git asli akan membuka editor untuk menulis pesan. Di sini tulis langsung: git commit -m "pesannya".');
  if (!message!.trim()) refuse("Aborting commit due to empty commit message.", "Pesannya masih kosong. Tulis apa yang berubah.");
  const made = written({ files: repo.index, parents: [tip(repo), merging?.id].filter((id) => id !== undefined), name: desk.name, mail: desk.mail, at: world.clock, message: message!.trim() });
  const { merging: _, ...calm } = repo;
  return { world: keep(at, moved(calm, made)), out: [`[${repo.head}${tip(repo) ? "" : " (root-commit)"} ${short(made.id)}] ${made.message}`, ...(merging ? [] : statText(old, made.files, false))],
    note: merging ? `Dua branch sudah menyatu di commit ${short(made.id)}.` : `Versi ini masuk riwayat dengan nomor ${short(made.id)}.` };
}
const STUCK = (doing: string) => [`error: ${doing} is not possible because you have unmerged files.`, "hint: Fix them up in the work tree, and then use 'git add/rm <file>'", "hint: as appropriate to mark resolution and make a commit."];
const moved = (repo: Repo, one: Commit): Repo => ({ ...repo, commits: { ...repo.commits, [one.id]: one }, branches: { ...repo.branches, [repo.head]: one.id }, index: one.files });

function restore(at: At): Done {
  const { desk, repo, args } = at, names: string[] = [], clash = repo.merging?.clash ?? {};
  let staged = false, source: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const one = args[i]!;
    if (one === "--staged" || one === "-S") staged = true;
    else if (one.startsWith("--source=")) source = one.slice(9);
    else if (one === "--source" || one === "-s") source = args[++i] ?? "";
    else if (one !== "--") { noSwitch([one]); names.push(one); }
  }
  const from = source !== undefined ? idOf(repo, source) : staged ? tip(repo) : undefined;
  if ((source !== undefined || staged) && !from) refuse(`fatal: could not resolve '${source ?? "HEAD"}'`, source === "" ? "Sesudah --source= harus ada nomor commit, tanpa spasi." : source !== undefined ? `Tidak ada commit ${source}. Lihat nomornya lewat git log --oneline.` : "Belum ada commit, jadi belum ada versi untuk dikembalikan.");
  const old = from ? filesAt(repo, from) : repo.index, known = [...new Set([...Object.keys(old), ...Object.keys(repo.index), ...Object.keys(clash)])];
  if (!names.length) refuse("fatal: you must specify path(s) to restore", `Sebut juga file yang mau diambil, misalnya ${Object.keys(old)[0] ?? "catatan.txt"} di ujung perintahnya.`);
  const odd = names.find((name) => (name === "." ? !known.length : !known.includes(name)));
  if (odd) refuse(`error: pathspec '${odd}' did not match any file(s) known to git`, odd in desk.files ? `${odd} belum pernah masuk riwayat, jadi tidak ada versi lamanya.` : `Git tidak mengenal file bernama ${odd}. Cek ejaannya.`);
  const wanted = names.includes(".") ? known : names, torn = !from && wanted.find((name) => name in clash);
  if (torn) refuse(`error: path '${torn}' is unmerged`, `${torn} masih konflik. Pilih isinya, atau batalkan penggabungannya dengan git merge --abort.`);
  const put = (files: Files) => ({ ...without(files, wanted), ...Object.fromEntries(wanted.filter((name) => name in old).map((name) => [name, old[name]!])) });
  if (staged) {
    const next: Repo = { ...repo, index: put(repo.index), ...(repo.merging && { merging: { ...repo.merging, clash: without(clash, wanted) } }) };
    return { world: keep(at, next), note: `${listed(wanted)} tidak jadi disiapkan. Isi file di folder tetap.` };
  }
  const files = put(desk.files), same = known.every((name) => files[name] === desk.files[name]);
  return { world: keep(at, repo, files), note: same ? `Isi ${listed(wanted)} di folder sudah sama dengan versi itu, jadi tidak ada yang berubah.` : source !== undefined ? `${listed(wanted)} di folder sekarang berisi versi dari ${source}. Riwayatnya tidak berubah.` : `${listed(wanted)} kembali seperti versi terakhir yang disiapkan atau di-commit. Perubahan yang tadi hilang.` };
}

/* Lines of history: making one, standing on one, putting two together. */

const badName = (name: string) => /[\s~^:?*[\\]|\.\.|^[-/.]|[/.]$|\/\//.test(name);
function free(repo: Repo, name: string) {
  if (badName(name)) refuse([`fatal: '${name}' is not a valid branch name`, "hint: See 'git help check-ref-format'", 'hint: Disable this message with "git config set advice.refSyntax false"'], "Nama branch tidak boleh memakai spasi. Pakai tanda hubung, misalnya ganti-warna.");
  if (name in repo.branches) refuse(`fatal: a branch named '${name}' already exists`, `Branch ${name} sudah ada. Pindah ke sana dengan git switch ${name}, atau pakai nama lain.`);
}
function branch(at: At): Done {
  const { repo, args: [name, more] } = at;
  if (name === undefined) return { out: Object.keys(repo.branches).sort().map((one) => `${one === repo.head ? "*" : " "} ${one}`), note: tip(repo) ? `Tanda * menunjukkan branch yang sedang kamu pakai, yaitu ${repo.head}.` : "Branch baru muncul di daftar sesudah commit pertama." };
  noSwitch([name]);
  if (more) unused("git branch dengan dua nama");
  if (badName(name) || name in repo.branches) free(repo, name);
  if (!tip(repo)) refuse(`fatal: not a valid object name: '${repo.head}'`, "Belum ada commit. Buat commit pertama dulu, baru buat branch.");
  return { world: keep(at, { ...repo, branches: { ...repo.branches, [name]: tip(repo)! } }), note: `Branch ${name} dibuat, tapi kamu masih di ${repo.head}. Pindah dengan git switch ${name}.` };
}
/** Files that would be lost by going from one set of files to another: changed here, or never saved at all. */
function atRisk(desk: Desk, repo: Repo, old: Files, now: Files) {
  const touched = [...new Set([...Object.keys(old), ...Object.keys(now)])].sort().filter((file) => old[file] !== now[file] && repo.index[file] !== now[file]);
  const stranger = (file: string) => !(file in old) && !(file in repo.index) && file in desk.files;
  const known = touched.filter((file) => !stranger(file)), staged = known.filter((file) => repo.index[file] !== old[file]);
  return { fresh: touched.filter(stranger), staged, loose: known.filter((file) => !staged.includes(file) && file in desk.files && desk.files[file] !== repo.index[file]) };
}
function guard(desk: Desk, repo: Repo, now: Files, doing: "checkout" | "merge", first: string[] = [], last: string[] = []) {
  const { staged, loose, fresh } = atRisk(desk, repo, filesAt(repo, tip(repo)), now), then = doing === "merge" ? "merge" : "switch branches";
  const all = [...staged, ...loose, ...fresh];
  if (!all.length) return;
  refuse([...first, ...[staged, loose].flatMap((some) => (some.length ? [`error: Your local changes to the following files would be overwritten by ${doing}:`, ...rows(some), `Please commit your changes or stash them before you ${then}.`] : [])),
    ...(fresh.length ? [`error: The following untracked working tree files would be overwritten by ${doing}:`, ...rows(fresh), `Please move or remove them before you ${then}.`] : []), "Aborting", ...last],
  `Isi ${listed(all)} di folder belum masuk commit dan akan tertimpa, jadi Git berhenti. Jalankan git add dan git commit dulu.`);
}
/** Puts another version in the folder and leaves alone what does not differ between the two. */
function arrive(desk: Desk, repo: Repo, now: Files): [files: Files, index: Files] {
  const old = filesAt(repo, tip(repo)), names = [...new Set([...Object.keys(old), ...Object.keys(now)])].filter((file) => old[file] !== now[file] && repo.index[file] !== now[file]);
  const over = (files: Files) => ({ ...without(files, names), ...Object.fromEntries(names.filter((name) => name in now).map((name) => [name, now[name]!])) });
  return [over(desk.files), over(repo.index)];
}
/** What is not in the last commit and comes along to another branch. */
function luggage(files: Files, repo: Repo) {
  const now = filesAt(repo, tip(repo)), names = [...new Set([...Object.keys(now), ...Object.keys(repo.index)])].sort().filter((file) => now[file] !== repo.index[file] || files[file] !== repo.index[file]);
  return { names, out: names.map((file) => `${!(file in now) ? "A" : file in repo.index && file in files ? "M" : "D"}\t${file}`) };
}
function goTo(at: At): Done {
  const { desk, repo, args } = at, [flag, wanted] = args, fresh = flag === "-c" || flag === "--create";
  if (!fresh && flag !== undefined) noSwitch([flag]);
  if (fresh && wanted === undefined) refuse("error: switch `c' requires a value", "Tulis nama branch barunya, misalnya git switch -c ganti-warna.");
  if (args.length > (fresh ? 2 : 1)) unused("git switch dengan dua nama");
  if (flag === undefined) refuse("fatal: missing branch or commit argument", "Sebut branch tujuannya. Lihat daftarnya dengan git branch.");
  if (repo.merging) refuse(["fatal: cannot switch branch while merging", 'Consider "git merge --quit" or "git worktree add".'], "Penggabungannya belum selesai. Tutup dengan git commit, atau batalkan dengan git merge --abort.");
  if (fresh) {
    free(repo, wanted!);
    return { world: keep(at, { ...repo, head: wanted!, branches: tip(repo) ? { ...repo.branches, [wanted!]: tip(repo)! } : repo.branches }), out: [`Switched to a new branch '${wanted}'`], note: `Branch ${wanted} dibuat, dan kamu sekarang di sana.` };
  }
  const name = flag!, seen = repo.origin?.branches[name];
  if (name === repo.head && tip(repo)) return { out: [`Already on '${name}'`, ...luggage(desk.files, repo).out, ...compass(repo)], note: `Kamu memang sudah di ${name}.` };
  if (!(name in repo.branches) && !seen) {
    const id = idOf(repo, name), far = name.startsWith("origin/");
    if (id) refuse([`fatal: a branch is expected, got ${name === "HEAD" ? `'refs/heads/${repo.head}'` : far ? `remote branch '${name}'` : `commit '${name}'`}`, "hint: If you want to detach HEAD at the commit, try again with the --detach option."],
      far ? `Tulis tanpa origin/, jadi git switch ${name.slice(7)}.` : "git switch pindah ke branch, bukan ke nomor commit. Untuk mengambil isi file dari commit lama, pakai git restore --source.");
    refuse(`fatal: invalid reference: ${name}`, `Belum ada branch bernama ${name}. Buat dengan git switch -c ${name}, atau cek ejaannya dengan git branch.`);
  }
  const id = repo.branches[name] ?? seen!, now = repo.commits[id]!.files;
  guard(desk, repo, now, "checkout");
  const [files, index] = arrive(desk, repo, now), fromFar = !(name in repo.branches);
  const next: Repo = { ...repo, head: name, index, branches: { ...repo.branches, [name]: id }, tracks: fromFar ? [...repo.tracks, name] : repo.tracks };
  const carried = luggage(files, next);
  return { world: keep(at, next, files), out: [`Switched to ${fromFar ? "a new " : ""}branch '${name}'`, ...carried.out, ...(fromFar ? [`branch '${name}' set up to track 'origin/${name}'.`] : compass(next))],
    note: carried.names.length ? `Kamu di branch ${name}. Perubahan di ${listed(carried.names)} belum masuk commit, jadi ikut terbawa.` : `Kamu di branch ${name}, dan isi foldernya mengikuti commit terakhir di sana.` };
}

/** Works out one file for a merge. `undefined` is a file that is not there. */
function mergeFile(file: string, base: string | undefined, ours: string | undefined, theirs: string | undefined, label: string): { text?: string; out: string[]; clash?: Clash } {
  if (ours === theirs || base === theirs) return { text: ours, out: [] };
  if (base === ours) return { text: theirs, out: [] };
  if (ours === undefined) return { text: theirs, clash: "deleted by us", out: [`CONFLICT (modify/delete): ${file} deleted in HEAD and modified in ${label}.  Version ${label} of ${file} left in tree.`] };
  if (theirs === undefined) return { text: ours, clash: "deleted by them", out: [`CONFLICT (modify/delete): ${file} deleted in ${label} and modified in HEAD.  Version HEAD of ${file} left in tree.`] };
  const { text, conflict } = mergeLines(linesOf(base ?? ""), linesOf(ours), linesOf(theirs), ["HEAD", label]);
  return { text, out: [`Auto-merging ${file}`, ...(conflict ? [`CONFLICT (${base === undefined ? "add/add" : "content"}): Merge conflict in ${file}`] : [])], ...(conflict && { clash: base === undefined ? "both added" : "both modified" }) };
}
/** Brings another line into the one someone stands on. `git pull` ends here too. */
function join(at: At, id: string, label: string, message: string, first: string[] = []): Done {
  const { world, desk, repo } = at, mine = tip(repo)!;
  if (before(repo.commits, mine).has(id)) return { world: keep(at, repo), out: [...first, "Already up to date."], note: label === id ? "Tidak ada yang baru. Semua commit dari GitHub sudah ada di laptop ini." : `Tidak ada yang baru. Semua commit ${label} sudah ada di ${repo.head}.` };
  const old = filesAt(repo, mine), theirs = repo.commits[id]!.files;
  if (before(repo.commits, id).has(mine)) {
    const top = [...first, `Updating ${short(mine)}..${short(id)}`];
    guard(desk, repo, theirs, "merge", top);
    const [files, index] = arrive(desk, repo, theirs);
    return { world: keep(at, { ...repo, index, branches: { ...repo.branches, [repo.head]: id } }, files), out: [...top, "Fast-forward", ...statText(old, theirs, true)], note: `Di ${repo.head} belum ada commit lain, jadi ${repo.head} tinggal maju ke ${short(id)}.` };
  }
  const ready = stateOf(desk, repo).ready.map(([, file]) => file), failed = "Merge with strategy ort failed.";
  if (ready.length) refuse([...first, "error: Your local changes to the following files would be overwritten by merge:", `  ${ready.join(" ")}`, failed], `${listed(ready)} sudah disiapkan tapi belum masuk commit. Jalankan git commit dulu, baru gabungkan.`);
  const base = meeting(repo.commits, mine, id), was = filesAt(repo, base), names = [...new Set([...Object.keys(was), ...Object.keys(old), ...Object.keys(theirs)])].sort();
  const parts = names.map((file) => ({ file, ...mergeFile(file, was[file], old[file], theirs[file], label) })), now: Files = Object.fromEntries(parts.flatMap(({ file, text }) => (text === undefined ? [] : [[file, text]])));
  const clash = Object.fromEntries(parts.flatMap(({ file, clash }) => (clash ? [[file, clash]] : []))), told = parts.flatMap(({ out }) => out);
  guard(desk, repo, now, "merge", first, [failed]);
  const [files, index] = arrive(desk, repo, now);
  if (Object.keys(clash).length) {
    const asWas = Object.fromEntries(Object.keys(clash).flatMap((file) => (file in old ? [[file, old[file]!]] : [])));
    refuse([...first, ...told, "Automatic merge failed; fix conflicts and then commit the result."], `Kedua branch mengubah bagian yang sama di ${listed(Object.keys(clash))}. Git tidak menebak, jadi kamu yang memilih isinya.`,
      keep(at, { ...repo, index: { ...without(index, Object.keys(clash)), ...asWas }, merging: { id, clash } }, files));
  }
  const made = written({ files: now, parents: [mine, id], name: desk.name, mail: desk.mail, at: world.clock, message });
  return { world: keep(at, { ...moved(repo, made), index }, files), out: [...first, ...told, "Merge made by the 'ort' strategy.", ...statText(old, now, true)], note: `Perubahan dari dua branch menyatu di commit baru ${short(made.id)}.` };
}
const into = (repo: Repo) => (repo.head === "main" ? "" : ` into ${repo.head}`);
function merge(at: At): Done {
  const { desk, repo, args: [name, more] } = at, { merging } = repo;
  if (name === "--abort") {
    if (!merging) return refuse("fatal: There is no merge to abort (MERGE_HEAD missing).", "Tidak ada penggabungan yang sedang berjalan.");
    const { merging: _, ...calm } = repo, old = filesAt(repo, tip(repo)), [files] = arrive(desk, { ...repo, index: {} }, old);
    const changed = [...Object.keys(merging.clash), ...stateOf(desk, repo).ready.map(([, file]) => file)];
    return { world: keep(at, { ...calm, index: old }, { ...without(files, changed), ...Object.fromEntries(changed.filter((file) => file in old).map((file) => [file, old[file]!])) }), note: "Penggabungannya dibatalkan. Semuanya kembali seperti sebelum git merge." };
  }
  if (name !== undefined) noSwitch([name]);
  if (more) unused("git merge dengan pilihan sebanyak itu");
  if (merging && Object.keys(merging.clash).length) refuse([...STUCK("Merging"), "fatal: Exiting because of an unresolved conflict."], "Konflik yang tadi belum selesai. Bereskan dulu, atau batalkan dengan git merge --abort.");
  if (merging) refuse(["fatal: You have not concluded your merge (MERGE_HEAD exists).", "Please, commit your changes before you merge."], "Penggabungan yang tadi tinggal ditutup dengan git commit.");
  if (name === undefined) return refuse([], "Sebut branch yang mau digabungkan ke sini, misalnya git merge ganti-warna.");
  const id = idOf(repo, name);
  if (!id) {
    const far = repo.origin && name in repo.origin.branches;
    return refuse([`merge: ${name} - not something we can merge`, ...(far ? ["", "Did you mean this?", `\torigin/${name}`] : [])], far ? `${name} belum ada di laptop ini, baru ada di GitHub. Tulis git merge origin/${name}.` : `Tidak ada branch bernama ${name}. Lihat daftarnya dengan git branch.`);
  }
  const kind = name in repo.branches ? "branch" : name.startsWith("origin/") ? "remote-tracking branch" : "commit";
  if (!tip(repo)) unused("git merge sebelum commit pertama");
  return join(at, id, name, `Merge ${kind} '${name}'${into(repo)}`);
}

/* The repo on the other side. */

const plain = (url: string) => url.replace(/\.git\/?$/, "");
const NOBODY = ["Please make sure you have the correct access rights", "and the repository exists."];
function remote(at: At): Done {
  const { repo, args: [what, name, url, more] } = at;
  if (what === undefined) return { out: repo.origin ? ["origin"] : [], note: repo.origin ? `origin itu nama untuk ${repo.origin.url}.` : "Repo ini belum terhubung ke repo lain." };
  if (what === "-v" && !name) return { out: repo.origin ? [`origin\t${repo.origin.url} (fetch)`, `origin\t${repo.origin.url} (push)`] : [], note: repo.origin ? `Kirim dan ambil lewat ${repo.origin.url}.` : "Repo ini belum terhubung ke repo lain." };
  if (what !== "add" || more) unused(`git remote ${what}`);
  if (!name || !url) return refuse([], "Bentuknya git remote add origin, lalu alamat repo-nya.");
  if (name !== "origin") unused("Nama selain origin");
  if (repo.origin) refuse("error: remote origin already exists.", `Repo ini sudah terhubung ke ${repo.origin.url}.`);
  return { world: keep(at, { ...repo, origin: { url, branches: {} } }), note: `origin sekarang berarti ${url}. Belum ada yang terkirim.` };
}
function clone({ world, who, desk, args }: Omit<At, "repo">): Done {
  noSwitch(args);
  const [url, dir = plain(url ?? "").split("/").at(-1)!, more] = args;
  if (more) unused("git clone dengan pilihan sebanyak itu");
  if (!url) return refuse(["fatal: You must specify a repository to clone."], "Sebut alamat repo-nya sesudah git clone.");
  if (desk.repo || Object.keys(desk.files).length) return refuse([], "Di latihan ini git clone dijalankan dari folder yang masih kosong.");
  const hub = world.hubs[url];
  if (!hub) return refuse(`fatal: repository '${url}' does not exist`, "Alamatnya tidak ketemu. Salin lagi dari halaman repo-nya.");
  const id = hub.branches[hub.head], files = filesAt(hub, id);
  const repo: Repo = { commits: taken({}, hub.commits, Object.values(hub.branches)), branches: id ? { [hub.head]: id } : {}, head: hub.head, index: files, origin: { url, branches: { ...hub.branches }, ...(id && { head: hub.head }) }, tracks: [hub.head] };
  return { world: withDesk(world, who, { ...desk, path: `${desk.path.replace(/\/[^/]*$/, "")}/${dir}`, files, repo }), out: [`Cloning into '${dir}'...`, ...(id ? [] : ["warning: You appear to have cloned an empty repository."]), "done."],
    note: `Folder ${dir} sekarang berisi file dan seluruh riwayatnya. Di komputer asli, masuk dulu ke folder itu dengan cd ${dir}.` };
}
const arrow = (mark: string, sum: string, from: string, to: string) => ` ${mark} ${sum.padEnd(17)} ${from} -> ${to}`;
function reach(at: At, name: string): Hub & { url: string } {
  const { world, repo } = at, hub = name === "origin" && repo.origin && world.hubs[repo.origin.url];
  if (!hub) return refuse([`fatal: '${name}' does not appear to be a git repository`, "fatal: Could not read from remote repository.", "", ...NOBODY], name === "origin" ? "Repo ini belum terhubung ke mana pun. Sambungkan dengan git remote add origin, lalu alamatnya." : `origin itu nama pendek untuk alamat repo di GitHub. Tulis origin dulu, baru ${name}.`);
  return { ...hub, url: repo.origin!.url };
}
function push(at: At): Done {
  const { world, repo, args } = at, { head } = repo, link = args.includes("-u") || args.includes("--set-upstream"), [side, named, more] = args.filter((one) => !one.startsWith("-"));
  if (args.some((one) => one === "--force" || one === "-f")) refuse([], "--force menimpa pekerjaan orang lain di GitHub. Ambil dulu dengan git pull, lalu push lagi.");
  noSwitch(args, ["-u", "--set-upstream"]);
  if (more) unused("git push untuk beberapa branch sekaligus");
  if (!side && !repo.origin) refuse(["fatal: No configured push destination.", "Either specify the URL from the command-line or configure a remote repository using", "", "    git remote add <name> <url>", "", "and then push using the remote name", "", "    git push <name>", "",
    "To push to multiple remotes at once, configure a remote group using", "", '    git config remotes.<groupname> "<remote1> <remote2>"', "", "and then push using the group name", "", "    git push <groupname>", ""], "Repo ini belum terhubung ke mana pun. Sambungkan dengan git remote add origin, lalu alamatnya.");
  const name = named ?? head, mine = repo.branches[name];
  if (named && !mine) refuse([`error: src refspec ${name} does not match any`, `error: failed to push some refs to '${(side === "origin" && repo.origin?.url) || side}'`], name === head ? "Belum ada commit untuk dikirim. Buat commit dulu." : `Tidak ada branch bernama ${name}. Lihat daftarnya dengan git branch.`);
  const hub = reach(at, side ?? "origin"), theirs = hub.branches[name], line = `${name} -> ${name}`;
  if (!named && !repo.tracks.includes(head) && !link) refuse([`fatal: The current branch ${head} has no upstream branch.`, "To push the current branch and set the remote as upstream, use", "", `    git push --set-upstream origin ${head}`, "",
    "To have this happen automatically for branches without a tracking", "upstream, see 'push.autoSetupRemote' in 'git help config'.", ""], `Branch ${head} belum punya pasangan di GitHub. Sekali ini tulis lengkap: git push -u origin ${head}.`);
  if (!mine) return refuse([`error: src refspec ${name} does not match any`, `error: failed to push some refs to '${hub.url}'`], "Belum ada commit untuk dikirim. Buat commit dulu.");
  const known = (tracks: string[]): Repo => ({ ...repo, origin: { ...repo.origin!, branches: { ...repo.origin!.branches, [name]: mine } }, tracks });
  const tracks = link && !repo.tracks.includes(name) ? [...repo.tracks, name] : repo.tracks, tied = link ? [`branch '${name}' set up to track 'origin/${name}'.`] : [];
  if (mine === theirs) return { world: keep(at, known(tracks)), out: ["Everything up-to-date", ...tied], note: "Semua commit di laptop ini sudah ada di GitHub. Yang belum di-commit tidak ikut terkirim." };
  if (theirs && !before(repo.commits, mine).has(theirs)) {
    const unseen = !(theirs in repo.commits), here = name === head;
    refuse([`To ${hub.url}`, ` ! [rejected]        ${line} (${unseen ? "fetch first" : "non-fast-forward"})`, `error: failed to push some refs to '${hub.url}'`,
      ...(unseen ? ["hint: Updates were rejected because the remote contains work that you do not", "hint: have locally. This is usually caused by another repository pushing to", "hint: the same ref. If you want to integrate the remote changes, use", "hint: 'git pull' before pushing again."]
        : here ? ["hint: Updates were rejected because the tip of your current branch is behind", "hint: its remote counterpart. If you want to integrate the remote changes,", "hint: use 'git pull' before pushing again."]
        : ["hint: Updates were rejected because a pushed branch tip is behind its remote", "hint: counterpart. If you want to integrate the remote changes, use 'git pull'", "hint: before pushing again."]),
      "hint: See the 'Note about fast-forwards' in 'git push --help' for details."], "Di GitHub ada commit yang belum ada di laptop ini. Ambil dulu dengan git pull, lalu push lagi.");
  }
  const next: World = { ...world, hubs: { ...world.hubs, [hub.url]: { head: hub.head, commits: taken(hub.commits, repo.commits, [mine]), branches: { ...hub.branches, [name]: mine } } } };
  return { world: keep({ ...at, world: next }, known(tracks)), out: [`To ${hub.url}`, theirs ? `   ${`${short(theirs)}..${short(mine)}`.padEnd(17)} ${line}` : arrow("*", "[new branch]", name, name), ...tied], note: `Commit di ${name} sekarang ada juga di GitHub.` };
}
function pull(at: At): Done {
  const { desk, repo, args } = at, { head, merging } = repo, [side, named, more] = args.filter((one) => !one.startsWith("-")), blend = args.includes("--no-rebase");
  noSwitch(args, ["--no-rebase"]);
  if (more) unused("git pull untuk beberapa branch sekaligus");
  if (merging && Object.keys(merging.clash).length) refuse([...STUCK("Pulling"), "fatal: Exiting because of an unresolved conflict."], "Konflik yang tadi belum selesai. Bereskan dulu, lalu git add dan git commit.");
  if (merging) refuse(["error: You have not concluded your merge (MERGE_HEAD exists).", "hint: Please, commit your changes before merging.", "fatal: Exiting because of unfinished merge."], "Penggabungan yang tadi tinggal ditutup dengan git commit.");
  const far = side || repo.origin ? reach(at, side ?? "origin") : undefined, wanted = named ?? (repo.tracks.includes(head) ? head : undefined);
  if (named && !(named in far!.branches)) refuse(`fatal: couldn't find remote ref ${named}`, `Di GitHub tidak ada branch bernama ${named}.`);
  const mine = repo.origin?.branches ?? {}, news = far ? Object.keys(far.branches).sort().filter((name) => (!named || name === named) && far.branches[name] !== mine[name]) : [], shown = named ? [named, ...news] : news;
  const wide = Math.max(10, ...shown.map((name) => name.length));
  const line = (name: string) => (mine[name] ? `   ${`${short(mine[name])}..${short(far!.branches[name]!)}`.padEnd(17)} ${name.padEnd(wide)} -> origin/${name}` : arrow("*", "[new branch]", name.padEnd(wide), `origin/${name}`));
  const first = shown.length ? [`From ${plain(far!.url)}`, ...(named ? [arrow("*", "branch", named.padEnd(wide), "FETCH_HEAD")] : []), ...news.map(line)] : [];
  const seen: Repo = far ? { ...repo, commits: taken(repo.commits, far.commits, news.map((name) => far.branches[name]!)), origin: { ...repo.origin!, branches: { ...mine, ...Object.fromEntries(news.map((name) => [name, far.branches[name]!])) }, ...(!named && far.branches[far.head] && { head: far.head }) } } : repo;
  const after = { ...at, repo: seen, world: keep(at, seen) }, id = wanted && far?.branches[wanted];
  if (!id) return refuse([...first, "There is no tracking information for the current branch.", "Please specify which branch you want to merge with.", "See git-pull(1) for details.", "", "    git pull <remote> <branch>", "",
    "If you wish to set tracking information for this branch you can do so with:", "", `    git branch --set-upstream-to=${Object.keys(seen.origin?.branches ?? {}).length ? "origin/<branch>" : "<remote>/<branch>"} ${head}`, ""],
  repo.origin ? `Branch ${head} belum punya pasangan di GitHub, jadi Git tidak tahu mau mengambil dari mana.` : "Repo ini belum terhubung ke mana pun. Sambungkan dengan git remote add origin, lalu alamatnya.", after.world);
  if (!tip(repo)) {
    guard(desk, seen, seen.commits[id]!.files, "merge", first);
    const [files, index] = arrive(desk, seen, seen.commits[id]!.files);
    return { world: keep(after, { ...seen, index, branches: { ...seen.branches, [head]: id } }, files), out: first, note: "Commit dari GitHub sekarang ada di laptop ini juga." };
  }
  if (!blend && !before(seen.commits, tip(repo)).has(id) && !before(seen.commits, id).has(tip(repo)!)) refuse([...first, "hint: You have divergent branches and need to specify how to reconcile them.", "hint: You can do so by running one of the following commands sometime before", "hint: your next pull:", "hint:",
    "hint:   git config pull.rebase false  # merge", "hint:   git config pull.rebase true   # rebase", "hint:   git config pull.ff only       # fast-forward only", "hint:", 'hint: You can replace "git config" with "git config --global" to set a default', "hint: preference for all repositories. You can also pass --rebase, --no-rebase,",
    "hint: or --ff-only on the command line to override the configured default per", "hint: invocation.", "fatal: Need to specify how to reconcile divergent branches."], "Di laptop ini dan di GitHub sama-sama ada commit baru. Gabungkan dengan git pull --no-rebase.", after.world);
  const forward = before(seen.commits, id).has(tip(repo)!) && id !== tip(repo);
  try {
    const done = join(after, id, id, `Merge branch '${wanted}' of ${plain(far!.url)}${into(repo)}`, first);
    return forward ? { ...done, note: "Commit baru dari GitHub sudah masuk ke folder ini." } : done;
  }
  // What was fetched stays, also when the merge after it could not start.
  catch (stop) { if (stop instanceof Refused && !stop.world) throw new Refused(stop.out, stop.note, after.world); throw stop; }
}

const inRepo: Record<string, (at: At) => Done> = { status, add, commit, log, diff, restore, branch, switch: goTo, merge, remote, push, pull };
const anywhere: Record<string, (at: Omit<At, "repo">) => Done> = { init, clone };
const known = [...Object.keys(anywhere), ...Object.keys(inRepo)];
/** Real, and left out here. `checkout` is what older pages use for two of the commands above. */
const others = "am apply archive bisect blame cherry-pick clean config describe fetch gc grep help mv rebase reflog reset revert rm show stash submodule tag worktree".split(" ");

/** How many letters to change, add, leave out or swap to get from one word to another. */
function apart(a: string, b: string) {
  const far = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i || j ? i + j : 0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    far[i]![j] = Math.min(far[i - 1]![j]! + 1, far[i]![j - 1]! + 1, far[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) far[i]![j] = Math.min(far[i]![j]!, far[i - 2]![j - 2]! + 1);
  }
  return far[a.length]![b.length]!;
}
const nearest = (word: string, all: string[]) => all.map((one) => ({ one, far: apart(word.toLowerCase(), one) })).filter(({ far }) => far <= 2).sort((a, b) => a.far - b.far)[0]?.one;

function answer(world: World, who: string, line: string): Done {
  const words = [...line.trim().matchAll(/(?:"[^"]*"|'[^']*'|[^\s"'])+|["']/g)].map(([word]) => word);
  if (words.some((word) => (word.match(/["']/g)?.length ?? 0) % 2)) refuse([], "Tanda kutipnya belum ditutup.");
  const [program = "", name, ...args] = words.map((word) => word.replace(/"([^"]*)"|'([^']*)'/g, "$1$2")), desk = world.desks[who]!;
  if (program !== "git") {
    if (!program) refuse([], "Belum ada perintahnya.");
    refuse(`bash: ${program}: command not found`, known.includes(program) ? `Awali dengan git, jadi git ${program}.` : nearest(program, ["git"]) ? "Tulis git, huruf kecil semua." : "Di sini cuma ada perintah git.");
  }
  if (name === undefined) return refuse([], "Sesudah git harus ada perintahnya, misalnya git status.");
  if (name === "checkout") refuse([], "git checkout itu cara lama. Pakai git switch untuk pindah branch, dan git restore untuk mengembalikan file.");
  if (others.includes(name)) unused(`git ${name}`);
  if (!known.includes(name)) {
    const near = nearest(name, known);
    refuse([`git: '${name}' is not a git command. See 'git --help'.`, ...(near ? ["", "The most similar command is", `\t${near}`] : [])], near ? `Mungkin maksudmu git ${near}.` : `Git tidak punya perintah ${name}.`);
  }
  if (name in anywhere) return anywhere[name]!({ world, who, desk, args });
  if (!desk.repo) return refuse("fatal: not a git repository (or any of the parent directories): .git", "Folder ini belum jadi repo. Jalankan git init dulu.");
  return inRepo[name]!({ world, who, desk, repo: desk.repo, args });
}
/** One command, typed by one person in their own folder. */
export function run(world: World, who: string, line: string): Reply {
  const later = (one: World) => ({ ...one, clock: one.clock + 60 });
  try {
    const { world: next = world, out = [], note } = answer(world, who, line);
    return { world: later(next), out: out.join("\n"), ok: true, note };
  } catch (stop) {
    if (stop instanceof Refused) return { world: later(stop.world ?? world), out: stop.out.join("\n"), ok: false, note: stop.note };
    throw stop;
  }
}
/** Several commands in a row, to set a scene. One that fails is a mistake in the lesson, so it stops everything. */
export const play = (world: World, who: string, ...lines: string[]) => lines.reduce((now, line) => {
  const reply = run(now, who, line);
  if (!reply.ok) throw new Error(`${line}: ${reply.note}`);
  return reply.world;
}, world);
