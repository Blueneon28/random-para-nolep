import { useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import type { Look } from "../toys/git/Places";
import { history, newWorld, put, tip, type World, withDesk } from "../toys/git/repo";
import { play, run } from "../toys/git/run";
import { Said, useLatest } from "../toys/git/Terminal";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { OrderGit, WorkGit } from "./Perintah";
import css from "./riwayat.module.css";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { historyQuestions } from "./teori-riwayat";

const LESSON = "riwayat", DAY = 86400;
/** One commit a day, each by the one who made it. */
function told(path: string, days: [who: string, file: string, text: string, message: string][]) {
  const today = newWorld({}).clock;
  const start = play({ ...newWorld({ dini: { path } }), clock: today - days.length * DAY }, "dini", "git init");
  const by = (world: World, name: string) => withDesk(world, "dini", { ...world.desks.dini!, name, mail: `${name.toLowerCase()}@rumah.example` });
  const last = days.reduce((world, [who, file, text, message]) => { const made = play(put(by(world, who), "dini", file, text), "dini", `git add ${file}`, `git commit -m "${message}"`); return { ...made, clock: made.clock + DAY }; }, start);
  return by(last, "Dini");
}
const SOUP = "Sup Nenek\nair 2 liter\nwortel 2\nkentang 3\ngaram 1 sendok", POTATO = SOUP.replace("kentang 3", "kentang 4"), LIST = "wortel\nkentang\nseledri";
const soup = told("/home/dini/resep", [
  ["Dini", "sup.txt", SOUP, "Resep sup Nenek"], ["Raka", "sup.txt", POTATO, "Tambah kentang"],
  ["Raka", "sup.txt", POTATO.replace("Sup Nenek", "SUP NENEK").replace("garam 1 ", "garam 11 "), "Rapikan judul"], ["Dini", "belanja.txt", LIST, "Catat belanjaan"],
]);
/** Newest first, as git log has them. */
const commitsOf = (world: World) => { const repo = world.desks.dini!.repo!; return history(repo.commits, tip(repo)); };
const lineOf = (text = "", word: string) => text.split("\n").find((line) => line.startsWith(word)) ?? "";

const OLD = ["Sup Nenek", "air 2 liter", "wortel 2"], NOW = ["Sup Nenek", "air 3 liter", "wortel 2"];
const READ: { text: string; no?: string; belief?: [string, string] }[] = [
  { text: "air 2 liter", no: "Baris itu bertanda -, jadi cuma ada di versi lama.", belief: ["Tanda - berarti baris yang dipakai sekarang", "Tanda - berarti baris itu cuma ada di versi lama"] },
  { text: "air 3 liter" },
  { text: "Dua baris: air 2 liter dan air 3 liter", no: "Dua-duanya tampil supaya bisa dibandingkan. Di versi baru cuma ada yang bertanda +.", belief: ["Tanda + menambah baris, dan baris lamanya tetap ada", "Baris - diganti baris +"] },
];
/** Whatever is guessed, both versions are laid side by side. */
function TwoSigns(props: SceneProps) {
  const [picked, pick] = useState<number | null>(null), one = picked === null ? undefined : READ[picked]!, solved = !!one && !one.no, last = useLatest(String(picked));
  const choose = (i: number) => {
    if (solved) return;
    pick(i);
    const { no, belief } = READ[i]!;
    journal.add({ lesson: LESSON, scene: "air-sup", kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...props} guess id="air-sup" title="Dua tanda di depan baris" solved={solved} miss={!!one?.no}
      ask="Ini perbandingan dua versi sup.txt. Baris dengan - cuma ada di versi lama. Baris dengan + cuma ada di versi baru." todo="Tebak isi baris air di versi baru."
      say={solved ? <p><b>Pas.</b> Baris 2 liter diganti baris 3 liter. Baris tanpa tanda ada di dua versi.</p> : one && <p>{one.no}</p>}>
      <Pane className="case" label="Perbandingan sup.txt">
        <div ref={last} data-machine="" className={css.compare}>
          <Said large out={" Sup Nenek\n-air 2 liter\n+air 3 liter\n wortel 2"} />
          {one && <div className={css.versions}>{([["Versi lama", OLD], ["Versi baru", NOW]] as const).map(([name, lines]) => <section key={name} aria-label={name}><h2>{name}</h2><pre>{lines.join("\n")}</pre></section>)}</div>}
        </div>
      </Pane>
      <div className="options" role="group" aria-label="Pilih tebakanmu">{READ.map(({ text }, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{text}</button>)}</div>
    </Scene>
  );
}

const SALTY = "Rapikan judul";
const NOT: Record<string, string> = {
  "Tambah kentang": "Di commit ini yang bertanda - dan + cuma baris kentang. Garamnya masih 1 sendok.",
  "Catat belanjaan": "Commit ini cuma membuat belanja.txt. sup.txt tidak disentuh.",
  "Resep sup Nenek": "Di commit pertama garamnya masih 1 sendok. Salahnya masuk sesudah ini.",
};
/** Each commit opens on what it changed. Looking is free, and only the button below is an answer. */
function FindTheSalt(props: SceneProps) {
  const all = commitsOf(soup), [open, setOpen] = useState<number | null>(null), [asked, ask] = useState<number | null>(null), last = useLatest(`${open} ${asked}`);
  const one = open === null ? undefined : all[open]!, solved = asked !== null && all[asked]!.message === SALTY, miss = asked !== null && !solved, first = one && !one.parents.length;
  const answer = () => {
    if (open === null) return;
    ask(open);
    const ok = all[open]!.message === SALTY;
    journal.add({ lesson: LESSON, scene: "sup-asin", kind: "guess", ok, ...(!ok && { thought: "Pesan commit cukup untuk tahu isinya", truth: "git diff memperlihatkan baris yang benar-benar berubah" }) });
  };
  return (
    <Scene {...props} guess id="sup-asin" title="Kenapa supnya asin?" solved={solved} miss={miss}
      ask="Garamnya sekarang 11 sendok, padahal resep Nenek 1 sendok. Tekan satu commit untuk melihat baris yang diubahnya." todo="Buka commit yang mengubah garam dari 1 jadi 11, lalu tekan tombol di bawah."
      hints={["Cari baris garam yang bertanda - dan +.", "Pesan commit tidak menyebut garam. Buka yang pesannya kelihatan biasa saja."]}
      action={solved ? undefined : <ActionButton disabled={open === null || miss} onClick={answer}>Commit ini yang mengubah 1 jadi 11</ActionButton>}
      say={solved ? <p><b>Ketemu.</b> Pesannya cuma menyebut judul, tapi angka 1 di garam ikut terketik dua kali.</p> : miss ? <p>{NOT[all[asked]!.message]}</p> : undefined}>
      <Pane className="case" label="Yang diubah commit">
        <div ref={last} data-machine="" className={css.compare} aria-live="polite">
          {one ? <><p><b><code>{one.id.slice(0, 7)}</code> {one.message}</b>, {one.name}</p>
            {first ? <><p>Commit pertama, jadi semua barisnya baru.</p><Said large out={one.files["sup.txt"]!.trimEnd().split("\n").map((line) => `+${line}`).join("\n")} /></> : <Said large out={run(soup, "dini", `git diff ${one.parents[0]!.slice(0, 7)} ${one.id.slice(0, 7)}`).out} />}</>
            : <><p>sup.txt sekarang:</p><Said large out={soup.desks.dini!.files["sup.txt"]!.trimEnd()} /></>}
        </div>
      </Pane>
      <div className="options paths" role="group" aria-label="Commit yang bisa dibuka">{all.map((commit, i) => <button type="button" key={commit.id} aria-pressed={open === i} disabled={solved} onClick={() => { setOpen(i); ask(null); }}><code>{commit.id.slice(0, 7)}</code>{commit.message}</button>)}</div>
    </Scene>
  );
}

const HistoryTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const GOOD = "git restore --source=85c8f51 sup.txt", EARLY = "git restore --source=72fc2b2 sup.txt", BACK = 'git commit -m "Garam kembali 1 sendok"';
const both: Look = (file, text) => (file === "sup.txt" ? `${lineOf(text, "kentang")}, ${lineOf(text, "garam").replace(" sendok", "")}` : undefined);
const BringBack = (props: SceneProps) => (
  <OrderGit {...props} id="garam-kembali" title="Balikin garamnya" start={soup} look={both} named pieces={[BACK, EARLY, "git add sup.txt", GOOD]}
    ask="Garam rusak di commit e7f0833. Kentang yang ditambah di 85c8f51 harus tetap 4. Satu perintah di bawah tidak diperlukan." todo="Susun perintahnya sampai versi yang benar jadi commit baru."
    hints={["Pilih commit terakhir sebelum garamnya rusak.", "Ambil versinya dulu, lalu add dan commit seperti biasa."]}
    judge={({ world, reply }, lines) => {
      const here = world.desks.dini!.files["sup.txt"]!, kept = commitsOf(world)[0]!.files["sup.txt"]!, right = (text: string, line: string) => text.includes(`${line}\n`) || text.includes(`${line} `);
      const salt = right(here, "garam 1") && right(kept, "garam 1"), potato = right(here, "kentang 4") && right(kept, "kentang 4"), at = (line: string) => lines.indexOf(line), taken = lines.findIndex((line) => line.includes("restore"));
      return {
        goals: [["Garam 1 sendok di folder dan di commit terakhir", salt], ["Kentangnya tetap 4", potato]],
        wrong: taken < 0 ? "Ambil dulu versi lamanya dengan git restore." : at("git add sup.txt") >= 0 && at("git add sup.txt") < taken ? "Waktu git add jalan, sup.txt masih berisi 11 sendok. Ambil versi lamanya dulu."
          : !reply!.ok && right(here, "garam 1") && right(here, "kentang 4") ? "Isi di folder sudah benar, tapi belum masuk staging. Jalankan git add sebelum commit."
          : !potato ? "Garamnya benar, tapi kentangnya jadi 3. Commit itu dibuat sebelum kentangnya ditambah."
          : "sup.txt sudah benar di folder, tapi belum jadi commit baru.",
      };
    }}
    done={<p><b>Beres.</b> Riwayatnya sekarang lima commit, dan yang rusak pun masih tercatat. Judulnya ikut kembali, karena yang diambil seluruh isi file.</p>} />
);

const fresh = put(soup, "dini", "belanja.txt", `${LIST}\ndaun bawang`);
const WhatChanged = (props: SceneProps) => (
  <WorkGit {...props} id="belum-commit" title="Apa yang baru diubah Raka?" start={fresh} named shut="4 commit. Buka dengan git log." pieces={[["git", "status", "log", "diff", "restore"], ["--oneline", "belanja.txt"]]}
    note={({ ok, line }) => ok && line === "git status" ? "belanja.txt berubah, dan perubahannya belum masuk staging." : undefined}
    ask="Raka baru mengubah belanja.txt di folder, dan belum menjalankan git add." todo="Tulis satu perintah yang memperlihatkan baris mana yang berubah."
    hints={["Kamu perlu perintah yang membandingkan baris.", "Yang dibandingkan isi folder, jadi tidak perlu nomor commit.", "git diff"]}
    judge={(world, last) => ({
      goals: [["Baris yang berubah kelihatan", !!last?.out.includes("+daun bawang")]],
      ...(world.desks.dini!.files["belanja.txt"] !== fresh.desks.dini!.files["belanja.txt"] && { wrong: "Perubahan Raka malah hilang, karena git restore mengganti isi file-nya.", belief: ["git restore memperlihatkan isi file yang lama", "git restore mengganti isi file di folder"] as [string, string] }),
      ...(last?.ok && last.line.includes("status") && { tell: "git status menyebut nama file yang berubah, tapi tidak memperlihatkan barisnya." }),
      ...(last?.ok && last.line.includes("log") && { tell: "Perubahan ini belum di-commit, jadi belum ada di daftar." }),
    })}
    done={<p><b>Kelihatan.</b> Raka menambah daun bawang. Tidak ada yang berubah di folder, karena git diff cuma membandingkan.</p>} />
);

const PLAN = "Latihan futsal\nhari Sabtu\njam 16\nbawa air minum", FULL = `${PLAN}\nbawa sepatu\ndi lapangan timur`;
const futsal = told("/home/dini/futsal", [
  ["Dini", "jadwal.txt", PLAN, "Jadwal latihan"], ["Raka", "jadwal.txt", `${PLAN}\nbawa sepatu`, "Tambah sepatu"], ["Dini", "jadwal.txt", FULL, "Tambah tempat"],
  ["Raka", "jadwal.txt", FULL.replace("jam 16", "jam 6"), "Rapikan baris"], ["Dini", "iuran.txt", "Raka lunas\nDini lunas", "Catat iuran"],
]);
const FixTheHour = (props: SceneProps) => (
  <WorkGit {...props} id="jam-latihan" title="Lapangannya kosong" start={futsal} named shut="5 commit. Buka dengan git log."
    pieces={(log) => [["git", "log", "--oneline", "diff", "status", "restore", "--source=", "add", "commit", "-m"], [...(log.some(({ ok, line }) => ok && line.includes("log")) ? commitsOf(futsal).map(({ id }) => id.slice(0, 7)) : []), "jadwal.txt", '"Jam kembali 16"']]}
    ask="Latihannya jam 16, tapi jadwal.txt sekarang menulis jam 6. Salah satu commit di repo ini mengubahnya." todo="Ambil versi jadwal.txt terakhir yang jamnya masih benar, lalu simpan jadi commit baru."
    hints={["Mulai dari git log --oneline.", "Bandingkan dua commit yang bersebelahan dengan git diff. Yang lama ditulis dulu.", "Jamnya berubah di 14ca06d. Ambil jadwal.txt dari commit tepat sebelumnya."]}
    edit={(git) => <pre className={css.file} aria-label="Isi jadwal.txt">{git.desk.files["jadwal.txt"]}</pre>}
    judge={(world, last) => {
      const here = world.desks.dini!.files["jadwal.txt"]!, all = commitsOf(world), kept = all[0]!.files["jadwal.txt"]!, hour = here.includes("jam 16"), whole = here.trimEnd().split("\n").length === 6, taken = last?.ok && last.line.includes("--source=");
      return {
        goals: [["Jamnya kembali 16", hour], ["Baris lain tetap lengkap", whole], ["Tersimpan di commit baru", all.length > 5 && kept === here && hour && whole]],
        ...(taken && !hour ? { tell: "Di commit itu jamnya sudah 6. Cari commit yang lebih lama." }
          : hour && !whole ? { tell: "Jamnya benar, tapi ada baris yang hilang. Commit itu terlalu lama. Cari yang lebih baru, sebelum jamnya berubah." }
          : taken ? { tell: "jadwal.txt di folder sudah benar. Tinggal git add dan git commit." } : {}),
      };
    }}
    done={<p><b>Jadwalnya benar lagi.</b> Kamu menemukan perubahannya, mengambil versi lama, dan menyimpannya tanpa menghapus riwayat.</p>} />
);

const HistoryRecall = (props: SceneProps) => <Recall {...props} asked={historyQuestions} />;

export const scenes = [TwoSigns, FindTheSalt, HistoryTheory, BringBack, WhatChanged, FixTheHour, HistoryRecall];
export { historyCards as theory } from "./teori-riwayat";
