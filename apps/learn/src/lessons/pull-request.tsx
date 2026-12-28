import { type ReactNode, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Desks } from "../toys/git/Desks";
import { accept, commitsIn, propose } from "../toys/git/hub";
import type { World } from "../toys/git/repo";
import { Site } from "../toys/git/Site";
import { useLatest } from "../toys/git/Terminal";
import type { Git } from "../toys/git/useGit";
import { edit, LAPTOPS, run, shared, soupAt, soupOnline, URL } from "./dapur";
import { Recall } from "./Ingat";
import { Dial, OrderGit, WorkGit } from "./Perintah";
import { besideMain, taste } from "./resep";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { proposalQuestions } from "./teori-pull-request";

const LESSON = "pull-request", { raka, hub, dini, kamu } = LAPTOPS, DINI = { name: "Dini", mail: "dini@rumah.example", account: "dini" };
type Pick = { text: string; no?: string; belief?: [thought: string, truth: string] };
/** A question about what stands on the site. Nothing has to be run for it. */
function AboutIt({ picks, done, left, ...frame }: SceneProps & { id: string; title: string; ask: string; todo: string; hints?: string[]; picks: Pick[]; done: ReactNode; left: ReactNode }) {
  const [picked, pick] = useState<number | null>(null), one = picked === null ? undefined : picks[picked]!, solved = !!one && !one.no, last = useLatest(String(picked));
  const choose = (i: number) => {
    if (solved) return;
    pick(i);
    const { no, belief } = picks[i]!;
    journal.add({ lesson: LESSON, scene: frame.id, kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...frame} guess solved={solved} miss={!!one?.no} say={solved ? done : one && <p>{one.no}</p>}>
      <Pane className="case" label="Yang ada di GitHub"><div ref={last} data-machine="" data-fills="">{left}</div></Pane>
      <div className="options" role="group" aria-label="Pilih jawabanmu">{picks.map(({ text }, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{text}</button>)}</div>
    </Scene>
  );
}
const chili = (text: string) => `${text}cabai 5`;
const branched = (how: (text: string) => string) => propose(run(edit(run(shared, "raka", "git switch -c cabai"), "raka", how), "raka", "git add .", 'git commit -m "Tambah cabai"', "git push -u origin cabai"), "cabai", "Tambah cabai");
const offered = branched(chili);
const StillOpen = (props: SceneProps) => (
  <AboutIt {...props} id="usul-cabai" title="Usul dari Raka" left={<Site world={offered} url={URL} ask={offered.asks![0]} />}
    ask="Raka membuka pull request, yaitu usul untuk menggabungkan branch cabai ke main. main baru berubah sesudah usulnya digabung." todo="Tebak isi sup.txt di main sekarang, waktu usulnya masih terbuka."
    picks={[
      { text: "Sudah ada cabai 5", no: "Membuka pull request baru mengusulkan. Yang mengubah main itu penggabungannya.", belief: ["Membuka pull request langsung mengubah main", "main berubah sesudah pull request digabung"] },
      { text: "Belum ada cabai" },
      { text: "sup.txt hilang sampai usulnya digabung", no: "main belum berubah sama sekali, jadi sup.txt masih seperti kemarin." },
    ]}
    done={<p><b>Pas.</b> Cabainya masih di branch cabai. main menunggu keputusan.</p>} />
);

const slipped = branched((text) => chili(text.replace("air 2 ", "air 20 ")));
const ReadIt = (props: SceneProps) => (
  <AboutIt {...props} id="periksa-usul" title="Judulnya cuma cabai" left={<Site world={slipped} url={URL} ask={slipped.asks![0]} />}
    ask="Judul usul Raka cuma menyebut cabai. Kamu diminta memeriksa baris yang berubah sebelum usulnya digabung." todo="Pilih baris baru yang tidak disebut di judulnya." hints={["Bandingkan tiap baris bertanda + dengan judul usulnya."]}
    picks={[{ text: "+air 20 liter" }, { text: "+cabai 5", no: "Baris itu sesuai judulnya. Cari baris bertanda + yang lain.", belief: ["Judul usul sudah cukup untuk menilai isinya", "Yang diperiksa tiap baris yang berubah"] }]}
    done={<p><b>Teliti.</b> Raka mengaku angka 0-nya terpencet. Karena ketahuan sekarang, main tidak sempat berubah.</p>} />
);

const ProposalTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const PUSH = "git push -u origin cabai", NEW = "git switch -c cabai", COMMIT = 'git commit -m "Tambah cabai"', ADD = "git add sup.txt";
const mainOf = (world: World, who: string) => { const repo = world.desks[who]!.repo!; return repo.commits[repo.branches.main!]!.files["sup.txt"]!; };
const Ready = (props: SceneProps) => (
  <OrderGit {...props} id="siap-diusulkan" title="Kirim branch-nya" start={edit(shared, "raka", chili)} who="raka" view={(world) => <Desks world={world} url={URL} order={[raka, hub]} look={taste} lines />} pieces={[PUSH, NEW, COMMIT, ADD]}
    ask="Raka sudah menulis cabai 5 dan masih berada di main. Commit-nya harus ada di branch cabai saja, di laptop dan di GitHub." todo="Susun perintahnya sampai branch cabai siap diusulkan."
    hints={["Buat branch-nya sebelum commit.", "git push paling akhir."]}
    judge={({ world, reply }, lines) => {
      const clean = !mainOf(world, "raka").includes("cabai") && !soupOnline(world).includes("cabai"), at = (line: string) => lines.indexOf(line), early = (a: string, b: string) => at(a) >= 0 && (at(b) < 0 || at(a) < at(b));
      return {
        goals: [["Branch cabai ada di GitHub dan berisi cabai 5", soupOnline(world, "cabai").includes("cabai")], ["main tetap tanpa cabai", clean]],
        wrong: !reply!.ok ? (reply!.out.includes("refspec") ? "Branch cabai belum ada, jadi tidak ada yang bisa dikirim." : "Staging masih kosong di baris itu, jadi Git menolak.")
          : !clean ? "Waktu commit jalan, Raka masih di main. Cabainya masuk ke main di laptopnya."
          : early(PUSH, COMMIT) ? "Branch-nya terkirim, tapi cabainya belum jadi commit." : "Masih ada perintah yang belum dipakai.",
      };
    }}
    done={<p><b>Siap diusulkan.</b> Di GitHub, Raka tinggal membuka pull request dari branch cabai.</p>} />
);

const merged = accept(offered, URL, 1, DINI);
const NowGetIt = (props: SceneProps) => (
  <WorkGit {...props} id="sudah-digabung" title="Sudah digabung, kok belum ada?" start={merged} who="dini" shown={["git branch"]} pieces={[["git", "pull", "push", "merge", "switch"], ["main", "cabai"]]}
    view={(world) => <><Site world={world} url={URL} ask={world.asks![0]} /><Desks world={world} url={URL} order={[dini, hub]} look={taste} /></>}
    ask="Usul Raka sudah digabung ke main di GitHub. Dini sudah berada di main, tapi sup.txt di laptopnya belum berisi cabai." todo="Tulis satu perintah supaya cabainya sampai ke laptop Dini."
    hints={["Commit-nya ada di main GitHub.", "Ambil ke laptop.", "git pull"]}
    judge={(world, last) => {
      const line = last?.line ?? "";
      return {
        goals: [["Cabai ada di main laptop Dini", mainOf(world, "dini").includes("cabai")]],
        ...(line.includes(" merge") ? { tell: "Branch cabai belum ada di laptop Dini. Lagi pula penggabungannya sudah selesai di GitHub." } : line.includes("push") ? { tell: "Dini tidak punya commit baru untuk dikirim. Yang baru ada di GitHub." }
          : line.includes("switch") ? { tell: "Yang dicari cabai di main, dan main di GitHub sudah punya." } : {}),
      };
    }}
    done={<p><b>Sampai.</b> Yang digabung di GitHub baru ada di laptop sesudah diambil.</p>} />
);

const own = run(shared, "kamu", `git clone ${URL}`);
/** The first branch besides main that has something main does not. */
const readyIn = (world: World) => Object.keys(world.hubs[URL]!.branches).find((name) => name !== "main" && commitsIn(world, URL, name).length > 0 && !soupOnline(world, name).includes("air 2 "));
const agreed = (world: World) => { const one = world.asks?.[0]; return !!one && soupOnline(world, one.from).includes("garam 2 "); };
const YourOwn = (props: SceneProps) => {
  const view = (world: World, git?: Git) => {
    const one = world.asks?.[0], ready = readyIn(world), fine = agreed(world);
    return (
      <>
        <Desks world={world} url={URL} order={[kamu]} look={(_, text) => text.split("\n").filter((line) => /^(air|garam)/.test(line)).join(", ")} lines edit={git && <><Dial git={git} file="sup.txt" word="air" unit="liter" />{one && <Dial git={git} file="sup.txt" word="garam" unit="sendok" />}</>} />
        <Site world={world} url={URL} ask={one}>
          {one && !one.merged && <blockquote><b>Nenek:</b> {fine ? "Nah, ini pas. Silakan digabung." : "Boleh. Tapi tambah juga garamnya jadi 2 sendok, biar tidak hambar."}</blockquote>}
          {git && !one && <button type="button" disabled={!ready} data-offer={ready ? "" : undefined} onClick={() => git.act((now) => propose(now, ready!, "Ubah air"))}>Buka pull request</button>}
          {git && one && !one.merged && <button type="button" disabled={!fine} data-offer={fine ? "" : undefined} onClick={() => git.act((now) => accept(now, URL, one.number, DINI))}>Merge pull request</button>}
        </Site>
      </>
    );
  };
  return (
    <WorkGit {...props} id="usul-pertama" title="Usul pertamamu" start={own} who="kamu" view={view} pieces={[["git", "switch", "-c", "add", "commit", "push", "pull", "status", "-m", "-u origin"], ["main", "coba-air", "sup.txt", '"Ubah air"', '"Tambah garam"']]}
      ask="Usulkan jumlah air yang baru untuk sup Nenek. Nenek akan membaca usulmu dan memberi tanggapan." todo="Kirim branch-mu, buka pull request, perbaiki sesuai tanggapan, lalu gabungkan."
      hints={["Mulai dengan git switch -c coba-air, lalu ubah airnya.", "Sesudah commit: git push -u origin coba-air, lalu Buka pull request.", "Ubah garamnya, add, commit, dan push lagi di branch yang sama."]}
      note={(last, world) => besideMain(last, world.desks.kamu!.repo!, world.asks?.[0]?.from ?? Object.keys(world.desks.kamu!.repo!.branches).find((name) => name !== "main"))}
      judge={(world, last) => {
        const one = world.asks?.[0], fine = agreed(world), here = soupAt(world, "kamu"), repo = world.desks.kamu!.repo!, tip = repo.commits[repo.branches[repo.head]!]!.files["sup.txt"]!, committed = last?.ok && last.line.includes(" commit ");
        const branch = one?.from ?? Object.keys(repo.branches).find((name) => name !== "main"), joined = !!branch && !!last?.line.includes(" merge ");
        return {
          goals: [["Pull request terbuka", !!one], ["Permintaan Nenek ada di usul yang sama", fine], ["Usulnya sudah digabung ke main", !!one?.merged]],
          ...(repo.head === "main" && tip !== soupOnline(own) && !one?.merged ? { wrong: joined ? `Kamu sudah menggabungkan ${branch} sendiri di laptop. Biarkan main, dan gabungkan lewat pull request di GitHub.`
              : branch ? `Commit-nya masuk ke main di laptopmu, karena kamu masih di sana. Pindah dulu ke ${branch}, baru commit.` : "Commit-nya masuk ke main di laptopmu. Buat branch-nya dulu.", ...(!joined && { belief: ["Perubahan yang diusulkan dibuat di main", "Usul dibuat di branch sendiri, supaya main tidak ikut berubah"] as [string, string] }) }
            : one && !fine && tip.includes("garam 2 ") && repo.head !== one.from && last?.ok && / (commit|push)/.test(last.line) ? { tell: `Commit ini ada di branch ${repo.head}, sedangkan pull request-nya dari ${one.from}. Pindah ke ${one.from}, lalu commit di sana.` }
            : one && !fine && committed && tip.includes("garam 2 ") ? { tell: "Nenek belum bisa melihatnya. Kirim dengan git push." }
            : one && !fine && committed && here === tip && !tip.includes("garam 1 ") ? { tell: "Nenek minta garamnya 2 sendok." } : {}),
        };
      }}
      done={<p><b>Usul pertamamu masuk.</b> Kirim, ditanggapi, diperbaiki, lalu digabung. Alur ini juga dipakai tim yang membuat aplikasi.</p>} />
  );
};

const ProposalRecall = (props: SceneProps) => <Recall {...props} asked={proposalQuestions} />;

export const scenes = [StillOpen, ReadIt, ProposalTheory, Ready, NowGetIt, YourOwn, ProposalRecall];
export { proposalCards as theory } from "./teori-pull-request";
