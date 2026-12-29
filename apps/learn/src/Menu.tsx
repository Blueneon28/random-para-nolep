import { ASKED, exams } from "./lessons/kasus-ujian";
import { tasks } from "./lessons/proyek";
import { useAccount } from "./lib/account";
import { examTitle, lessonAbout, lessonName, stageName, taskMeta } from "./lib/en/meta";
import { wrongGuesses } from "./lib/journal";
import { tx, useBi, usePack } from "./lib/lang";
import { later } from "./lib/later";
import { sizeOf } from "./lessons";
import { progressOf, resumeAt } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { Steps } from "./Side";
import { countOf, whenOf } from "./Sign";
import { type Item, MenuView } from "./MenuView";
import css from "./Menu.module.css";
import { to } from "./lib/route";

/** The first screen: pick where to go. The chosen line grows and its side of the screen follows. */
export function Menu() {
  const bi = useBi();
  const all = useJournal();
  const { made, passed, next, skills, behind } = progressOf(all);
  const { status, user } = useAccount();
  const fresh = !all.length;
  const due = skills.filter((skill) => skill.state === "again"), quiet = later.isToday();
  const waiting = skills.filter((skill) => skill.state === "done" && skill.due).sort((a, b) => a.due!.getTime() - b.due!.getTime())[0];
  const wrong = wrongGuesses(all);
  usePack(wrong[0]?.lesson);
  const lesson = next?.kind === "lesson" ? next.lesson : undefined, at = lesson ? resumeAt(lesson) : 0;

  const items: Item[] = [];
  if (next?.kind === "exam") {
    const eName = examTitle(next.part, exams[next.part]!.name);
    items.push({
      id: "lanjut", word: bi("Ujian", "Exam"), href: to(next.id), mark: "!", pose: "fokus", tape: { front: bi(`Ujian ${eName}`, `${eName} exam`), back: bi("Tanpa petunjuk", "No hints"), label: bi("UJIAN", "EXAM") }, fill: 1,
      detail: <>
        <p className="serial">{bi("SIAP UJIAN", "READY FOR EXAM")}</p>
        <h2>{eName}</h2>
        <p>{bi(`Semua skill di sini sudah lulus. Tinggal ${ASKED} kasus tanpa petunjuk.`, `You've passed every skill here. Just ${ASKED} cases left with no hints.`)}</p>
      </>,
    });
  }
  if (next?.kind === "project") {
    const task = taskMeta(next.trunk, tasks[next.trunk]!);
    items.push({
      id: "lanjut", word: bi("Proyek", "Project"), href: to(next.id), mark: "!", pose: "sapa", tape: { front: bi(`Proyek ${task.name}`, `${task.name} project`), back: bi("Kirim halamanmu", "Submit your page"), label: bi("PROYEK", "PROJECT") }, fill: 1,
      detail: <>
        <p className="serial">{bi("SIAP DIKIRIM", "READY TO SUBMIT")}</p>
        <h2>{task.name}</h2>
        <p>{bi("Semua ujiannya lulus. Tinggal kirim halaman buatanmu.", "All exams passed. Time to submit the page you built.")}</p>
      </>,
    });
  }
  if (lesson) {
    const lName = lessonName(lesson), lAbout = lessonAbout(lesson);
    items.push({
      id: "lanjut", word: fresh ? bi("Mulai", "Start") : bi("Lanjut", "Continue"), href: to(lesson.id), mark: lesson.code.slice(-2), pose: "sapa", tape: { front: lName, back: lAbout, label: lesson.code }, fill: at / sizeOf(lesson),
      detail: <>
        <p className="serial">{lesson.code}</p>
        <h2>{lName}</h2>
        {fresh ? <p>{lAbout}. {bi("Nggak perlu ngerti komputer dulu.", "No prior computer knowledge needed.")}</p>
          : at ? <><p>{bi(`Bagian ${at + 1} dari ${sizeOf(lesson)}`, `Part ${at + 1} of ${sizeOf(lesson)}`)}{lesson.stages && `: ${stageName(lesson.stages[at]!)}`}</p><Steps at={at} of={sizeOf(lesson)} /></>
          : <p>{lAbout}</p>}
      </>,
    });
  }
  const review: Item | undefined = due[0] && {
    id: "ulang", word: bi("Tes ulang", "Review"), href: to("ulang"), ...(!quiet && { count: [`${due.length}`, bi(`${due.length} skill`, `${due.length} ${due.length === 1 ? "skill" : "skills"}`)] as [string, string] }), mark: `${due.length}x`, pose: "tanya", tape: { front: lessonName(due[0].lesson), back: bi("Latihan harian", "Daily review"), label: bi("TES ULANG", "REVIEW") },
    detail: quiet ? <><h2>{bi("Tes ulang", "Review")}</h2><p>{bi("Kamu pilih nanti. Besok diingatkan lagi.", "Snoozed for today. We'll remind you tomorrow.")}</p></>
      : due.length > 1 ? <><h2>{bi(`${due.length} skill`, `${due.length} skills`)}</h2><p>{bi("Pilih mana dulu. Coba lagi tanpa salah dan tanpa bantuan.", "Pick any to start. Try again with no misses and no hints.")}</p></>
      : <><p className="serial">{due[0].lesson.code}</p><h2>{lessonName(due[0].lesson)}</h2><p>{bi("Coba lagi tanpa salah dan tanpa bantuan.", "Try again with no misses and no hints.")} {countOf(due[0].reviews)}.</p></>,
  };
  if (review && !quiet) items.push(review);
  items.push({
    id: "peta", word: bi("Skill", "Skills"), href: to("skill"), count: [`${passed.size}/${made.length}`, bi(`${passed.size} dari ${made.length} lulus`, `${passed.size} of ${made.length} passed`)], mark: `${passed.size}/${made.length}`, pose: "keren", tape: { front: "Skill tree", back: bi(`${passed.size} dari ${made.length} lulus`, `${passed.size} of ${made.length} passed`), label: `SKILL ${passed.size}/${made.length}` }, fill: passed.size / made.length,
    detail: <>
      <h2>Skill tree</h2>
      <p>{passed.size === made.length ? bi("Semua materi lulus", "All lessons passed") : bi(`${passed.size} dari ${made.length} materi yang ada sudah lulus`, `${passed.size} of ${made.length} available lessons passed`)}{!due.length && (waiting ? bi(`. Tes ulang ${whenOf(waiting.due)}.`, `. Next review ${whenOf(waiting.due)}.`) : behind > 0 && bi(". Tes ulang besok.", ". Next review tomorrow."))}</p>
      <Steps at={passed.size} of={made.length} />
    </>,
  });
  if (!fresh) items.push({
    id: "catatan", word: bi("Catatanku", "Notes"), href: to("catatan"), ...(wrong.length && { count: [`${wrong.length}`, bi(`${wrong.length} tebakan meleset`, `${wrong.length} missed ${wrong.length === 1 ? "guess" : "guesses"}`)] as [string, string] }), mark: wrong.length ? `${wrong.length}x` : "0", pose: "fokus", tape: { front: bi("Kukira, ternyata", "I thought, turns out"), back: bi(`${wrong.length} tebakan meleset`, `${wrong.length} missed guesses`), label: bi("CATATAN", "NOTES") },
    detail: wrong.length
      ? <><h2>{bi("Kukira, ternyata", "I thought, turns out")}</h2><p className={css.guessed}><b>{bi("Kukira", "I thought")}</b> {tx(wrong[0]!.thought ?? "", wrong[0]!.lesson)}</p><p className={css.guessed}><b>{bi("Ternyata", "Turns out")}</b> {tx(wrong[0]!.truth ?? "", wrong[0]!.lesson)}</p></>
      : <><h2>{bi("Kukira, ternyata", "I thought, turns out")}</h2><p>{bi("Belum ada tebakan yang meleset. Simpan progres ke file juga dari sini.", "No missed guesses yet. You can also export your progress to a file here.")}</p></>,
  });
  items.push({
    id: "library", word: "Library", href: to("library"), mark: "06", pose: "tanya",
    tape: { front: bi("Perpustakaan Moci", "Moci's Library"), back: bi("Pilih bacaanmu", "Pick something to read"), label: bi("BUKU", "BOOKS") },
    detail: <><h2>{bi("Perpustakaan Moci", "Moci's Library")}</h2><p>{bi("Buka buku pengetahuan, komik, atau novel.", "Open science books, comics, or short stories.")}</p></>,
  });
  // Put off for today: still there, but last and without a count.
  if (review && quiet) items.push(review);

  return (
    <MenuView items={items} fresh={fresh}>
        {user ? <a className="me" href={user.username ? to("akun") : to("kenalan")}><img src={user.photo ?? "/kucing.png"} width="32" height="32" alt="" /><span>{user.username ?? bi("Pilih username", "Pick a username")}</span></a>
          : status === "ready" ? <a href={to("masuk")}>{bi("Masuk", "Sign in")}</a>
          : fresh && <a href={to("catatan")}>{bi("Muat progres", "Load progress")}</a>}
    </MenuView>
  );
}
