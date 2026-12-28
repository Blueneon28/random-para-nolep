import { before, type World } from "../toys/git/repo";
import { Recall } from "./Ingat";
import { Dial, GuessGit, OrderGit, WorkGit } from "./Perintah";
import { besideMain, change, go, headOf, keep, recipe, repoIn, soupOn, taste } from "./resep";
import type { SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { mergeQuestions } from "./teori-merge";

const home = recipe(), hot = (text: string) => `${text}cabai 5`;
const spicy = keep(change(go(home, "git switch -c pedas"), hot), "Tambah cabai");
const two = keep(change(go(spicy, "git switch main"), (text) => text.replace("air 2", "air 3")), "Tambah air");
const both = (world: World) => { const text = soupOn(world, "main"); return text.includes("air 3") && text.includes("cabai 5"); };
const WhichChanges = (props: SceneProps) => (
  <GuessGit {...props} id="cabai-ke-main" title="Yang berubah yang mana?" start={two} look={taste} lines brief commands={["git merge pedas"]}
    ask="Kamu sedang di main. git merge membawa commit dari branch yang disebut ke branch yang sedang dipakai. Branch yang disebut tidak berubah." todo="Tebak branch mana yang isinya berubah."
    guesses={[
      { text: "Cuma main" },
      { text: "Cuma pedas", no: "Arahnya terbalik. pedas yang disebut, jadi commit-nya dibawa ke main.", belief: ["git merge pedas mengirim commit ke pedas", "git merge pedas membawa commit dari pedas ke sini"] },
      { text: "main dan pedas", no: "main memang berubah, tapi pedas tetap. Lihat, airnya di sana masih 2 liter.", belief: ["Merge menyamakan dua branch", "Cuma branch yang sedang dipakai yang berubah"] },
    ]}
    done={<p><b>Pas.</b> main sekarang punya air 3 liter dan cabai 5. pedas masih seperti tadi.</p>} />
);

const FromWhere = (props: SceneProps) => (
  <WorkGit {...props} id="arah-merge" title="Dari mana ke mana?" start={go(two, "git switch pedas")} look={taste} named lines buttons={["git switch main", "git switch pedas", "git merge main", "git merge pedas"]}
    ask="Sekarang kamu di pedas. main punya air 3 liter, dan pedas punya cabai 5." todo="Jalankan perintahnya sampai main punya air 3 liter dan cabai 5."
    hints={["Yang mau diubah main, jadi kamu harus berada di sana.", "git switch main, lalu git merge pedas."]}
    judge={(world, last) => ({ goals: [["main punya air 3 liter dan cabai 5", both(world)]], ...(last?.line === "git merge main" && headOf(world) === "pedas" && { tell: "Commit main dibawa ke pedas. main sendiri belum berubah." }) })}
    done={<p><b>Menyatu di main.</b> Yang menentukan arahnya tempatmu berdiri waktu merge.</p>} />
);

const MergeTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const MERGE = "git merge pedas", ADD = "git add sup.txt", COMMIT = 'git commit -m "Tambah cabai"', HOME = "git switch main";
const ToMain = (props: SceneProps) => (
  <OrderGit {...props} id="sampai-main" title="Sampai ke resep utama" start={change(go(home, "git switch -c pedas"), hot)} look={taste} named lines pieces={[MERGE, COMMIT, HOME, ADD]}
    ask="Kamu di pedas, dan cabai 5 belum di-commit. Commit-nya harus dibuat di pedas dulu, lalu dibawa ke main." todo="Susun perintahnya sampai cabai ada di dua branch."
    hints={["Selesaikan dulu urusan di pedas: add, lalu commit.", "Sesudah itu pindah ke main, baru merge."]}
    judge={({ world, reply }, lines) => {
      const at = (line: string) => lines.indexOf(line), early = (a: string, b: string) => at(a) >= 0 && (at(b) < 0 || at(a) < at(b)), there = soupOn(world, "pedas").includes("cabai"), here = soupOn(world, "main").includes("cabai");
      return {
        goals: [["Cabai di-commit di pedas", there], ["Cabai juga ada di main", here]],
        wrong: !reply!.ok ? (early(COMMIT, ADD) ? "Staging masih kosong di baris itu, jadi Git menolak." : reply!.note)
          : here && !there ? "Cabainya ikut terbawa ke main dan di-commit di sana. Di pedas malah tidak ada."
          : early(MERGE, COMMIT) ? "Cabainya belum jadi commit, jadi belum ada yang bisa dibawa."
          : early(MERGE, HOME) ? "Waktu merge jalan, kamu masih di pedas. Pindah ke main dulu."
          : "Masih ada perintah yang belum dipakai.",
      };
    }}
    done={<p><b>Sampai di main.</b> Merge cuma membawa commit, jadi cabainya harus di-commit dulu.</p>} />
);

const three = go(keep(change(go(spicy, HOME, "git switch -c manis"), (text) => `${text}gula 2 sendok`), "Tambah gula"), HOME);
const OnlySugar = (props: SceneProps) => (
  <WorkGit {...props} id="cuma-gula" title="Gulanya dulu" start={three} look={taste} shown={["git branch"]} named lines pieces={[["git", "merge", "switch", "add", "commit"], ["main", "manis", "pedas"]]}
    ask="Branch manis berisi gula 2 sendok, dan branch pedas berisi cabai 5. Nenek baru setuju dengan gulanya." todo="Tulis satu perintah supaya main dapat gula, tanpa cabai."
    hints={["Tanda * sudah di main, jadi tidak perlu pindah.", "Sebut branch yang berisi gula.", "git merge manis"]}
    judge={(world, last) => {
      const main = soupOn(world, "main"), chili = main.includes("cabai");
      return {
        goals: [["main punya gula", main.includes("gula")], ["main tetap tanpa cabai", !chili]],
        ...(chili ? { wrong: "Yang masuk malah cabai. Gula ada di branch manis." } : headOf(world) !== "main" ? { wrong: `Kamu pindah ke ${headOf(world)}, dan main belum berubah.` } : last?.line === "git merge main" ? { tell: "Kamu sudah di main, jadi tidak ada yang baru. Sebut branch yang berisi gula." } : {}),
      };
    }}
    done={<p><b>Gulanya masuk.</b> pedas tetap menunggu di branch-nya sendiri.</p>} />
);

const offered = go(keep(change(go(home, "git switch -c raka"), (text) => `${text}seledri 1`), "Tambah seledri"), HOME);
/** The learner's own branch, once there is one. */
const ownIn = (world: World) => Object.keys(repoIn(world).branches).find((name) => name !== "main" && name !== "raka");
/** Which way the two came together, read from the commits themselves. */
function howJoined(world: World) {
  const { commits, branches } = repoIn(world), joins = [...before(commits, branches.main)].filter((id) => commits[id]!.parents.length > 1), one = commits[joins[0] ?? ""], [, inside] = / into (\S+)$/.exec(one?.message ?? "") ?? [];
  return !one ? "Kali ini main cukup maju, jadi tidak ada commit penyatu."
    : joins.length > 1 ? "main sekarang berisi commit dari dua branch."
    : inside ? `Keduanya menyatu dulu di ${inside}, lalu main tinggal maju.`
    : "Yang pertama masuk tinggal maju. Yang kedua membuat commit penyatu, karena main sudah berubah.";
}
const TwoIdeas = (props: SceneProps) => (
  <WorkGit {...props} id="dua-usul" title="Dua usul sekaligus" start={offered} look={taste} named lines pieces={[["git", "switch", "-c", "branch", "merge", "add", "commit", "status", "-m"], ["sup.txt", "main", "raka", "coba-air", '"Ubah air"']]}
    ask="Raka sudah commit seledri di branch raka. Kamu mau mengusulkan jumlah air yang lain, di branch-mu sendiri." todo="Commit air yang baru di branch-mu, lalu bawa branch-mu dan branch raka ke main."
    hints={["Mulai dengan git switch -c coba-air, lalu ubah airnya.", "Sesudah commit, pindah ke main.", "Dari main: git merge coba-air, lalu git merge raka."]}
    edit={(git, solved) => solved ? undefined : <Dial git={git} file="sup.txt" word="air" unit="liter" />}
    note={(last, world) => besideMain(last, repoIn(world), ownIn(world))}
    judge={(world, last, log) => {
      // Git names the branch a commit went to: [coba-air 66e68d2] Ubah air.
      const places = log.flatMap(({ ok, line, out }) => (ok && line.includes(" commit ") ? [/^\[(\S+) /.exec(out)?.[1]] : [])), repo = repoIn(world), inMain = before(repo.commits, repo.branches.main);
      const made = ownIn(world), tried = Object.keys(repo.branches).filter((name) => name !== "main" && name !== "raka" && places.includes(name)), own = tried.find((name) => inMain.has(repo.branches[name]!)) ?? tried[0], mine = !!own && inMain.has(repo.branches[own]!), his = inMain.has(repo.branches.raka!), water = (branch: string) => /air \d+/.exec(soupOn(world, branch))?.[0];
      const apart = `Air di main berubah, tapi bukan dari ${own}. Gabungkan branch-mu dengan git merge.`;
      return {
        goals: [["Air yang baru di-commit di branch-mu", !!own && water(own) !== "air 2"], ["Branch-mu sudah digabung ke main", mine], ["Branch raka sudah digabung ke main", his]],
        ...(places.includes("raka") && !own ? { wrong: `Airnya kamu commit di branch raka. ${made ? `Pindah dulu ke ${made}, baru commit.` : "Buat branch-mu sendiri."}` }
          : places.includes("main") && !own ? { wrong: made ? `Commit-nya masuk ke main, karena kamu masih di sana. Pindah dulu ke ${made}, baru commit.` : "Airnya sudah di main, tapi tidak lewat branch-mu. Buat branch-nya dulu." }
          // Two different numbers would clash, and this exercise has no way to clear that up.
          : places.includes("main") && own && !mine && water("main") !== "air 2" ? (water("main") === water(own) ? { tell: apart } : { wrong: apart })
          : last?.ok && last.line.includes(" merge ") && headOf(world) !== "main" ? { tell: last.out.startsWith("Already") ? `Tidak ada yang digabung, karena kamu masih di ${headOf(world)}. Pindah ke main dulu.` : "Yang dapat commit-nya branch tempatmu berada. Pindah ke main, lalu merge lagi." }
          : own && mine !== his ? { tell: "main sudah punya satu usul. Yang satu lagi belum di-merge." } : {}),
      };
    }}
    done={(world) => <p><b>Dua usul, satu resep.</b> {howJoined(world)}</p>} />
);

const MergeRecall = (props: SceneProps) => <Recall {...props} asked={mergeQuestions} />;

export const scenes = [WhichChanges, FromWhere, MergeTheory, ToMain, OnlySugar, TwoIdeas, MergeRecall];
export { mergeCards as theory } from "./teori-merge";
