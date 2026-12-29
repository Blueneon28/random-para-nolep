import type { ReactNode } from "react";
import fokus from "./assets/kucing-fokus.avif";
import keren from "./assets/kucing-keren.avif";
import sapa from "./assets/kucing-sapa.avif";
import tanya from "./assets/kucing-tanya.avif";
import type { Next } from "./lib/progress";
import { useProjects } from "./lib/projects";
import { type Entry, journal } from "./lib/journal";
import { place } from "./lib/place";
import { examResult, firstStep, knownIn, resumeAt } from "./lib/progress";
import { connections, lookOf, type Reason, type Skill, type Sub, type Trunk } from "./lib/tree";
import { type Lesson, sizeOf } from "./lessons";
import { ASKED, examId, exams } from "./lessons/kasus-ujian";
import { tasks } from "./lessons/proyek";
import { examTitle, lessonAbout, lessonName, stageName, taskMeta } from "./lib/en/meta";
import { bi as biStatic, useBi } from "./lib/lang";
import { lookAt, noteOf, Sign, wordOf } from "./Sign";
import { Barcode, Wall } from "./Vectors";
import css from "./Panel.module.css";
import { to } from "./lib/route";

type Spot = Trunk | Sub | Skill;
type OnPick = (one: Spot) => void;
type Shared = { skills: Skill[]; trunks: Trunk[]; all: Entry[]; next?: Next; onPick: OnPick };
const cats = { fokus, keren, sapa, tanya };
const names = (list: { name: string }[]) => list.map((one) => one.name).join(", ");
const doorOf = (lesson: Lesson, state: string) => (resumeAt(lesson) ? biStatic("Lanjut", "Continue") : ({ again: biStatic("Tes ulang", "Review"), done: biStatic("Main lagi", "Play again"), firm: biStatic("Main lagi", "Play again") } as Record<string, string>)[state] ?? biStatic("Mulai", "Start"));

/** One or two words for the state something is in, and the look that goes with it. */
const chipOf = (spot: Spot, trunks: Trunk[]): [look: string, text: string] => {
  if (spot.kind === "skill") { const look = lookAt(spot, trunks); return [look, wordOf(look)]; }
  const look = lookOf(spot);
  return [look, look === "whole" ? biStatic("Lulus", "Passed") : look === "ready" ? (spot.kind === "sub" ? biStatic("Siap ujian", "Ready for exam") : biStatic("Proyek", "Project")) : look === "none" || (spot.kind === "trunk" && spot.soon) ? wordOf("none") : `${spot.passed}/${spot.total}`];
};

/** What is chosen in the tree: what it is, how it stands, and always one way to go on. */
export function About({ spot, inert, ...shared }: { spot: Spot; /** Something lies over it. */ inert?: boolean } & Shared) {
  const bi = useBi();
  return (
    <section className={`about ${css.about}`} inert={inert} aria-label={bi("Skill yang dipilih", "Selected skill")}>
      <div className={`board ${css.board}`} aria-hidden="true"><Wall lights /></div>
      {spot.kind === "trunk" ? <AboutTrunk trunk={spot} {...shared} /> : spot.kind === "sub" ? <AboutSub sub={spot} {...shared} /> : <AboutSkill skill={spot} {...shared} />}
      {!journal.isKept() && <p className={css.warn}>{bi("Browser ini menolak menyimpan. Progresmu hilang saat halaman ditutup.", "This browser blocks storage. Your progress will clear when you close the page.")}</p>}
    </section>
  );
}

/** The top, in the colour of the state, with a cell for every skill inside. */
const Head = ({ tag, spot, cells, trunks }: { tag: string; spot: Spot; cells?: Skill[]; trunks: Trunk[] }) => {
  const [look, chip] = chipOf(spot, trunks);
  return (
    <header className={`head ${css.head}`} data-look={look}>
      <Wall /><b aria-hidden="true">{spot.mark}</b>
      <p className={css.tags}><span className="serial">{tag}</span><span className={`chip ${css.chip}`}><Sign look={look} />{chip}</span></p>
      <h2 tabIndex={-1}>{spot.kind === "skill" ? spot.label ?? spot.name : spot.name}</h2>
      {cells && <div className={`meter ${css.meter}`} aria-hidden="true">{cells.map((skill) => <i key={skill.key} data-look={lookAt(skill, trunks)} />)}</div>}
    </header>
  );
};
/** Everything named here can be pressed to go and see it in the tree. `data-to` is how SkillTree finds the row again on the way back. With a reason a skill goes by its name on the map, since the reason uses that name. */
const Rows = ({ title, items, trunks, onPick }: { title: string; items: { spot: Spot; done: boolean; reason?: Reason }[]; trunks: Trunk[]; onPick: OnPick }) => (
  <div className={css.rows}><h3>{title}</h3>
    <ul className={`needed ${css.needed}`}>{items.map(({ spot, done, reason }) => { const [look, chip] = chipOf(spot, trunks), why = reason && `why-${spot.key}`; return <li key={spot.key} data-done={done} data-look={look}><button type="button" data-to={spot.key} aria-describedby={why} onClick={() => onPick(spot)}><span>{reason && spot.kind === "skill" ? spot.label ?? spot.name : spot.name}</span><small><Sign look={look} />{chip}</small></button>{reason && <p id={why} className={css.why}>{reason.why} <span>{reason.change}</span></p>}</li>; })}</ul>
  </div>
);
/** The parts of a lesson, with those already behind you filled in. */
const Parts = ({ lesson, at }: { lesson: Lesson; at: number }) => {
  const bi = useBi();
  return lesson.stages && (
    <div className={css.parts}><h3>{bi("Isinya", "What's inside")}</h3><ol>{lesson.stages.map((stage, i) => <li key={i} data-on={i < at || undefined}>{stageName(stage)}</li>)}</ol></div>
  );
};
/** The way on, with the cat beside it. */
const Foot = ({ pose, label, children }: { pose: keyof typeof cats; label: string; children: ReactNode }) => (
  <footer className={`foot ${css.foot}`}><div>{children}</div><div className={css.mate} aria-hidden="true"><img src={cats[pose]} width="520" height="520" alt="" /><Barcode label={label} /></div></footer>
);
/** Everything left here is locked, so point at what opens it. */
const Unlock = ({ own, all }: { own: Skill[]; all: Entry[] }) => {
  const bi = useBi();
  const shut = own.find((skill) => skill.state === "locked")!, first = firstStep(shut.lesson!, all);
  return <><p className={`soon ${css.soon}`}>{bi("Skill di sini masih terkunci. Ini yang membukanya.", "Skills here are still locked. Here's what unlocks them.")}</p><a className="go" href={to(first.id)}>{bi(`Kerjakan ${first.name}`, `Start ${lessonName(first)}`)}</a></>;
};
/** Nothing to do here yet, so point at what there is. */
const Instead = ({ next, say }: { next?: Next; say: string }) => {
  const bi = useBi();
  return (
    <>
      <p className={`soon ${css.soon}`}>{say}</p>
      {next && <a className="go" href={to(next.id)}>{next.kind === "lesson" ? bi(`Coba dulu: ${next.lesson.name}`, `Try first: ${lessonName(next.lesson)}`) : next.kind === "exam" ? bi(`Coba dulu: Ujian ${exams[next.part]!.name}`, `Try first: ${examTitle(next.part, exams[next.part]!.name)} exam`) : bi(`Coba dulu: Proyek ${tasks[next.trunk]!.name}`, `Try first: ${taskMeta(next.trunk, tasks[next.trunk]!).name} project`)}</a>}
    </>
  );
};
const isShut = (own: Skill[]) => own.some((skill) => skill.state === "locked");
const isDone = (skill: Skill) => ["done", "again", "firm"].includes(skill.state);
/** What to suggest. Skills an exam covered can still be played, but are left out here, unless one was left halfway. */
const toDo = (own: Skill[], trunks: Trunk[]) => { const rank = ["now", "open", "again"]; return own.filter((skill) => skill.state === "now" || rank.includes(lookAt(skill, trunks))).sort((a, b) => rank.indexOf(a.state) - rank.indexOf(b.state))[0]; };

function AboutTrunk({ trunk, trunks, all, next, onPick }: { trunk: Trunk } & Shared) {
  const bi = useBi();
  const own = trunk.subs.flatMap((sub) => sub.skills), needs = trunks.filter((other) => trunk.needs.includes(other.id)), todo = toDo(own, trunks), ready = trunk.subs.find((sub) => sub.state === "ready");
  const task = tasks[trunk.id], sent = useProjects().find((one) => one.trunk === trunk.id), whole = trunk.mastery === 1;
  return (
    <>
      <Head tag={bi("SKILL INDUK", "MAIN SKILL")} trunks={trunks} spot={trunk} cells={own} />
      <p>{trunk.about}{trunk.soon && own.some((skill) => skill.lesson) && bi(" Materinya belum lengkap, tapi yang sudah jadi boleh dicoba.", " Not all lessons are out yet, but you can try the ones that are ready.")}</p>
      {needs.length > 0 && <Rows title={bi("Syaratnya", "Requires")} items={needs.map((spot) => ({ spot, done: spot.mastery === 1 }))} trunks={trunks} onPick={onPick} />}
      {!whole && <Rows title={bi("Lulus ujian semua ini", "Pass exams for all of these")} items={trunk.subs.map((spot) => ({ spot, done: spot.state === "whole" }))} trunks={trunks} onPick={onPick} />}
      <Foot pose={whole ? "keren" : trunk.ready ? "sapa" : "fokus"} label={trunk.mark}>
        {whole ? <p className={css.proven}>{bi(`Proyekmu diterima. ${trunk.name} sudah kamu kuasai.`, `Your project was accepted. You've mastered ${trunk.name}.`)}</p> : !trunk.ready && <p className={css.free}>{task ? bi("Terakhir, kirim proyekmu.", "Finally, submit your project.") : bi("Terakhir, kirim proyek. Tugasnya lagi disusun.", "Finally, submit a project. The brief is still being written.")}</p>}
        {sent?.status === "waiting" && <p className={css.free}>{bi("Proyekmu lagi diperiksa.", "Your project is under review.")}</p>}
        {sent?.status === "returned" && trunk.ready && <p className={css.free}>{bi("Proyekmu perlu diperbaiki sedikit lagi.", "Your project needs a few more tweaks.")}</p>}
        {trunk.ready ? <a className="go" href={to(`proyek/${trunk.id}`)}>{sent?.status === "waiting" ? bi("Lihat kiriman", "View submission") : sent ? bi("Perbaiki proyek", "Revise project") : bi("Kirim proyek", "Submit project")}</a>
          : whole ? <a className="quiet" href={to(`proyek/${trunk.id}`)}>{bi("Lihat proyek", "View project")}</a>
          : ready ? <a className="go" href={to(examId(ready.id))}>{bi(`Ujian ${ready.name}`, `${ready.name} exam`)}</a>
          : todo && !needs.length ? <a className="go" href={to(todo.lesson!.id)}>{doorOf(todo.lesson!, todo.state)}: {todo.name}</a>
          : isShut(own) ? <Unlock own={own} all={all} />
          : <Instead next={next} say={!todo && own.some((skill) => skill.lesson) ? bi("Semua yang sudah jadi di sini sudah kamu kuasai. Sisanya lagi disiapkan.", "You've mastered everything built here so far. The rest is on the way.") : bi("Belum ada yang bisa dikerjakan di sini.", "Nothing ready to play here yet.")} />}
        {task && !trunk.ready && !whole && <a className={css.over} href={to(`proyek/${trunk.id}`)}>{bi("Lihat tugas proyeknya", "View project brief")}</a>}
      </Foot>
    </>
  );
}

function AboutSub({ sub, trunks, all, next, onPick }: { sub: Sub } & Shared) {
  const bi = useBi();
  const todo = toDo(sub.skills, trunks), last = sub.exam ? examResult(all, sub.id) : null, unmade = sub.skills.every((skill) => !skill.lesson), exam = to(examId(sub.id));
  return (
    <>
      <Head tag={trunks.find((trunk) => trunk.subs.some((one) => one.key === sub.key))!.name.toUpperCase()} trunks={trunks} spot={sub} cells={sub.skills} />
      <p>{sub.about}</p>
      <Rows title={sub.state === "whole" ? bi("Yang kamu kuasai", "What you've mastered") : sub.exam ? bi("Sebelum ujian", "Before the exam") : bi("Isinya", "What's inside")} items={sub.skills.map((spot) => ({ spot, done: isDone(spot) || sub.state === "whole" }))} trunks={trunks} onPick={onPick} />
      <Foot pose={sub.state === "whole" ? "keren" : sub.state === "ready" ? "sapa" : unmade ? "tanya" : "fokus"} label={sub.id.toUpperCase().slice(0, 9)}>
        {sub.state === "whole" && <p className={css.proven}>{bi("Lulus ujian. Bagian ini sudah kamu kuasai.", "Exam passed. You've mastered this section.")}</p>}
        {last && !last.passed && <p className={css.free}>{bi(`Ujian terakhir: ${last.right} dari ${ASKED}. Masih lemah di ${names(sub.skills.filter((skill) => last.weak.includes(skill.lesson?.id ?? "")))}.`, `Last exam: ${last.right} of ${ASKED}. Still shaky on ${names(sub.skills.filter((skill) => last.weak.includes(skill.lesson?.id ?? "")))}.`)}</p>}
        {!sub.exam && !unmade && <p className={css.free}>{sub.skills.every((skill) => skill.lesson) ? bi("Ujiannya lagi disiapkan.", "The exam is being prepared.") : bi("Ujiannya dibuka setelah semua skill di sini jadi.", "The exam opens once every skill here is built.")}</p>}
        {unmade ? <Instead next={next} say={bi("Semua skill di sini lagi disiapkan.", "All skills here are still in the works.")} />
          : sub.state === "ready" ? <a className="go" href={exam}>{last ? bi("Coba ujian lagi", "Retake exam") : bi("Ikut ujian", "Take exam")}</a>
          : sub.state === "whole" ? <a className="quiet" href={exam}>{bi("Latihan ujian", "Practice exam")}</a>
          : <>
            {todo ? <a className="go" href={to(todo.lesson!.id)}>{doorOf(todo.lesson!, todo.state)}: {todo.name}</a> : isShut(sub.skills) ? <Unlock own={sub.skills} all={all} /> : <Instead next={next} say={sub.skills.every((skill) => skill.lesson) ? bi("Semua skill di sini sudah lulus.", "All skills here are passed.") : bi("Yang sudah jadi di sini sudah lulus.", "Everything ready here is passed.")} />}
            {sub.exam && <a className={css.over} href={exam}>{bi("Udah bisa? Langsung ujian", "Already know this? Take the exam")}</a>}
          </>}
      </Foot>
    </>
  );
}

function AboutSkill({ skill, skills, trunks, all, next, onPick }: { skill: Skill } & Shared) {
  const bi = useBi();
  const { lesson, state } = skill;
  const links = connections(skills);
  const related = links.flatMap(({ from, to, required, reason }) =>
    required ? [] : from === skill ? [{ spot: to, reason }] : to === skill ? [{ spot: from, reason }] : []);
  const more = related.length > 0 && <Rows title={bi("Garis putus-putus · terkait", "Dashed line · related")} items={related.map(one => ({ ...one, done: isDone(one.spot) }))} trunks={trunks} onPick={onPick} />;
  const sub = trunks.flatMap((trunk) => trunk.subs).find((one) => one.skills.some((own) => own.key === skill.key))!;
  if (!lesson) return <><Head tag={sub.name.toUpperCase()} trunks={trunks} spot={skill} />
    <div className={css.askBig}><p>{bi("Nanti kamu bisa menjawab", "Soon you'll be able to answer")}</p><blockquote>{skill.ask}</blockquote></div>
    <Rows title={bi(`Sebagian dari ${sub.name}`, `Part of ${sub.name}`)} items={sub.skills.filter((one) => one.key !== skill.key).map((spot) => ({ spot, done: isDone(spot) }))} trunks={trunks} onPick={onPick} />
    {more}
    <Foot pose="tanya" label={wordOf("none").toUpperCase()}><Instead next={next} say={bi("Skill ini lagi disiapkan.", "This skill is still being built.")} /></Foot></>;
  const known = knownIn(all), at = resumeAt(lesson), look = lookAt(skill, trunks), opens = links.filter(({ from, required }) => required && from === skill), needs = links.filter(({ to, required }) => required && to === skill), told = needs.filter(({ reason }) => reason);
  const lName = lessonName(lesson), lAbout = lessonAbout(lesson);
  if (state === "locked") {
    const first = firstStep(lesson, all, known);
    return (
      <>
        <Head tag={lesson.code} trunks={trunks} spot={skill} />
        <p><strong>{lName}</strong> · {lAbout}</p>
        <Rows title={bi(`Syaratnya, ${lesson.needs.filter((id) => known.has(id)).length} dari ${lesson.needs.length} beres`, `Requires ${lesson.needs.filter((id) => known.has(id)).length} of ${lesson.needs.length} done`)} items={needs.map(({ from, reason }) => ({ spot: from, done: known.has(from.lesson!.id), reason }))} trunks={trunks} onPick={onPick} />
        {more}
        <Parts lesson={lesson} at={0} />
        <Foot pose="fokus" label={lesson.code}>
          <a className="go" href={to(first.id)}>{bi(`Kerjakan ${first.name}`, `Start ${lessonName(first)}`)}</a>
          {sub.exam && <a className={css.over} href={to(examId(sub.id))}>{bi(`Udah bisa? Ujian ${sub.name}`, `Already know this? ${sub.name} exam`)}</a>}
        </Foot>
      </>
    );
  }
  return (
    <>
      <Head tag={lesson.code} trunks={trunks} spot={skill} />
      <p><strong>{lName}</strong> · {lAbout}</p>
      {(at > 0 || !["open", "now"].includes(look)) && <p className={css.where}>{at ? bi(`Berhenti di bagian ${at + 1} dari ${sizeOf(lesson)}${state === "again" ? ". Tes ulang dihitung kalau main dari awal" : ""}`, `Paused at part ${at + 1} of ${sizeOf(lesson)}${state === "again" ? ". Reviews only count from the start" : ""}`) : noteOf({ ...skill, state: look })}</p>}
      {lesson.id === "penjawab" && !known.has("nurut") && <Rows title={bi("Baru kenal komputer? Mulai dari nol", "New to computers? Start from zero")} items={[{ spot: skills.find(one => one.lesson?.id === "nurut")!, done: false }]} trunks={trunks} onPick={onPick} />}
      <Parts lesson={lesson} at={isDone(skill) && !at ? sizeOf(lesson) : at} />
      {told.length > 0 && <Rows title={bi("Lanjutan dari", "Builds on")} items={told.map(({ from, reason }) => ({ spot: from, done: isDone(from), reason }))} trunks={trunks} onPick={onPick} />}
      {opens.length > 0 && <Rows title={bi("Membuka", "Unlocks")} items={opens.map(({ to, reason }) => ({ spot: to, done: isDone(to), reason }))} trunks={trunks} onPick={onPick} />}
      {more}
      <Foot pose={isDone(skill) ? "keren" : "sapa"} label={lesson.code}>
        <a className="go" href={to(lesson.id)}>{doorOf(lesson, state)}</a>
        {at > 0 && <a className={css.over} href={to(lesson.id)} onClick={() => place.clear(lesson.id)}>{bi("Ulang dari awal", "Restart from beginning")}</a>}
      </Foot>
    </>
  );
}
