import { ClearLines } from "../toys/git/ClearLines";
import { Recall } from "./Ingat";
import { Dial, GuessGit, OrderGit, WorkGit } from "./Perintah";
import { besideMain, change, go, headOf, keep, recipe, repoIn, soupIn, soupOn, taste } from "./resep";
import type { SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { branchQuestions } from "./teori-branch";
import { stateOf, type World } from "../toys/git/repo";

const home = recipe(), hot = (text: string) => `${text}cabai 5`;
const spicy = keep(change(go(home, "git switch -c pedas"), hot), "Tambah cabai");
const LeaveIt = (props: SceneProps) => (
  <GuessGit {...props} id="sup-pedas" title="Sup pedas percobaan" start={spicy} look={taste} lines brief commands={["git switch main"]}
    ask="Dini membuat branch pedas dari main, lalu commit cabai 5 di sana. Commit cuma masuk ke branch yang sedang dipakai. Isi folder mengikuti branch itu." todo="Tebak isi sup.txt di folder sesudah pindah ke main."
    guesses={[
      { text: "Ada baris cabai 5", no: "Commit cabai masuk ke pedas. main tidak ikut berubah.", belief: ["Commit masuk ke semua branch", "Commit cuma masuk ke branch yang sedang dipakai"] },
      { text: "Tidak ada baris cabai" },
      { text: "sup.txt tidak ada di folder", no: "sup.txt sudah ada di main sebelum pedas dibuat, jadi file-nya tetap ada.", belief: ["Pindah branch mengosongkan folder", "Isi folder diganti dengan versi di branch tujuan"] },
    ]}
    done={<p><b>Pas.</b> main masih memegang resep lama. Cabainya aman di branch pedas.</p>} />
);

// Neutral names on purpose: with a telling name nobody would look in the folder.
const hidden = go(keep(change(go(keep(change(go(home, "git switch -c coba-1"), hot), "Percobaan pertama"), "git switch main", "git switch -c coba-2"), (text) => `${text}gula 2 sendok`), "Percobaan kedua"), "git switch main");
const FindSugar = (props: SceneProps) => (
  <WorkGit {...props} id="cari-gula" title="Gulanya ditaruh di mana?" start={hidden} named shut="3 branch: main, coba-1, dan coba-2." buttons={["git switch main", "git switch coba-1", "git switch coba-2"]}
    ask="Raka pernah commit gula 2 sendok di salah satu branch. Isi sup.txt di folder berganti tiap kali kamu pindah." todo="Pindah sampai gulanya kelihatan, lalu tekan tombol di bawah."
    hints={["Pindah satu per satu, lalu baca baris terakhir sup.txt."]} edit={(git) => <ClearLines file="sup.txt" text={git.desk.files["sup.txt"]!} still onWrite={() => {}} />}
    claim={{ label: "Gulanya ada di branch ini", check: (world) => ({ main: "sup.txt di main tidak punya baris gula. Coba branch lain.", "coba-1": "Yang ada di coba-1 itu cabai 5. Coba branch lain." })[headOf(world)] }}
    judge={() => ({ goals: [] })}
    done={<p><b>Ketemu di coba-2.</b> Pindah branch tidak menghapus apa-apa. Nama seperti “manis” akan lebih gampang dicari daripada coba-2.</p>} />
);

const BranchTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const NEW = "git switch -c pedas", ADD = "git add sup.txt", COMMIT = 'git commit -m "Tambah cabai"', HOME = "git switch main";
const KeepApart = (props: SceneProps) => (
  <OrderGit {...props} id="cabai-aman" title="Cabainya di tempat sendiri" start={change(home, hot)} look={taste} named lines pieces={[COMMIT, HOME, ADD, NEW]}
    ask="Dini sudah menulis cabai 5 di sup.txt, tapi belum commit. Commit itu harus masuk ke branch baru bernama pedas." todo="Susun perintahnya supaya cabai cuma ada di pedas, dan kamu berakhir di main."
    hints={["Buat branch-nya sebelum commit.", "git switch main paling akhir, sesudah cabainya di-commit."]}
    judge={({ world, reply }, lines) => {
      const kept = soupOn(world, "pedas").includes("cabai"), clean = !soupOn(world, "main").includes("cabai"), at = (line: string) => lines.indexOf(line), early = (a: string, b: string) => at(a) >= 0 && (at(b) < 0 || at(a) < at(b));
      return {
        goals: [["Cabai ada di commit branch pedas", kept], ["main tetap tanpa cabai", clean && !(headOf(world) === "main" && soupIn(world).includes("cabai"))], ["Kamu berada di main", headOf(world) === "main"]],
        wrong: !reply!.ok ? (early(COMMIT, ADD) ? "Staging masih kosong di baris itu, jadi Git menolak." : reply!.note)
          : !clean ? (early(COMMIT, NEW) ? "Waktu commit jalan, kamu masih di main. Cabainya masuk ke main." : "Kamu sudah kembali ke main sebelum commit, jadi cabainya ikut terbawa dan masuk ke main.")
          : kept && headOf(world) === "pedas" ? "Cabainya sudah di pedas. Tinggal pindah ke main."
          : at(NEW) >= 0 && headOf(world) === "main" && soupIn(world).includes("cabai") ? "Cabainya belum di-commit, jadi masih ikut terbawa ke main."
          : "Masih ada perintah yang belum dipakai.",
      };
    }}
    done={<p><b>Aman.</b> Resep di main tidak tersentuh, dan percobaannya sudah jadi commit di pedas.</p>} />
);

const three = go(keep(change(go(spicy, HOME, "git switch -c manis"), (text) => `${text}gula 2 sendok`), "Tambah gula"), "git switch pedas");
const BackToMain = (props: SceneProps) => (
  <WorkGit {...props} id="salah-branch" title="Garam untuk resep utama" start={three} look={taste} shown={["git branch"]} named lines pieces={[["git", "switch", "branch", "commit", "-c"], ["main", "manis", "pedas"]]}
    ask="Nenek minta garam di resep utama diubah. Resep utama ada di main, dan belum ada yang berubah di folder." todo="Tulis satu perintah supaya commit berikutnya masuk ke main."
    hints={["Tanda * masih di pedas.", "Kamu perlu pindah, dan branch-nya sudah ada.", "git switch main"]}
    judge={(world, last) => {
      const here = headOf(world), line = last?.line ?? "";
      return {
        goals: [["Commit berikutnya masuk ke main", here === "main"]],
        ...(here !== "main" && here !== "pedas" && { wrong: `Sekarang kamu di ${here}, dan commit berikutnya masuk ke sana.` }),
        ...(line.includes("-c main") ? { tell: "Branch main sudah ada. Huruf -c cuma untuk membuat yang baru." } : line === "git branch main" ? { tell: "git branch dengan nama membuat branch, dan main sudah ada. Untuk pindah, pakai git switch." }
          : line === "git branch" && last ? { tell: "Ini cuma menampilkan daftar. Kamu masih di pedas." } : line === "git switch pedas" ? { tell: "Kamu memang sudah di pedas. Yang dicari main." } : {}),
      };
    }}
    done={<p><b>Kamu di main.</b> Commit berikutnya masuk ke resep utama.</p>} />
);

/** What someone tried on a branch of their own. */
const triedOn = (world: World) => Object.keys(repoIn(world).branches).find((name) => name !== "main" && !soupOn(world, name).includes("air 2 "));
const branchIn = (world: World) => Object.keys(repoIn(world).branches).find((name) => name !== "main");
const TryWater = (props: SceneProps) => (
  <WorkGit {...props} id="kuah-banyak" title="Percobaan Raka" start={home} look={taste} named lines pieces={[["git", "switch", "-c", "branch", "add", "commit", "status", "-m"], ["sup.txt", "main", "kuah-baru", "coba-air", '"Ubah air"']]}
    ask="Raka mau mencoba sup dengan air lebih banyak atau lebih sedikit. Resep di main tidak boleh berubah." todo="Buat branch baru, ubah airnya, commit di sana, lalu kembali ke main."
    hints={["Mulai dari git switch -c, lalu nama branch-nya.", "Ubah airnya, lalu add dan commit.", "Terakhir git switch main."]}
    edit={(git, solved) => solved ? undefined : <Dial git={git} file="sup.txt" word="air" unit="liter" />}
    note={(last, world) => besideMain(last, repoIn(world), branchIn(world))}
    judge={(world) => {
      const own = branchIn(world), others = !!own, tried = triedOn(world), still = soupOn(world, "main") === soupOn(home, "main"), { ready, changed } = stateOf(world.desks.dini!, repoIn(world)), loose = ready.length + changed.length > 0, main = headOf(world) === "main";
      return {
        goals: [["Branch baru sudah ada", others], ["Air yang baru ada di commit branch itu", !!tried], ["main tetap 2 liter, dan kamu ada di sana", still && main && !loose && others]],
        ...(own && !still && repoIn(world).branches[own] === repoIn(world).branches.main ? { wrong: "Percobaannya kamu gabungkan ke main, jadi resep di main ikut berubah. Biarkan di branch-nya saja." }
          : !still ? { wrong: own ? `Commit-nya masuk ke main, karena kamu masih di sana. Pindah dulu ke ${own}, baru commit.` : "Commit-nya masuk ke main, karena kamu belum pindah waktu itu. Buat branch-nya dulu.", belief: ["Membuat branch sekalian memindahkan commit ke sana", "Commit masuk ke branch yang sedang dipakai"] as [string, string] }
          : others && !tried && main && loose ? { tell: "Perubahan airnya sekarang ada di main. Pindah ke branch-mu, lalu commit di sana." } : {}),
      };
    }}
    done={<p><b>Dua resep, satu folder.</b> Percobaannya bisa dibuka lagi kapan saja dengan git switch.</p>} />
);

const BranchRecall = (props: SceneProps) => <Recall {...props} asked={branchQuestions} />;

export const scenes = [LeaveIt, FindSugar, BranchTheory, KeepApart, BackToMain, TryWater, BranchRecall];
export { branchCards as theory } from "./teori-branch";
