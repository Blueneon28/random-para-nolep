import type { Look } from "../toys/git/Places";
import { type Desk, type Files, history, newWorld, put, type Repo, stateOf, tip } from "../toys/git/repo";
import { play } from "../toys/git/run";
import { Recall } from "./Ingat";
import { Dial, GuessGit, OrderGit, WorkGit } from "./Perintah";
import type { SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { commitQuestions } from "./teori-commit";

const SOUP = "Sup Nenek\nair 2 liter\nwortel 2\nkentang 3\ngaram 1 sendok", LIST = "wortel\nkentang";
const folder = (files: Files) => newWorld({ dini: { path: "/home/dini/resep", files } });
const lineOf = (text: string, word: string) => text.split("\n").find((line) => line.startsWith(word));
const salt: Look = (file, text) => (file === "sup.txt" ? lineOf(text, "garam") : undefined);
const commitsOf = ({ repo }: Desk) => (repo ? history(repo.commits, tip(repo)) : []);
/** The files a commit changed, compared with the one before it. */
const touched = (repo: Repo, id: string) => { const { files, parents } = repo.commits[id]!, old = parents[0] ? repo.commits[parents[0]]!.files : {}; return Object.keys(files).filter((file) => files[file] !== old[file]).sort().join(" "); };

const twoFiles = play(folder({ "sup.txt": SOUP, "belanja.txt": LIST }), "dini", "git init");
const WhatIsKept = (props: SceneProps) => (
  <GuessGit {...props} id="resep-sup" title="Resep sup Nenek" start={twoFiles} commands={["git add sup.txt", 'git commit -m "Resep sup"']}
    ask="Folder Dini berisi sup.txt dan belanja.txt. git add menyiapkan file yang disebut. git commit memasukkan yang sudah disiapkan ke riwayat." todo="Tebak file mana yang masuk riwayat."
    guesses={[
      { text: "Cuma sup.txt" },
      { text: "Cuma belanja.txt", no: "git add menyebut sup.txt. belanja.txt masih di folder dan belum disiapkan.", belief: ["git add menyisihkan file supaya tidak ikut", "git add memilih file yang ikut"] },
      { text: "sup.txt dan belanja.txt", no: "belanja.txt memang satu folder, tapi tidak disebut di git add. Commit melewatinya.", belief: ["Commit mengambil semua yang ada di folder", "Commit cuma mengambil yang sudah disiapkan dengan git add"] },
    ]}
    done={<p><b>Pas.</b> Cuma sup.txt yang disiapkan, jadi cuma itu yang masuk riwayat. belanja.txt tetap ada di folder.</p>} />
);

const saltier = put(play(folder({ "sup.txt": SOUP }), "dini", "git init", "git add .", 'git commit -m "Resep sup"'), "dini", "sup.txt", SOUP.replace("garam 1", "garam 2"));
const TryTheOrder = (props: SceneProps) => (
  <WorkGit {...props} id="garam" title="Garamnya kurang" start={saltier} look={salt} buttons={["git status", "git add sup.txt", 'git commit -m "Tambah garam"']}
    ask="Nenek minta garamnya 2 sendok, dan Dini sudah mengubah sup.txt di folder. Riwayatnya masih berisi versi 1 sendok." todo="Jalankan perintahnya sampai versi 2 sendok masuk riwayat."
    hints={["Riwayat cuma menerima yang sudah disiapkan.", "Jalankan git add sup.txt, lalu git commit."]}
    judge={(world) => ({ goals: [["Versi 2 sendok ada di riwayat", !!commitsOf(world.desks.dini!)[0]?.files["sup.txt"]?.includes("garam 2")]] })}
    done={<p><b>Masuk riwayat.</b> Versi 1 sendok juga masih ada, di commit sebelumnya.</p>} />
);

const CommitTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const POTATO = 'git commit -m "Tambah kentang"', CELERY = 'git commit -m "Catat seledri"';
const twoJobs = put(put(play(folder({ "sup.txt": SOUP, "belanja.txt": LIST }), "dini", "git init", "git add .", 'git commit -m "Resep sup"'), "dini", "sup.txt", SOUP.replace("kentang 3", "kentang 4")), "dini", "belanja.txt", `${LIST}\nseledri`);
const TwoCommits = (props: SceneProps) => (
  <OrderGit {...props} id="dua-commit" title="Dua urusan, dua commit" start={twoJobs} named pieces={[CELERY, "git add sup.txt", POTATO, "git add belanja.txt"]}
    look={(file, text) => (file === "sup.txt" ? lineOf(text, "kentang") : lineOf(text, "seledri"))}
    ask="Dini menambah kentang di sup.txt dan mencatat seledri di belanja.txt. Isi tiap commit harus cocok dengan pesannya." todo="Ketuk perintahnya sampai urutannya benar, lalu jalankan."
    hints={["Tiap commit butuh git add sendiri sebelum dijalankan.", "Mulai dari git add sup.txt, lalu commit Tambah kentang."]}
    judge={({ desk, reply, at }, lines) => {
      const repo = desk.repo!, holds = (message: string) => { const one = commitsOf(desk).find((commit) => commit.message === message); return one && touched(repo, one.id); };
      const potato = holds("Tambah kentang"), celery = holds("Catat seledri"), adds = lines.slice(0, at).filter((line) => line.includes(" add ")).length, commits = lines.slice(0, at).length - adds;
      return {
        goals: [["Commit Tambah kentang cuma berisi sup.txt", potato === "sup.txt"], ["Commit Catat seledri cuma berisi belanja.txt", celery === "belanja.txt"]],
        wrong: !reply!.ok ? (adds > commits ? "Dua file masuk staging bersamaan, jadi terbawa satu commit. Commit berikutnya tidak punya isi." : "Staging masih kosong di baris itu, jadi Git menolak.")
          : (potato && potato.includes("belanja")) || (celery && celery.includes("sup")) ? (potato?.includes(" ") || celery?.includes(" ") ? "Dua file masuk staging bersamaan, jadi terbawa satu commit." : `Commit ${potato?.includes("belanja") ? "Tambah kentang malah berisi belanja.txt" : "Catat seledri malah berisi sup.txt"}. Pasangkan pesannya dengan file yang benar.`)
          : "Masih ada perintah yang belum dipakai.",
      };
    }}
    done={<p><b>Rapi.</b> Sesudah commit, staging kosong lagi, jadi file berikutnya masuk commit sendiri.</p>} />
);

const left = play(put(put(put(play(folder({ "sup.txt": SOUP, "belanja.txt": LIST }), "dini", "git init", "git add .", 'git commit -m "Resep sup"'), "dini", "sup.txt", SOUP.replace("wortel 2", "wortel 3")), "dini", "belanja.txt", `${LIST}\nseledri`), "dini", "sandi.txt", "WiFi rumah: moci123"), "dini", "git add sup.txt");
const LeftBehind = (props: SceneProps) => (
  <WorkGit {...props} id="belum-ikut" title="belanja.txt ketinggalan" start={left} shown={["git status"]} named pieces={[["git", "add", "commit", "status", "-m"], [".", "sup.txt", "belanja.txt", "sandi.txt", '"Tambah wortel"']]}
    ask="Perubahan di sup.txt dan belanja.txt harus masuk satu commit. sandi.txt berisi sandi WiFi, jadi jangan sampai ikut." todo="Tulis satu perintah supaya staging berisi sup.txt dan belanja.txt saja."
    hints={["Cari file di bawah Changes not staged for commit.", "Pakai git add, lalu nama file itu.", "git add belanja.txt"]}
    judge={(world, last) => {
      const desk = world.desks.dini!, ready = stateOf(desk, desk.repo!).ready.map(([, file]) => file), both = ready.join(" ") === "belanja.txt sup.txt", extra = ready.includes("sandi.txt"), made = commitsOf(desk).length > 1;
      return {
        goals: [["sup.txt dan belanja.txt ada di staging", ready.includes("sup.txt") && ready.includes("belanja.txt")], ["sandi.txt tidak ikut", !extra]],
        ...(last?.ok && !both && !last.line.includes("status") && {
          wrong: made ? "Commit-nya jadi, tapi cuma berisi sup.txt. belanja.txt ketinggalan."
            : extra && ready.length > 2 ? "Titik mengambil semua file, jadi sandi.txt ikut masuk staging. Sebut nama file-nya saja."
            : extra ? "Itu file sandinya. Yang ketinggalan ada di bawah Changes not staged for commit."
            : last.line.includes("sup.txt") ? "sup.txt sudah di staging dari tadi. Yang belum itu belanja.txt." : undefined,
          ...(made ? { belief: ["Commit mengambil semua perubahan di folder", "Commit cuma mengambil yang ada di staging"] as [string, string] } : extra && ready.length > 2 ? { belief: ["Titik di git add cuma mengambil file yang sudah dikenal Git", "Titik berarti semua file di folder, termasuk yang baru"] as [string, string] } : {}),
        }),
        ...(last?.line.includes("status") && { tell: "Perintah ini cuma melihat, jadi staging belum berubah." }),
      };
    }}
    done={<p><b>Siap di-commit.</b> sandi.txt tetap di folder, di luar riwayat.</p>} />
);

const bare = folder({ "sup.txt": SOUP, "belanja.txt": LIST });
const FirstRepo = (props: SceneProps) => (
  <WorkGit {...props} id="repo-pertama" title="Repo pertamamu" start={bare} look={salt} named pieces={[["git", "init", "add", "commit", "status", "-m"], [".", "sup.txt", "belanja.txt", '"Resep pertama"', '"Ubah garam"']]}
    ask="Folder ini belum jadi repo. Riwayatnya nanti harus berisi dua versi sup.txt dengan garam yang berbeda." todo="Buat repo-nya, commit versi pertama, ubah garamnya, lalu commit lagi."
    hints={["Mulai dari git init, sekali saja.", "Tiap versi butuh git add, lalu git commit.", 'git init, git add ., git commit -m "Resep pertama", ubah garamnya, lalu add dan commit lagi.']}
    edit={(git, solved) => solved ? undefined : <Dial git={git} file="sup.txt" word="garam" unit="sendok" />}
    judge={(world, last) => {
      const desk = world.desks.dini!, all = commitsOf(desk), kept = all.map(({ files }) => files["sup.txt"]).filter((text) => text !== undefined), newest = all[0]?.files["sup.txt"], here = desk.files["sup.txt"];
      const staged = desk.repo?.index["sup.txt"], commit = last?.ok && last.line.includes("commit");
      return {
        goals: [["Folder sudah jadi repo", !!desk.repo], ["Versi pertama sup.txt ada di riwayat", kept.length > 0], ["Versi dengan garam lain juga ada di riwayat", new Set(kept).size > 1 && newest === here]],
        ...(commit && !kept.length ? { tell: "sup.txt belum pernah masuk riwayat. Siapkan dengan git add." }
          : staged !== undefined && staged !== here && (staged !== newest || (commit && all.length > 1)) ? { tell: "Git masih memegang garam dari waktu git add. Jalankan git add sekali lagi, lalu commit." } : {}),
      };
    }}
    done={<p><b>Repo pertamamu jadi.</b> Dua versinya tersimpan dan bisa diambil lagi. Di laptop, Git meminta nama dan emailmu dulu sebelum commit pertama.</p>} />
);

const CommitRecall = (props: SceneProps) => <Recall {...props} asked={commitQuestions} />;

export const scenes = [WhatIsKept, TryTheOrder, CommitTheory, TwoCommits, LeftBehind, FirstRepo, CommitRecall];
export { commitCards as theory } from "./teori-commit";
