import { useEffect, useRef, useState } from "react";
import { ActionButton, Board, NavLink, Screen } from "./Form";
import { isComputer, type Lesson, lessons } from "./lessons";
import { Fetched } from "./Fetched";
import css from "./lessons/Brief.module.css";
import { Explore } from "./lessons/Experiment";
import { Leaving } from "./Leaving";
import { type Case, play } from "./lessons/kasus-ulang";
import { ROUND, turnOf } from "./lessons/ulang";
import { lessonAbout, lessonName } from "./lib/en/meta";
import { journal, startLesson, statusOf } from "./lib/journal";
import { tx, useBi, usePack, useTranslateSubtree } from "./lib/lang";
import { progressOf } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { countOf, Sign, whenOf } from "./Sign";
import posters from "./Posters.module.css";
import { LanguageSwitch, SettingsButton } from "./Top";
import { go, to } from "./lib/route";

/**
 * A review as one short case. Whether it is its turn is asked once, on the way in: finishing it is what ends the turn,
 * and the result has to stay on the screen after that.
 */
export function ReviewRound({ id }: { id: string }) {
  const [round] = useState(() => {
    const all = journal.all(), lesson = lessons.find((one) => one.id === id);
    if (!lesson?.load || !isComputer(lesson) || !progressOf(all).skills.some((skill) => skill.lesson === lesson && skill.state === "again")) return null;
    return { lesson, load: lesson.load, ...turnOf(all, id) };
  });
  // The list has another address, so its links to this round keep working.
  useEffect(() => { if (!round) go(to("ulang"), { replace: true }); }, [round]);
  return round && <Fetched lesson={round.lesson} load={round.load}>{({ cases }) => <Round lesson={round.lesson} one={cases![round.which]} turn={round.turn} />}</Fetched>;
}

function Round({ lesson, one, turn }: { lesson: Lesson; one: Case; turn: number }) {
  const bi = useBi();
  usePack(lesson.id);
  const [run] = useState(() => startLesson(lesson.id, 0));
  useEffect(run.listen, [run]);
  const [missed, miss] = useState(false), [hinted, hint] = useState(false), [asking, ask] = useState(false), [done, finish] = useState(false), [begun, begin] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  useTranslateSubtree(main, lesson.id);
  useEffect(() => {
    if (!asking) return;
    box.current?.showModal();
    box.current?.querySelector("h1")?.focus();
  }, [asking]);
  const leaving = <Leaving on={begun && !done} title={bi("Keluar dari tes ulang?", "Leave this review?")} stay={bi("Lanjut kerjakan", "Keep going")}>{bi("Tes ulang ini belum selesai, jadi hari ini belum dihitung. Kamu bisa mulai lagi kapan saja hari ini.", "This review isn't finished yet, so today won't count. You can restart anytime today.")}</Leaving>;
  if (done) return <><Result lesson={lesson} missed={missed} hinted={hinted} />{leaving}</>;
  return (
    <div className="play">
      <header className="bar">
        <a href={to("ulang")}>{bi("Keluar", "Exit")}</a>
        <span className="serial">{lesson.code}</span>
        <button type="button" className="help" onClick={() => ask(true)}>{bi("Petunjuk", "Hint")}</button>
        <span className="stage">{bi("Tes ulang", "Review")}</span>
        <LanguageSwitch compact />
        <SettingsButton />
      </header>
      <main ref={main} onClickCapture={() => begin(true)}>
        <Explore start={() => play(one, turn)} part={ROUND} scope={lesson.id}
          onMove={(assessment, complete) => {
            if (typeof assessment === "object") miss(true);
            if (assessment) journal.add({ lesson: lesson.id, scene: ROUND, kind: "guess", ok: assessment === "correct", ...(typeof assessment === "object" && assessment) });
            if (complete) journal.add({ lesson: lesson.id, scene: ROUND, kind: "solved" });
          }}
          finish={() => { run.finish(); finish(true); }} />
      </main>
      {leaving}
      {asking && <dialog ref={box} className="guide" aria-label={bi("Petunjuk", "Hint")} onClose={() => ask(false)}>
        <div className={css.brief}>
          <div className={css.read}><div>
            <h1 tabIndex={-1}>{bi("Petunjuk", "Hint")}</h1>
            {hinted ? <p className={css.why}>{tx(one.hint, lesson.id)}</p>
              : <p className={css.why}>{missed ? bi("Tadi ada yang meleset, jadi hari ini memang belum dihitung. Petunjuknya boleh dibuka.", "There was already a miss, so today won't count anyway. Go ahead and open the hint.") : bi("Kalau petunjuknya dibuka, tes ulang hari ini belum dihitung. Besok bisa dicoba lagi.", "Opening the hint means today's review won't count. You can try again tomorrow.")}</p>}
          </div></div>
          {hinted ? <ActionButton onClick={() => box.current?.close()}>{bi("Kembali ke kasus", "Back to case")}</ActionButton>
            : <div className="moves">
              <ActionButton variant="quiet" onClick={() => { journal.add({ lesson: lesson.id, scene: ROUND, kind: "hint" }); hint(true); }}>{bi("Buka petunjuk", "Show hint")}</ActionButton>
              <ActionButton onClick={() => box.current?.close()}>{bi("Coba sendiri dulu", "Try on my own")}</ActionButton>
            </div>}
        </div>
      </dialog>}
    </div>
  );
}

/** Whether today counted and why, before anything else is offered. */
function Result({ lesson, missed, hinted }: { lesson: Lesson; missed: boolean; hinted: boolean }) {
  const bi = useBi();
  const all = useJournal(), { firm, reviews } = statusOf(all, lesson.id), { skills, next } = progressOf(all);
  const ok = all.filter((entry) => entry.lesson === lesson.id && entry.kind === "passed").at(-1)?.ok;
  const left = skills.filter((skill) => skill.state === "again").length, due = skills.find((skill) => skill.lesson.id === lesson.id)!.due;
  const why = ok ? bi("Kamu menyelesaikan kasusnya tanpa salah dan tanpa petunjuk, jadi hari ini dihitung.", "You solved the case with no misses and no hints, so today counts.")
    // Only when another tab finished the same review first.
    : ok === undefined ? bi("Tes ulang ini sudah dimainkan hari ini, jadi putaran barusan tidak mengubah hitungannya.", "This review was already completed today, so this run didn't change the count.")
    : bi(`${missed && hinted ? "Tadi ada yang meleset dan petunjuknya dibuka" : hinted ? "Tadi petunjuknya dibuka" : "Tadi ada yang meleset"}, jadi hari ini belum dihitung. Hasil sebelumnya tetap ada.`, `${missed && hinted ? "There was a miss and you opened a hint" : hinted ? "You opened a hint" : "There was a miss"}, so today didn't count yet. Your previous days stay safe.`);
  const lName = lessonName(lesson), lAbout = lessonAbout(lesson);
  return (
    <Screen name={`ulang-${lesson.id}`} tone="lanjut" mark={lesson.code.slice(-2)} pose={ok ? "keren" : "tanya"} title={ok ? firm ? bi("Ini udah nempel.", "Locked in.") : bi("Berhasil hari ini.", "Done for today.") : bi("Belum dihitung.", "Didn't count yet.")} bar={<a href={to("")}>Menu</a>} kind="end"
      tape={{ front: bi(`Tes ulang ${lName}`, `Review ${lName}`), back: lesson.code }} detail={<><p className="serial">{lesson.code}</p><h2>{lName}</h2><p>{lAbout}</p></>}>
      <Board action={left ? <NavLink variant="primary" href={to("ulang")}>{bi(`Tes ulang, ${left} lagi`, `Review, ${left} left`)}</NavLink> : <NavLink variant="primary" href={next ? to(next.id) : to("skill")}>{next?.kind === "lesson" ? bi(`Lanjut: ${next.lesson.name}`, `Next: ${lessonName(next.lesson)}`) : next ? bi("Lanjut main", "Keep playing") : bi("Lihat skill tree", "View skill tree")}</NavLink>}
        more={<NavLink href={to(lesson.id)}>{bi("Main materinya lagi", "Replay lesson")}</NavLink>}>
        <p className={posters.lead}>{why}</p>
        <p className={posters.aside}><Sign look={firm ? "firm" : "done"} />{firm ? `${countOf(reviews)}. ${bi("Nggak diingatkan lagi.", "No more reminders.")}` : `${bi("Tes ulang", "Review")} ${whenOf(due)}, ${countOf(reviews)}.`}</p>
      </Board>
    </Screen>
  );
}
