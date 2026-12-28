import { useState } from "react";
import { Pane } from "../learning/Pane";
import { ClearLines, isTorn } from "../toys/git/ClearLines";
import { Places } from "../toys/git/Places";
import { type World } from "../toys/git/repo";
import { run } from "../toys/git/run";
import { useLatest } from "../toys/git/Terminal";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { Goals } from "./Jalankan";
import { GuessGit, OrderGit, WorkGit } from "./Perintah";
import css from "./konflik.module.css";
import { change, go, keep, lastOn, recipe, repoIn, soupIn, soupOn, SOUP } from "./resep";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { conflictQuestions } from "./teori-konflik";

/** Raka and Dini each commit their own version of the same place. */
function apart(start: World, raka: [from: string, to: string, message: string], dini: [from: string, to: string, message: string]) {
  const there = keep(change(go(start, "git switch -c raka"), (text) => text.replace(raka[0], raka[1])), raka[2]);
  return keep(change(go(there, "git switch main"), (text) => text.replace(dini[0], dini[1])), dini[2]);
}
const salt = (_: string, text: string) => (isTorn(text) ? "dua versi" : text.split("\n").filter((line) => /^(garam|tabur)/.test(line)).join(", ") || undefined);
const two = apart(recipe(), ["garam 1", "garam 3", "Garam 3 sendok"], ["garam 1", "garam 2", "Garam 2 sendok"]);
const Whose = (props: SceneProps) => (
  <GuessGit {...props} id="garam-siapa" title="Garam 2 atau 3?" start={two} look={salt} lines brief commands={["git merge raka"]}
    ask="main dan raka mengubah baris garam yang sama, dengan isi berbeda. Git cuma menggabungkan sendiri kalau bagian yang diubah berbeda." todo="Tebak yang dilakukan Git waktu perintah ini jalan."
    guesses={[
      { text: "Memakai garam 2 sendok", no: "Git tidak mendahulukan main. Baris yang sama diubah dua kali, jadi ia berhenti.", belief: ["Git mendahulukan branch yang sedang dipakai", "Kalau bagian yang sama diubah berbeda, Git menunggu kamu memilih"] },
      { text: "Memakai garam 3 sendok", no: "Git tidak mendahulukan branch yang disebut. Baris yang sama diubah dua kali, jadi ia berhenti.", belief: ["Git mendahulukan branch yang digabungkan", "Kalau bagian yang sama diubah berbeda, Git menunggu kamu memilih"] },
      { text: "Berhenti dan menunggu kamu memilih" },
    ]}
    done={<p><b>Pas.</b> Git menulis dua versinya di sup.txt, lalu menunggu.</p>} />
);

const torn = run(two, "dini", "git merge raka").world, WANT = SOUP.replace("garam 1", "garam 3");
/** What is still wrong with a cleaned up file, the most telling fault first. */
function faultIn(text: string, want: string, salts: { both: string; other: string }) {
  const has = text.trimEnd().split("\n"), need = want.split("\n");
  if (isTorn(text)) return "Masih ada baris tanda dari Git. Baris itu bukan bagian resep.";
  const pots = has.filter((line) => line.startsWith("garam"));
  if (pots.length > 1) return salts.both;
  if (pots.length && !need.includes(pots[0]!)) return salts.other;
  return "Ada baris resep yang ikut terbuang. Ketuk lagi untuk mengembalikannya.";
}
function PickALine(props: SceneProps) {
  const [text, write] = useState(soupIn(torn)), [checked, check] = useState<string>(), solved = checked === text && text.trimEnd() === WANT, miss = checked === text && !solved, last = useLatest(`${checked === text} ${solved}`);
  const lines = text.trimEnd().split("\n"), rest = WANT.split("\n").slice(0, 4).every((line) => lines.includes(line));
  return (
    <Scene {...props} id="pilih-garam" title="Kata Nenek, 3 sendok" solved={solved} miss={miss}
      ask="Git menulis dua versi garam di sup.txt, dan menambah tiga baris tanda. Nenek memilih 3 sendok." todo="Ketuk baris yang harus dibuang sampai resepnya bersih, lalu periksa."
      hints={["Tandanya berawalan <<<<<<<, =======, dan >>>>>>>.", "Buang tiga tanda itu dan garam 2 sendok."]}
      action={solved ? undefined : <ActionButton disabled={miss} onClick={() => check(text)}>Periksa resepnya</ActionButton>}
      say={solved || miss ? <><Goals list={[["Tinggal garam 3 sendok", lines.filter((line) => line.startsWith("garam")).join() === "garam 3 sendok"], ["Tidak ada tanda yang tertinggal", !isTorn(text)], ["Baris lain tetap lengkap", rest]]} />{solved ? <p><b>Bersih.</b> Tiga tandanya cuma pembatas dari Git, jadi ikut dibuang.</p> : <p>{faultIn(text, WANT, { both: "Masih ada dua baris garam. Nenek cuma memilih satu.", other: "Yang tersisa 2 sendok. Nenek memilih 3 sendok." })}</p>}</> : undefined}>
      <Pane className="case" label="Isi tiga tempat"><div data-fills="" className={css.wide}><Places desk={torn.desks.dini!} look={salt} named lines /></div></Pane>
      <div className="stack"><div ref={last} data-machine=""><ClearLines file="sup.txt" text={text} still={solved} onWrite={(now) => write(`${now}\n`)} /></div></div>
    </Scene>
  );
}

const ConflictTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun langkah" />;

const HAND = "Di sup.txt: sisakan air 4 liter, buang tandanya", ADD = "git add sup.txt", MERGE = "git merge raka", COMMIT = 'git commit -m "Pakai air 4 liter"';
const water = (_: string, text: string) => (isTorn(text) ? "dua versi" : text.split("\n").find((line) => line.startsWith("air")));
const wet = apart(recipe(), ["air 2", "air 4", "Air 4 liter"], ["air 2", "air 3", "Air 3 liter"]);
const StepByStep = (props: SceneProps) => (
  <OrderGit {...props} id="air-siapa" title="Sekarang airnya" start={wet} look={water} named lines pieces={[ADD, HAND, COMMIT, MERGE]}
    acts={{ [HAND]: (world) => change(world, (text) => text.replace(/<{7}.*\n.*\n={7}\n(.*\n)>{7}.*\n/, "$1")) }}
    ask="main memakai air 3 liter, dan raka memakai air 4 liter. Nenek memilih 4 liter. Satu langkah di bawah dikerjakan di dalam file." todo="Susun langkahnya dari merge sampai konfliknya selesai."
    hints={["Konfliknya baru muncul sesudah merge dijalankan.", "Bereskan file-nya, lalu add, lalu commit."]}
    judge={({ world }, lines) => {
      const at = (line: string) => lines.indexOf(line), early = (a: string, b: string) => at(a) >= 0 && (at(b) < 0 || at(a) < at(b)), text = soupOn(world, "main");
      return {
        goals: [["sup.txt berisi air 4 liter tanpa tanda", soupIn(world) === text && text.includes("air 4") && !isTorn(text)], ["Dua branch menyatu di satu commit", lastOn(world).parents.length === 2]],
        wrong: early(HAND, MERGE) ? "Belum ada tanda di sup.txt waktu itu, karena merge belum dijalankan."
          : at(MERGE) === lines.length - 1 ? "Konfliknya baru muncul di langkah terakhir, dan belum diselesaikan."
          : early(ADD, MERGE) || early(COMMIT, MERGE) ? "Konfliknya baru ada sesudah merge. Mulai dari git merge raka."
          : early(COMMIT, ADD) ? "Git masih menganggap sup.txt konflik sampai kamu menjalankan git add."
          : early(ADD, HAND) ? "Tandanya ikut masuk staging. Git tidak memeriksanya, jadi bereskan file-nya dulu."
          : "Masih ada langkah yang belum dipakai.",
      };
    }}
    done={<p><b>Selesai.</b> Commit ini menyatukan main dan raka, dengan isi yang kamu pilih.</p>} />
);

const NotNow = (props: SceneProps) => (
  <WorkGit {...props} id="batal-dulu" title="Nenek lagi tidur" start={torn} look={salt} shown={["git status"]} named lines pieces={[["git", "merge", "add", "commit", "restore", "switch", "--abort", "-m"], ["sup.txt", "main", "raka", '"Nanti saja"']]}
    ask="Garamnya konflik lagi, dan Nenek sedang tidur. Belum ada yang bisa memilih isinya." todo="Tulis satu perintah yang mengembalikan semuanya seperti sebelum merge."
    hints={["Baca saran di dalam kurung pada jawaban git status.", "Abort artinya batalkan.", "git merge --abort"]}
    note={({ ok, line }) => line === "git status" && ok ? "sup.txt masih konflik. Baca saran di dalam kurung pada jawabannya." : / (commit|switch)/.test(line) && !ok ? "sup.txt masih konflik, jadi Git menolak." : line.includes(" add ") && ok ? "sup.txt masih berisi tanda <<<<<<< atau >>>>>>>. Git tidak memeriksanya." : undefined}
    judge={(world, last) => {
      const line = last?.line ?? "", marked = last?.ok && line.includes(" add ");
      return {
        goals: [["sup.txt kembali seperti sebelum merge", !repoIn(world).merging && soupIn(world) === soupIn(two) && lastOn(world).parents.length < 2]],
        ...(marked ? { wrong: "Itu menandai konfliknya selesai, padahal tandanya masih ada di file.", belief: ["git add membatalkan konflik", "git add menandai konfliknya selesai, apa pun isi file-nya"] as [string, string] }
          : last && !last.ok ? { tell: line.includes("restore") ? "Git menolak, karena sup.txt masih konflik. Yang perlu dibatalkan merge-nya." : line.includes("switch") ? "Git tidak mau berpindah selama merge belum selesai." : line.includes("commit") ? "Git menolak commit selama masih ada konflik." : line.includes("merge raka") ? "Merge yang tadi belum selesai, jadi Git menolak memulai lagi." : undefined } : {}),
      };
    }}
    done={<p><b>Kembali seperti tadi.</b> Commit Raka masih ada di branch-nya, jadi merge-nya bisa diulang kapan saja.</p>} />
);

const SHORT = "Sup Nenek\nwortel 2\ngaram 1 sendok", ORDER = "Sup Nenek\nwortel 2\ngaram 2 sendok\ntabur bawang goreng\ntabur seledri";
const wishes = apart(recipe(SHORT), ["garam 1 sendok", "garam 3 sendok\ntabur seledri", "Garam dan seledri"], ["garam 1 sendok", "garam 2 sendok\ntabur bawang goreng", "Garam dan bawang goreng"]);
const FromBoth = (props: SceneProps) => (
  <WorkGit {...props} id="usul-dua-duanya" title="Ambil dari dua-duanya" start={wishes} look={salt} named lines pieces={[["git", "merge", "status", "add", "commit", "-m", "--abort"], ["sup.txt", "raka", '"Gabungkan usul Raka"']]}
    ask="Bawa branch raka ke main. Nenek mau garam 2 sendok, ditabur bawang goreng dan seledri." todo="Jalankan merge, bereskan sup.txt, lalu selesaikan sampai jadi commit."
    hints={["Mulai dari git merge raka.", "Sisakan garam 2, bawang goreng, dan seledri. Tiga tandanya dibuang.", "Sesudah bersih: git add sup.txt, lalu git commit."]}
    edit={(git, solved) => <ClearLines file="sup.txt" text={git.desk.files["sup.txt"]!} still={solved || !git.desk.repo!.merging} onWrite={(text) => git.write("sup.txt", text)} />}
    note={({ ok, line }, world) => {
      const { merging, index } = repoIn(world), put = index["sup.txt"] ?? "";
      return ok && /git (add|status)/.test(line) && merging && !Object.keys(merging.clash).length && !isTorn(put) && put.trimEnd() !== ORDER ? "sup.txt sudah ditandai selesai, tapi isinya belum sesuai pesanan Nenek. Betulkan, lalu git add lagi." : undefined;
    }}
    judge={(world, last) => {
      const text = soupIn(world), met = text.trimEnd() === ORDER, busy = !!repoIn(world).merging, joined = lastOn(world).parents.length === 2, kept = soupOn(world, "main").trimEnd() === ORDER, tried = !!last && /(add|commit)/.test(last.line);
      return {
        goals: [["sup.txt sesuai pesanan Nenek", met], ["Tidak ada tanda yang tertinggal", (busy || joined) && !isTorn(text)], ["Konfliknya selesai di satu commit", joined && kept]],
        ...(joined && !kept ? { wrong: isTorn(soupOn(world, "main")) ? "Tandanya ikut masuk commit. Git tidak memeriksanya. Bersihkan sup.txt dulu sebelum add." : "Commit-nya jadi, tapi isinya belum sesuai pesanan Nenek." }
          : busy && met ? { tell: Object.keys(repoIn(world).merging!.clash).length || repoIn(world).index["sup.txt"] !== text ? "sup.txt sudah benar. Jalankan git add, lalu git commit." : undefined }
          : busy && tried ? { tell: isTorn(text) ? "Masih ada baris tanda dari Git di sup.txt." : !text.includes("seledri") ? "Nenek juga mau seledri. Baris itu ada di bagian raka." : faultIn(text, ORDER, { both: "Masih ada dua baris garam. Nenek mau 2 sendok.", other: "Nenek mau garam 2 sendok." }) } : {}),
      };
    }}
    done={<p><b>Konflik beres.</b> Isinya kamu ambil dari dua branch, sesuai yang dibutuhkan.</p>} />
);

const ConflictRecall = (props: SceneProps) => <Recall {...props} asked={conflictQuestions} />;

export const scenes = [Whose, PickALine, ConflictTheory, StepByStep, NotNow, FromBoth, ConflictRecall];
export { conflictCards as theory } from "./teori-konflik";
