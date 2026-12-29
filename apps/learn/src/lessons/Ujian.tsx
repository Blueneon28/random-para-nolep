import { useRef, useState } from "react";
import { ActionButton, Board, NavLink, Screen } from "../Form";
import { lessons } from "./index";
import { examTitle, lessonName } from "../lib/en/meta";
import { journal } from "../lib/journal";
import { tx, useBi, usePack, useTranslateSubtree } from "../lib/lang";
import { examResult } from "../lib/progress";
import { useJournal } from "../lib/useJournal";
import { Editor, TidyButton } from "../toys/Editor";
import { Fit } from "../toys/Fit";
import { Page } from "../toys/Page";
import { arrived, Preview } from "../toys/Preview";
import { unfinished } from "../toys/tidy";
import { ASKED, type Case, draw, examId, exams, FORGIVEN, isEnough, LAPTOP, PHONE } from "./kasus-ujian";
import { SettingsButton } from "../Top";
import { Leaving } from "../Leaving";
import { Scene } from "./Scene";
import css from "./Ujian.module.css";
import { to } from "../lib/route";

/** Remembered while the app is open, so trying again brings other cases. */
const last: Record<string, string[]> = {};
const nameOf = (skill: string) => lessonName(lessons.find((lesson) => lesson.id === skill)!);

/** The exam that closes a part: six pages to repair, no help, and the answer only at the end. */
export function Exam({ part }: { part: string }) {
  const bi = useBi();
  usePack("ujian");
  const { name: rawName, skills } = exams[part]!, id = examId(part);
  const name = examTitle(part, rawName);
  const [round, setRound] = useState<Case[] | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const main = useRef<HTMLElement>(null);
  useTranslateSubtree(main, "ujian");
  const at = answers.length, done = !!round && at === round.length;
  const start = () => { const next = draw(part, last[part]); last[part] = next.map((one) => one.id); setAnswers([]); setRound(next); };
  const answer = (ok: boolean) => {
    const next = [...answers, ok];
    setAnswers(next);
    if (next.length < round!.length) return;
    // Written in one go at the end. Leaving halfway leaves nothing behind.
    const right = next.filter(Boolean).length;
    round!.forEach((one, i) => { if (!next[i]) journal.add({ lesson: id, scene: one.skill, kind: "guess", ok: false, thought: `"${one.symptom}" sudah kubetulkan`, truth: one.truth }); });
    journal.add({ lesson: id, scene: "nilai", kind: "record", value: right });
    if (isEnough(right)) journal.add({ lesson: id, scene: "akhir", kind: "passed" });
  };
  if (!round) return <Door name={name} part={part} skills={skills} onStart={start} />;
  const leaving = <Leaving on={!done} title={bi("Keluar dari ujian?", "Leave this exam?")} stay={bi("Lanjut ujian", "Continue exam")}>{bi("Jawabanmu di ujian ini tidak disimpan. Nanti ujiannya mulai lagi dari kasus pertama.", "Your exam answers aren't saved. Next time it will start again from case 1.")}</Leaving>;
  if (done) return <><Result name={name} round={round} answers={answers} onAgain={start} />{leaving}</>;
  return (
    <div className="play">
      <header className="bar">
        <a href={to("skill")}>{bi("Keluar", "Exit")}</a>
        <span className="serial">{bi("UJIAN", "EXAM")}</span>
        <ol aria-label={bi(`Kasus ${at + 1} dari ${round.length}`, `Case ${at + 1} of ${round.length}`)}>{round.map((one, i) => <li key={one.id} data-state={i < at ? "done" : i === at ? "now" : "next"} />)}</ol>
        <SettingsButton />
      </header>
      <main ref={main}><Question key={round[at]!.id} one={round[at]!} at={at} id={id} name={name} onAnswer={answer} /></main>
      {leaving}
    </div>
  );
}

function Door({ name, part, skills, onStart }: { name: string; part: string; skills: string[]; onStart: () => void }) {
  const bi = useBi();
  const before = examResult(useJournal(), part);
  const skillList = skills.map(nameOf).join(", ").replace(/, ([^,]*)$/, bi(", dan $1", ", and $1"));
  return (
    <Screen name="ujian" tone="peta" mark="!" pose="fokus" title={bi(`Ujian ${name}`, `${name} exam`)} bar={<a href={to("skill")}>{bi("Skill", "Skills")}</a>} kind="end" tape={{ front: bi(`Ujian ${name}`, `${name} exam`), back: bi("Tanpa petunjuk", "No hints") }} told={!!before}
      detail={before ? <><h2>{bi(`Terakhir ${before.right} dari ${ASKED}`, `Last score: ${before.right} of ${ASKED}`)}</h2><p>{before.passed ? bi("Sudah lulus. Ini cuma latihan.", "Already passed. This is just for practice.") : bi(`Masih lemah: ${before.weak.map(nameOf).join(", ")}.`, `Still shaky on: ${before.weak.map(nameOf).join(", ")}.`)}</p></> : <><h2>{bi("Belum pernah dicoba", "Not tried yet")}</h2><p>{bi(`Isinya dari ${skills.length} skill yang sudah kamu kenal.`, `Covers ${skills.length} skills you already know.`)}</p></>}>
      <Board action={<ActionButton onClick={onStart}>{bi("Mulai ujian", "Start exam")}</ActionButton>} more={<NavLink href={to("skill")}>{bi("Nanti dulu", "Not yet")}</NavLink>}>
        <p>{bi(`Ada ${ASKED} halaman rusak dari ${skillList}. Benerin satu per satu.`, `There are ${ASKED} broken pages from ${skillList}. Fix them one by one.`)}</p>
        <ul className="rules">
          <li>{bi("Tanpa petunjuk. Hasilnya keluar di akhir.", "No hints. Results appear at the end.")}</li>
          <li>{bi(`Lulus kalau salahnya paling banyak ${FORGIVEN}.`, `Pass with at most ${FORGIVEN} mistake.`)}</li>
          <li>{bi("Belum lulus? Coba lagi kapan saja, kasusnya ganti.", "Didn't pass? Retry anytime. You'll get fresh cases.")}</li>
        </ul>
      </Board>
    </Screen>
  );
}

function Question({ one, at, id, name, onAnswer }: { one: Case; at: number; id: string; name: string; onAnswer: (ok: boolean) => void }) {
  const bi = useBi();
  const key = one.file === "gaya.css" ? "css" : "html";
  const [source, setSource] = useState(one.start);
  const [phone, setPhone] = useState(true), [busy, setBusy] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const lock = async () => {
    if (busy) return;
    setBusy(true);
    const doc = frame.current!.contentDocument!;
    await arrived(doc);
    // A page can look right with a line left half written, and break on the next change.
    let ok = !unfinished(one.file, source[key]);
    try { ok &&= one.ok(doc); } catch { ok = false; }
    onAnswer(ok);
  };
  return (
    <Scene lesson={id} onNext={() => {}} id={one.id} title={bi(`Ujian ${name}`, `${name} exam`)} solved={false} step={one.id}
      controls={one.sizes && <span className="levels" role="group" aria-label={bi("Ukuran layar", "Screen size")}>{([[bi("HP", "Phone"), true], ["Laptop", false]] as const).map(([label, small]) => <button type="button" key={label} aria-pressed={phone === small} onClick={() => setPhone(small)}>{label}</button>)}</span>}
      ask={bi(`Kasus ${at + 1} dari ${ASKED}. Kata pengunjung:`, `Case ${at + 1} of ${ASKED}. Visitor says:`)}
      todo={<>"{tx(one.symptom, "ujian")}" {bi("Benerin kodenya.", "Fix the code.")}</>}
      action={<ActionButton busy={busy} onClick={lock}>{at === ASKED - 1 ? bi("Kumpulkan", "Submit") : bi("Kunci jawaban", "Lock answer")}</ActionButton>}
      say={<p>{one.given ? tx(one.given, "ujian") : (one.sizes ? bi("Harus enak di HP dan di laptop.", "Must work well on both phone and laptop.") : bi("Hasilnya baru ketahuan di akhir.", "Results will be revealed at the end."))}</p>}>
      <Page address={one.address}><Fit tall={340} wide={one.sizes ? LAPTOP : undefined}><Preview frame={frame} source={source} width={one.sizes ? (phone ? PHONE : LAPTOP) : undefined} /></Fit></Page>
      <section className="files" aria-label={bi("Kode", "Code")}>
        <div className="tabs"><span>{one.file}</span><TidyButton title={one.file} /></div>
        <div className="sheet"><Editor title={one.file} value={source[key]} readOnly={busy} onChange={(text) => setSource({ ...source, [key]: text })} /></div>
      </section>
    </Scene>
  );
}

function Result({ name, round, answers, onAgain }: { name: string; round: Case[]; answers: boolean[]; onAgain: () => void }) {
  const bi = useBi();
  const right = answers.filter(Boolean).length, passed = isEnough(right), missed = round.filter((_, i) => !answers[i]);
  const weak = [...new Set(missed.map((one) => one.skill))];
  return (
    <Screen name={`hasil-${passed}`} tone={passed ? "lanjut" : "catatan"} mark={`${right}/${ASKED}`} pose={passed ? "keren" : "fokus"} title={passed ? bi("Lulus ujian", "Exam passed") : bi("Belum lulus", "Not passed yet")} bar={<a href={to("skill")}>{bi("Skill", "Skills")}</a>} kind="end" tape={{ front: passed ? bi(`${name} dikuasai`, `${name} mastered`) : bi("Coba lagi", "Try again"), back: bi(`${right} dari ${ASKED} betul`, `${right} of ${ASKED} right`) }}
      detail={<><h2>{bi(`${right} dari ${ASKED} betul`, `${right} of ${ASKED} right`)}</h2><p>{passed ? bi(`${name} sekarang utuh di skill tree-mu.`, `${name} is now complete on your skill tree.`) : bi(`Paling banyak boleh salah ${FORGIVEN}.`, `At most ${FORGIVEN} mistake allowed.`)}</p></>}>
      <Board action={passed ? <NavLink variant="primary" href={to("skill")}>{bi("Lihat di skill tree", "View in skill tree")}</NavLink> : <ActionButton onClick={onAgain}>{bi("Coba lagi", "Try again")}</ActionButton>}>
        <p className={css.lead}><b>{bi(`${right} dari ${ASKED} betul.`, `${right} of ${ASKED} right.`)}</b> {passed ? bi(`${name} sekarang utuh di skill tree-mu.`, `${name} is now complete on your skill tree.`) : bi("Ulangi yang masih lemah, lalu coba lagi.", "Revisit the shaky skills, then try again.")}</p>
        {weak.map((skill) => (
          <section key={skill} className={css.weak} aria-label={nameOf(skill)}>
            <ul className={`wrongs ${css.wrongs}`}>{missed.filter((one) => one.skill === skill).map((one) => <li key={one.id}><p>{`"${tx(one.symptom, "ujian")}"`}</p><p>{tx(one.truth, "ujian")}</p></li>)}</ul>
            {!passed && <NavLink href={to(skill)}>{bi("Ulangi", "Review")} {nameOf(skill)}</NavLink>}
          </section>
        ))}
      </Board>
    </Screen>
  );
}
