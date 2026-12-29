import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { journal, localDay, startLesson } from "./lib/journal";
import { place } from "./lib/place";
import { isOpen, resumeAt } from "./lib/progress";
import { examId, exams } from "./lessons/kasus-ujian";
import { Exam } from "./lessons/Ujian";
import { useJournal } from "./lib/useJournal";
import { type Lesson, lessons, type Scenes, sizeOf } from "./lessons";
import { type Card, Theory, TheoryBook } from "./lessons/Teori";
import { Brief } from "./lessons/Brief";
import { briefings } from "./lessons/briefing";
import { shotOf, Steps } from "./Steps";
import { account } from "./lib/account";
import "./lib/sync";
import { Ended } from "./Ended";
import { Fetched } from "./Fetched";
import { Gate, isGate } from "./Gate";
import { Glossary } from "./Glossary";
import { Leaving } from "./Leaving";
import { Menu } from "./Menu";
import { Notes } from "./Notes";
import { Done, Locked } from "./Posters";
import { ReviewRound } from "./ReviewRound";
import { Reviews } from "./Reviews";
import { SkillTree } from "./SkillTree";
import { Stuck } from "./Stuck";
import { LanguageSwitch, SettingsButton } from "./Top";
import { briefingFor, examTitle, lessonName, stageName } from "./lib/en/meta";
import { useBi, useLang, usePack, useTranslateSubtree } from "./lib/lang";
import { to, useRoute } from "./lib/route";

void account.load();
const Library = lazy(() => import("./Library"));

const NAMES_ID: Record<string, string> = { library: "Perpustakaan Moci", skill: "Skill tree", catatan: "Catatanku", kamus: "Kamus istilah", ulang: "Tes ulang", masuk: "Masuk", daftar: "Bikin akun", lupa: "Lupa kata sandi", "atur-ulang": "Kata sandi baru", kenalan: "Nama akun", akun: "Akun", proyek: "Proyek", admin: "Periksa proyek", "admin/nyangkut": "Orang nyangkut" };
const NAMES_EN: Record<string, string> = { library: "Moci's Library", skill: "Skill tree", catatan: "My notes", kamus: "Glossary", ulang: "Review", masuk: "Sign in", daftar: "Create account", lupa: "Forgot password", "atur-ulang": "New password", kenalan: "Account name", akun: "Account", proyek: "Project", admin: "Review projects", "admin/nyangkut": "Stuck reports" };
const nameOf = (route: string, lang: "id" | "en") => {
  const part = Object.keys(exams).find((one) => examId(one) === route);
  const found = lessons.find((one) => one.id === route);
  if (found) return lessonName(found);
  if (part) return lang === "en" ? `${examTitle(part, exams[part]!.name)} exam` : `Ujian ${exams[part]!.name}`;
  const names = lang === "en" ? NAMES_EN : NAMES_ID;
  return names[route] ?? names[route.split("/")[0]!] ?? (lang === "en" ? "Learn" : "Belajar");
};
/** Names the tab, and puts the focus on the title of a screen that does not take it itself. Without that a screen reader says nothing on arrival. */
const useArrival = (route: string) => {
  const last = useRef(route), lang = useLang();
  useEffect(() => {
    document.title = `${nameOf(route, lang)} | Random Para Nolep`;
    if (last.current === route) return;
    last.current = route;
    const title = document.querySelector("h1");
    if (!title || document.activeElement !== document.body) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [route, lang]);
};

export function App() {
  const route = useRoute(), playing = route.startsWith(examId("")) || route.startsWith("ulang/") || lessons.some((lesson) => lesson.id === route);
  useArrival(route.startsWith("library/") ? "library" : route);
  return <>{!isGate(route) && <Ended playing={playing} />}<Screen route={route} /></>;
}

function Screen({ route }: { route: string }) {
  const all = useJournal(), bi = useBi();
  usePack();
  // Refresh the menu and map at local midnight, also after the browser has slept.
  const [, setDay] = useState(() => localDay(new Date()));
  useEffect(() => {
    let timer: number;
    function refreshDay() {
      window.clearTimeout(timer);
      const now = new Date();
      setDay(localDay(now));
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
      timer = window.setTimeout(refreshDay, next.getTime() - now.getTime());
    }
    refreshDay();
    document.addEventListener("visibilitychange", refreshDay);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refreshDay);
    };
  }, []);
  const lesson = lessons.find((candidate) => candidate.id === route && sizeOf(candidate));
  if (lesson) return !isOpen(lesson, all) ? <Locked lesson={lesson} />
    : lesson.load ? <Fetched key={lesson.id} lesson={lesson} load={lesson.load}>{({ scenes, theory }) => <Play lesson={lesson} scenes={scenes} cards={theory} />}</Fetched>
    : <Play key={lesson.id} lesson={lesson} scenes={lesson.scenes} cards={lesson.theory} />;
  const part = Object.keys(exams).find((one) => examId(one) === route);
  if (part) return <Exam key={part} part={part} />;
  if (isGate(route)) return <Gate route={route} />;
  if (route === "catatan") return <Notes />;
  if (route === "library" || route.startsWith("library/")) return <Suspense fallback={<p>{bi("Membuka perpustakaan…", "Opening library…")}</p>}><Library route={route} /></Suspense>;
  if (route === "kamus") return <Glossary />;
  if (route === "ulang") return <Reviews />;
  if (route.startsWith("ulang/")) return <ReviewRound key={route} id={route.slice("ulang/".length)} />;
  return route === "skill" ? <SkillTree /> : <Menu />;
}

function Play({ lesson, scenes, cards }: { lesson: Lesson; scenes: Scenes; cards?: Card[] }) {
  const bi = useBi();
  usePack(lesson.id);
  const [at, setAt] = useState(() => resumeAt(lesson));
  const [run] = useState(() => startLesson(lesson.id, at));
  useEffect(run.listen, [run]);
  const Current = scenes[at], brief = briefingFor(lesson.id, briefings[lesson.id]);
  // The guide opens on the way in, but not for a first visit (straight to playing) or halfway through.
  // The first scene starts over once it is read, so no clock runs behind it.
  const [asking, setAsking] = useState(() => !!brief && at === 0 && journal.all().length > 0);
  const [ready, setReady] = useState(!asking);
  const guide = useRef<HTMLDialogElement>(null);
  const [card, setCard] = useState<number | null>(null);
  const book = useRef<HTMLDialogElement>(null);
  const theory = useMemo(() => ({ cards: cards ?? [], open: setCard }), [cards]);
  const stage = lesson.stages?.[at];
  const main = useRef<HTMLElement>(null), [shots] = useState(() => new Map<number, HTMLElement>());
  useTranslateSubtree(main, lesson.id);
  useTranslateSubtree(book, lesson.id, card !== null);
  const [begun, begin] = useState(false);
  useEffect(() => {
    if (card === null) return;
    run.help();
    book.current?.showModal();
    book.current?.querySelector("h1")?.focus();
  }, [card, run]);
  useEffect(() => {
    if (!asking) return;
    guide.current?.showModal();
    // Start reading at the top, not at the button.
    guide.current?.querySelector("h1")?.focus();
  }, [asking]);
  const leaving = <Leaving on={begun && !!Current} title={bi("Keluar dari materi?", "Leave this lesson?")} stay={bi("Lanjut belajar", "Keep learning")}>
    {at ? bi("Langkah yang sudah selesai tetap tersimpan. Langkah yang sedang kamu kerjakan nanti dimulai dari awal.", "Completed steps stay saved. The step you're on right now will start from the beginning next time.") : bi("Kamu masih di langkah pertama, jadi nanti dimulai dari awal.", "You're still on the first step, so next time it will start from the beginning.")}
    {run.review && bi(" Tes ulang hari ini juga belum dihitung.", " Today's review won't count yet either.")}
  </Leaving>;
  if (!Current) return <><Done lesson={lesson} />{leaving}</>;
  return (
    <div className="play">
      <header className="bar">
        <a href={to("")}>{bi("Keluar", "Exit")}</a>
        <span className="serial">{lesson.code}</span>
        {brief && Current && <button type="button" className="help" data-how="" onClick={() => setAsking(true)}>{bi("Cara main", "How to play")}</button>}
        {cards && Current && at > 0 && stage !== "Teori" && stage !== "Ingat lagi" && <button type="button" className="help" onClick={() => setCard(0)}>{bi("Teori", "Theory")}</button>}
        <Stuck key={at} lesson={lesson} at={at} />
        {stage && <span className="stage">{stageName(stage)}</span>}
        <Steps lesson={lesson} at={at} shots={shots} counts={run.review} onHelp={run.help} onHow={brief && (() => setAsking(true))}
          replay={(i, done) => { const Earlier = scenes[i]!; return <Theory.Provider value={theory}><Earlier lesson={lesson.id} onNext={done} /></Theory.Provider>; }} />
        <LanguageSwitch />
        <SettingsButton />
      </header>
      <main ref={main} onClickCapture={() => begin(true)}>
        <Theory.Provider value={theory}>
        <Current key={`${at}${ready}`} lesson={lesson.id} onNext={() => {
              shots.set(at, shotOf(main.current!));
              if (at === scenes.length - 1) {
                place.clear(lesson.id);
                run.finish();
              } else place.keep(lesson.id, at + 1);
              setAt(at + 1);
            }} />
        </Theory.Provider>
      </main>
      {leaving}
      {card !== null && <dialog ref={book} className="guide" aria-label={bi("Teori", "Theory")} onClose={() => setCard(null)}><TheoryBook cards={theory.cards} start={card} scope={lesson.id} onDone={() => book.current?.close()} /></dialog>}
      {asking && brief && <dialog ref={guide} className="guide" aria-label={bi("Cara main", "How to play")} onClose={() => { setAsking(false); setReady(true); }}><Brief name={lessonName(lesson)} brief={brief} onDone={() => guide.current?.close()} /></dialog>}
    </div>
  );
}
