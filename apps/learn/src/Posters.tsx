import { useState } from "react";
import { Board, NavLink, Screen } from "./Form";
import { type Lesson, lessons } from "./lessons";
import { briefings } from "./lessons/briefing";
import { exams } from "./lessons/kasus-ujian";
import { tasks } from "./lessons/proyek";
import { useAccount } from "./lib/account";
import { briefingFor, examTitle, lessonAbout, lessonCan, lessonName, lessonTease, taskMeta } from "./lib/en/meta";
import { localDay, statusOf } from "./lib/journal";
import { useBi } from "./lib/lang";
import { firstStep, knownIn, progressOf } from "./lib/progress";
import { treeOf } from "./lib/tree";
import { useJournal } from "./lib/useJournal";
import { countOf, lookAt, Sign, whenOf, wordOf } from "./Sign";
import css from "./Posters.module.css";
import { to } from "./lib/route";

/** Someone followed a link to a lesson that is still locked. */
export function Locked({ lesson }: { lesson: Lesson }) {
  const bi = useBi();
  const all = useJournal(), known = knownIn(all), first = firstStep(lesson, all, known), trunks = treeOf(all);
  const needs = trunks.flatMap((trunk) => trunk.subs.flatMap((sub) => sub.skills)).filter((skill) => skill.lesson && lesson.needs.includes(skill.lesson.id));
  const lName = lessonName(lesson), lAbout = lessonAbout(lesson), fName = lessonName(first);
  return (
    <Screen name={`kunci-${lesson.id}`} tone="catatan" mark={lesson.code.slice(-2)} pose="tanya" title={bi(`${lName} masih terkunci`, `${lName} is still locked`)} bar={<a href={to("skill")}>{bi("Skill", "Skills")}</a>} kind="end" tape={{ front: bi("Terkunci", "Locked"), back: lName }}
      detail={<><p className="serial">{lesson.code}</p><h2>{lName}</h2><p>{lAbout}</p></>}>
      <Board action={<NavLink variant="primary" href={to(first.id)}>{bi(`Kerjakan ${fName}`, `Start ${fName}`)}</NavLink>} more={<NavLink href={to("skill")}>{bi("Lihat skill tree", "View skill tree")}</NavLink>}>
        <p>{lesson.needs.length > 1 ? bi(`Syaratnya, ${lesson.needs.filter((id) => known.has(id)).length} dari ${lesson.needs.length} beres`, `Requires ${lesson.needs.filter((id) => known.has(id)).length} of ${lesson.needs.length} done`) : bi("Syaratnya satu", "One prerequisite")}</p>
        <ul className={css.needs}>{needs.map((skill) => { const look = lookAt(skill, trunks); return <li key={skill.key} data-look={look}><b>{skill.name}</b><small><Sign look={look} />{wordOf(look)}</small></li>; })}</ul>
        {!lesson.needs.includes(first.id) && <p className={css.aside}>{bi(`Yang terkunci punya syarat juga. Jalannya mulai dari “${fName}”.`, `What's locked has prerequisites too. Start with “${fName}”.`)}</p>}
      </Board>
    </Screen>
  );
}

/** Asked once. After "Nanti aja" the way in stays on the menu. */
const LATER = "rpn.learn.offer.v1";

export function Done({ lesson }: { lesson: Lesson }) {
  const bi = useBi();
  const all = useJournal();
  const { due, firm, reviews } = statusOf(all, lesson.id), { next, skills } = progressOf(all);
  const last = all.filter((entry) => entry.lesson === lesson.id && entry.kind === "passed").at(-1);
  /** Set when the run that just ended was a review: true on their own, false with help. */
  const ok = last?.ok;
  /** Still due after a run of today means it did not count. On a screen left open since yesterday it is simply the next turn. */
  const today = !!last && localDay(new Date(last.at)) === localDay(new Date());
  const left = skills.filter((skill) => skill.state === "again").length, open = !!due && due.getTime() <= Date.now();
  const { status, user } = useAccount();
  const [later, setLater] = useState(() => { try { return !!localStorage.getItem(LATER); } catch { return false; } });
  const offer = status === "ready" && !user && !later, can = briefingFor(lesson.id, briefings[lesson.id])?.can ?? lessonCan(lesson), nailed = firm || !due;
  const lName = lessonName(lesson), lAbout = lessonAbout(lesson), tease = lessonTease(lesson);
  const door = next && { href: to(next.id), text: next.kind === "lesson" ? bi(`Lanjut: ${next.lesson.name}`, `Next: ${lessonName(next.lesson)}`) : next.kind === "exam" ? bi(`Ikut ujian ${exams[next.part]!.name}`, `Take ${examTitle(next.part, exams[next.part]!.name)} exam`) : bi(`Kirim proyek ${tasks[next.trunk]!.name}`, `Submit ${taskMeta(next.trunk, tasks[next.trunk]!).name} project`) };
  return (
    <Screen name={`tamat-${lesson.id}`} tone="lanjut" mark={lesson.code.slice(-2)} pose="keren" title={firm ? bi("Ini udah nempel.", "Locked in.") : bi("Bisa. Hari ini.", "Got it. Today.")} bar={<a href={to("")}>Menu</a>} kind="end" tape={{ front: bi(`Lulus ${lName}`, `Passed ${lName}`), back: lesson.code }}
      detail={<><p className="serial">{lesson.code}</p><h2>{lName}</h2><p>{lAbout}</p></>}>
      <Board action={<NavLink variant="primary" href={door?.href ?? to("skill")}>{door?.text ?? bi("Lihat di skill tree", "View in skill tree")}</NavLink>} more={left && (open || ok !== undefined) ? <NavLink href={to("ulang")}>{bi(`Tes ulang, ${left} lagi`, `Review, ${left} left`)}</NavLink> : door && <NavLink href={to("skill")}>{bi("Lihat di skill tree", "View in skill tree")}</NavLink>}>
        <p className={css.lead}>{can ? bi(`Kamu bisa ${can}`, `You can now ${can}`) : lAbout}</p>
        <p className={css.aside}><Sign look={nailed ? "firm" : open ? "again" : "done"} />{nailed ? bi("Tes ulang selesai. Nggak diingatkan lagi, tapi kamu tetap boleh main.", "Reviews complete. No more reminders, though you can always replay.")
          : open && !today ? bi(`Waktunya tes ulang, ${countOf(reviews)}.`, `Time for review, ${countOf(reviews)}.`)
          : open ? bi(`Belum dihitung, karena tes ulang harus dari awal sampai tamat. Masih bisa hari ini, ${countOf(reviews)}.`, `Not counted yet. Reviews must run from start to finish. You can still do it today, ${countOf(reviews)}.`)
          : `${ok === false ? bi("Tadi ada yang meleset atau pakai bantuan, jadi hari ini belum dihitung. ", "There was a miss or a hint, so today didn't count yet. ") : ""}${bi("Tes ulang", "Review")} ${whenOf(skills.find((skill) => skill.lesson.id === lesson.id)!.due)}, ${countOf(reviews)}.`}</p>
      </Board>
      {offer && <section className={css.offer} aria-labelledby="offer">
        <h2 id="offer">{bi("Simpan progres ini?", "Save this progress?")}</h2>
        <p>{bi("Sekarang cuma ada di browser ini. Dengan akun, kamu bisa lanjut di HP atau laptop lain.", "Right now it's only in this browser. With an account you can pick up on another phone or laptop.")}</p>
        <div className="moves"><NavLink variant="quiet" href={to("daftar")}>{bi("Simpan progresku", "Save my progress")}</NavLink>
          <button type="button" className="textlink" onClick={() => { setLater(true); try { localStorage.setItem(LATER, "1"); } catch {} }}>{bi("Nanti aja", "Maybe later")}</button></div>
      </section>}
      {tease && <p className={`tease ${css.tease}`}><b>{bi("Bikin penasaran:", "Up next:")}</b> {tease}{!lessons.some((one) => one.needs.includes(lesson.id)) && bi(" Jawabannya lagi disiapkan.", " The answer is still being written.")}</p>}
    </Screen>
  );
}
