import type { ReactNode } from "react";
import { NavLink } from "./Form";
import { isComputer } from "./lessons";
import { lessonName } from "./lib/en/meta";
import { ENOUGH, PER_DAY } from "./lib/journal";
import { useBi } from "./lib/lang";
import { later } from "./lib/later";
import { place } from "./lib/place";
import { progressOf, resumeAt } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { Block, Empty, Page } from "./Page";
import { Steps } from "./Side";
import { countOf, whenOf } from "./Sign";
import css from "./Reviews.module.css";
import { to } from "./lib/route";

type Row = ReturnType<typeof progressOf>["skills"][number];

const List = ({ rows, action }: { rows: Row[]; action: (row: Row, i: number) => ReactNode }) => {
  const bi = useBi();
  return (
    <ul className={css.rows}>{rows.map((row, i) => (
      <li key={row.lesson.id}>
        <div>
          <h3>{lessonName(row.lesson)}</h3>
          <p className={css.count}><Steps at={row.reviews} of={ENOUGH} />{countOf(row.reviews)}</p>
          {!isComputer(row.lesson) && resumeAt(row.lesson) > 0 && <p>{bi(`Terakhir berhenti di bagian ${resumeAt(row.lesson) + 1}. Tes ulang mulai lagi dari awal.`, `Last paused at part ${resumeAt(row.lesson) + 1}. Reviews start from the beginning.`)}</p>}
        </div>
        {action(row, i)}
      </li>
    ))}</ul>
  );
};

/** The one way into the reviews: what waits today, in any order, and what comes back tomorrow. */
export function Reviews() {
  const bi = useBi();
  const all = useJournal(), { skills, next, behind } = progressOf(all);
  const byDue = (a: Row, b: Row) => a.due!.getTime() - b.due!.getTime();
  const due = skills.filter((skill) => skill.state === "again").sort(byDue), coming = skills.filter((skill) => skill.state === "done" && skill.due).sort(byDue);
  return (
    <Page bar={<a href={to("")}>Menu</a>} title={bi(<>Tes <em>ulang</em></>, <>Daily <em>review</em></>)}>
      {due.length > 0 && <>
        <p className={css.lead}>{bi(`Main sampai tamat, tanpa salah dan tanpa bantuan. Setelah ${ENOUGH} hari berhasil, pengingatnya berhenti.`, `Play from start to finish with no misses and no hints. After ${ENOUGH} clean days, reminders stop.`)}{behind > 0 && bi(` Paling banyak ${PER_DAY} per hari, ${behind} lagi menyusul.`, ` Up to ${PER_DAY} per day, ${behind} more queued.`)}</p>
        <Block id="u-now" title={bi("Hari ini", "Today")}>
          {/* A short round leaves the bookmark alone. A whole lesson only counts from the first part, so there an old one goes. */}
          <List rows={due} action={({ lesson }, i) => <NavLink variant={i ? "quiet" : "primary"} href={isComputer(lesson) ? to(`ulang/${lesson.id}`) : to(lesson.id)} onClick={() => { if (!isComputer(lesson)) place.clear(lesson.id); }}>{bi("Mulai", "Start")}<span className="sr"> {lessonName(lesson)}</span></NavLink>} />
        </Block>
        <div className={css.later}>
          {later.isToday() ? <p>{bi("Kamu pilih nanti. Menu mengingatkan lagi besok.", "Snoozed for today. The menu will remind you tomorrow.")}</p> : <>
            <NavLink variant="quiet" href={to("")} onClick={() => later.choose()}>{bi("Nanti aja", "Not today")}</NavLink>
            <p>{bi("Diingatkan lagi besok. Hari yang kelewat nggak menumpuk dan hasil sebelumnya tetap ada.", "We'll remind you tomorrow. Skipped days don't pile up and past progress stays safe.")}</p></>}
        </div>
      </>}
      {!due.length && <Empty pose={coming.length || behind ? "keren" : "tanya"}>
        <p>{behind ? bi(`Cukup buat hari ini. ${behind} lagi menyusul, paling banyak ${PER_DAY} per hari.`, `That's enough for today. ${behind} more coming up, max ${PER_DAY} per day.`) : coming.length ? bi("Hari ini nggak ada yang perlu dites ulang.", "Nothing due for review today.") : bi("Belum ada yang perlu dites ulang. Materi yang baru tamat muncul di sini besoknya.", "Nothing to review yet. Finished lessons show up here the next day.")}</p>
        <NavLink variant="primary" href={next ? to(next.id) : to("skill")}>{!next ? bi("Lihat skill tree", "View skill tree") : all.length ? bi("Lanjut main", "Keep playing") : bi("Mulai main", "Start playing")}</NavLink>
      </Empty>}
      {coming.length > 0 && <Block id="u-next" title={bi(`Mulai ${whenOf(coming[0]!.due)}`, `Starting ${whenOf(coming[0]!.due)}`)}>
        <List rows={coming} action={({ lesson }) => <NavLink href={to(lesson.id)}>{bi("Main lagi", "Play again")}<span className="sr"> {lessonName(lesson)}</span></NavLink>} />
        <p className={css.note}>{bi("Main lagi hari ini boleh, tapi belum dihitung.", "Feel free to replay today, though it won't count yet.")}</p>
      </Block>}
      {skills.some((skill) => skill.state === "firm") && <p className={css.lead}>{bi("Yang udah nempel nggak diingatkan lagi. Kamu tetap bisa memainkannya dari ", "Mastered lessons no longer send reminders. You can still play them anytime from the ")}<a href={to("skill")}>skill tree</a>.</p>}
    </Page>
  );
}
