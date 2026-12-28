import { Desks } from "../toys/git/Desks";
import { tip, type World } from "../toys/git/repo";
import type { Git } from "../toys/git/useGit";
import { edit, LAPTOPS, run, shared, soupAt, soupOnline, URL } from "./dapur";
import { Recall } from "./Ingat";
import { Dial, GuessGit, OrderGit, WorkGit } from "./Perintah";
import { taste } from "./resep";
import type { SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { githubQuestions } from "./teori-github";

const { raka, hub, dini, kamu } = LAPTOPS, all = (world: World) => <Desks world={world} url={URL} order={[raka, hub, dini]} look={extra} />;
/** Only what was added under the recipe, which is what travels. */
const extra = (_: string, text: string) => text.trimEnd().split("\n").slice(5).join(", ") || undefined;
const celery = (text: string) => `${text}seledri 1`, written = edit(shared, "raka", celery);
const WhereIsIt = (props: SceneProps) => (
  <GuessGit {...props} id="seledri-raka" title="Kok Dini belum lihat?" start={written} who="raka" view={all} commands={["git add sup.txt", 'git commit -m "Tambah seledri"']}
    ask="Laptop Raka, GitHub, dan laptop Dini menyimpan repo masing-masing. git commit cuma menambah commit di repo tempat perintahnya dijalankan." todo="Tebak di mana saja commit Tambah seledri ada sesudah dua perintah ini jalan."
    guesses={[
      { text: "Laptop Raka saja" },
      { text: "Laptop Raka dan GitHub", no: "GitHub punya repo sendiri. git commit di laptop Raka tidak mengubahnya.", belief: ["Commit langsung sampai ke GitHub", "Commit ada di laptopmu sampai kamu menjalankan git push"] },
      { text: "Di ketiganya", no: "Tiga repo itu terpisah. Baru satu yang mendapat commit-nya.", belief: ["Commit langsung sampai ke GitHub", "Commit ada di laptopmu sampai kamu menjalankan git push"] },
    ]}
    done={<p><b>Pas.</b> Commit-nya masih di laptop Raka. Supaya sampai ke Dini, ia harus dikirim dulu.</p>} />
);

const kept = run(written, "raka", "git add sup.txt", 'git commit -m "Tambah seledri"');
const ToDini = (props: SceneProps) => (
  <WorkGit {...props} id="sampai-dini" title="Dari Raka ke Dini" start={kept} view={all} people={[raka, dini]} buttons={["git push", "git pull"]}
    ask="git push mengirim commit dari laptop ke GitHub. git pull mengambil commit dari GitHub ke laptop." todo="Jalankan perintahnya sampai seledri ada di laptop Dini."
    hints={["Commit-nya harus singgah di GitHub dulu.", "Raka git push, lalu Dini git pull."]}
    judge={(world, last) => {
      const there = soupOnline(world).includes("seledri"), sent = `${last?.who} ${last?.line}`;
      return {
        goals: [["Seledri ada di GitHub", there], ["Seledri ada di laptop Dini", soupAt(world, "dini").includes("seledri")]],
        ...(sent === "raka git pull" && !there ? { tell: "Yang baru justru ada di laptop Raka." } : sent === "dini git pull" && !there ? { tell: "Di GitHub belum ada yang baru, karena Raka belum mengirim." }
          : sent === "dini git push" ? { tell: there ? "Di GitHub ada commit yang belum Dini punya. Ambil dulu dengan git pull." : "Dini tidak punya commit baru untuk dikirim." } : {}),
      };
    }}
    done={<p><b>Sampai.</b> Lewat dua langkah: Raka mengirim, lalu Dini mengambil.</p>} />
);

const GithubTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun perintah" />;

const PUSH = "git push", COMMIT = 'git commit -m "Tambah seledri"', ADD = "git add sup.txt";
const SendIt = (props: SceneProps) => (
  <OrderGit {...props} id="sampai-github" title="Seledrinya dikirim" start={written} who="raka" view={(world) => <Desks world={world} url={URL} order={[raka, hub]} look={extra} />} pieces={[PUSH, COMMIT, ADD]}
    ask="Raka sudah menulis seledri 1 di sup.txt, tapi belum menjalankan perintah apa pun." todo="Susun perintahnya sampai seledri ada di GitHub."
    hints={["Yang dikirim push cuma commit.", "git push paling akhir."]}
    judge={({ world, reply }, lines) => {
      const repo = world.desks.raka!.repo!, mine = repo.commits[tip(repo)!]!.files["sup.txt"]!.includes("seledri"), at = (line: string) => lines.indexOf(line);
      return {
        goals: [["Seledri ada di commit Raka", mine], ["Seledri ada di GitHub", soupOnline(world).includes("seledri")]],
        wrong: !reply!.ok ? "Staging masih kosong di baris itu, jadi Git menolak." : at(PUSH) >= 0 && (at(COMMIT) < 0 || at(PUSH) < at(COMMIT)) ? "Waktu push jalan, seledrinya belum jadi commit. GitHub tidak menerima apa-apa." : "Masih ada perintah yang belum dipakai.",
      };
    }}
    done={<p><b>Terkirim.</b> Dini tinggal menjalankan git pull di laptopnya.</p>} />
);

const sent = run(kept, "raka", "git push");
const NotTheLatest = (props: SceneProps) => (
  <WorkGit {...props} id="belum-terbaru" title="Katanya sudah terbaru" start={sent} who="dini" shown={["git status"]} view={(world) => <Desks world={world} url={URL} order={[dini, hub]} look={extra} />} pieces={[["git", "push", "pull", "clone", "status", "add"], ["sup.txt"]]}
    ask="GitHub punya commit Tambah seledri, tapi laptop Dini belum. git status membandingkan dengan keadaan GitHub yang terakhir dilihat Git, jadi ia belum tahu. origin itu nama pendek untuk alamat repo di GitHub." todo="Tulis satu perintah supaya seledri masuk ke laptop Dini."
    hints={["Commit-nya ada di GitHub, dan harus masuk ke laptop.", "Kebalikan dari push.", "git pull"]}
    judge={(world, last) => {
      const line = last?.line ?? "";
      return {
        goals: [["Seledri ada di laptop Dini", soupAt(world, "dini").includes("seledri")]],
        ...(line.includes("push") ? { tell: "Push mengirim, dan Dini tidak punya yang baru. Git menolak karena GitHub malah punya commit yang belum ada di laptop ini." }
          : line.includes("clone") ? { tell: "Clone untuk laptop yang belum punya repo-nya. Dini sudah punya." } : line.includes("status") ? { tell: "git status tidak menghubungi GitHub, jadi jawabannya tetap sama." } : {}),
      };
    }}
    done={<p><b>Sekarang sama.</b> git pull bertanya langsung ke GitHub, lalu mengambil yang baru.</p>} />
);

const waterOf = (git?: Git) => git?.desk.files["sup.txt"] && <Dial git={git} file="sup.txt" word="air" unit="liter" />;
const YourTurn = (props: SceneProps) => (
  <WorkGit {...props} id="dua-dapur" title="Giliranmu" start={sent} who="kamu" view={(world, git) => <Desks world={world} url={URL} order={[kamu, hub]} look={taste} edit={waterOf(git)} />}
    pieces={[["git", "clone", "push", "pull", "status", "add", "commit", "-m"], [URL, "sup.txt", '"Ubah air"']]}
    ask="Dini memberimu alamat repo-nya. Laptopmu masih kosong, dan jumlah airnya mau kamu ubah." todo="Ambil repo-nya, ubah airnya, lalu kirim sampai ada di GitHub."
    hints={["Mulai dari git clone, lalu alamatnya.", "Ubah airnya, lalu add dan commit.", "Terakhir git push."]}
    note={({ out }) => out.startsWith("fatal: not a git repository") ? "Laptopmu masih kosong, jadi belum ada repo di sini. Salin dulu dari GitHub dengan git clone." : undefined}
    judge={(world, last) => {
      const { repo, files } = world.desks.kamu!, cloned = !!repo?.origin, mine = cloned && !repo.commits[tip(repo)!]!.files["sup.txt"]!.includes("air 2 "), online = soupOnline(world), there = !online.includes("air 2 ") && online.includes("seledri");
      return {
        goals: [["Repo-nya ada di laptopmu", cloned], ["Air yang baru sudah di-commit", mine], ["Commit-mu ada di GitHub", there]],
        ...(repo && !cloned ? { wrong: "Repo-nya sudah ada di GitHub. Ambil dengan git clone." }
          : last?.line.includes("push") && cloned && !mine ? { tell: files["sup.txt"]!.includes("air 2 ") ? "Belum ada commit baru untuk dikirim, karena airnya belum kamu ubah." : `Belum ada commit baru untuk dikirim. ${repo.index["sup.txt"] === files["sup.txt"] ? "Jalankan git commit dulu." : "Jalankan add dan commit dulu."}` } : mine && !there && last?.line.includes("commit") ? { tell: "Commit-nya masih di laptopmu saja. Kirim dengan git push." } : {}),
      };
    }}
    done={<p><b>Commit-mu sampai.</b> Siapa pun yang menjalankan git pull sekarang mendapat airmu. Di GitHub asli, kamu login dulu dan butuh izin dari pemilik repo.</p>} />
);

const GithubRecall = (props: SceneProps) => <Recall {...props} asked={githubQuestions} />;

export const scenes = [WhereIsIt, ToDini, GithubTheory, SendIt, NotTheLatest, YourTurn, GithubRecall];
export { githubCards as theory } from "./teori-github";
