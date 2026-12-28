import { type ReactNode, useEffect, useState } from "react";
import { BARRED, codeOf, LEFT } from "./Admin";
import { ActionButton, Alert, NavLink } from "./Form";
import { call } from "./lib/account";
import type { StuckLesson } from "./lib/api/StuckLesson";
import { lessons } from "./lessons";
import { PARTS } from "./mistakes";
import { Block, Empty, Page } from "./Page";
import css from "./StuckList.module.css";
import { to } from "./lib/route";

const day = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" });
/** How many lessons are shown before asking for the rest. */
const FIRST = 10;

const sum = (counts: number[]) => counts.reduce((total, one) => total + one, 0);
const lessonOf = (one: StuckLesson) => lessons.find((lesson) => lesson.id === one.lesson);
const reportsOf = (one: StuckLesson) => sum(one.reports.map(({ times }) => times));
const stoppedAt = (one: StuckLesson) => sum(one.stopped.map(({ people }) => people));
/** Reports and people who left weigh the same. Then the mistake most people share decides. Lessons that no longer exist come last, and so does what someone made up. */
const worstFirst = (a: StuckLesson, b: StuckLesson) => Number(!!lessonOf(b)) - Number(!!lessonOf(a))
  || reportsOf(b) + stoppedAt(b) - reportsOf(a) - stoppedAt(a)
  || (b.missed[0]?.people ?? 0) - (a.missed[0]?.people ?? 0) || b.started - a.started;
const isTrouble = (one: StuckLesson) => !!(one.reports.length || one.stopped.length || one.missed.length || one.hints.length);

/** In which lessons people get stuck, the worst first, so an admin knows what to mend. Nobody is named, because the server does not say. */
export function StuckList() {
  const [list, setList] = useState<StuckLesson[] | null>(null), [error, setError] = useState(""), [loading, setLoading] = useState(true), [whole, setWhole] = useState(false);
  const load = async () => {
    setLoading(true);
    try { setList(((await call("GET", "admin/stuck")) as StuckLesson[]).filter(isTrouble).sort(worstFirst)); setError(""); }
    catch (reason) { const code = codeOf(reason); setError(code === 404 ? BARRED : code === 401 ? LEFT : "Rekapnya belum bisa dimuat. Servernya nggak menjawab."); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);
  // The button that asked for the rest is gone, so the first lesson it brought takes the focus.
  useEffect(() => {
    const title = whole && list?.[FIRST] && document.getElementById(`s-${list[FIRST].lesson}`);
    if (!title) return;
    title.tabIndex = -1;
    title.focus();
  }, [whole]);
  const shown = whole ? list : list?.slice(0, FIRST);
  return (
    <Page bar={<a href={to("akun")}>Akun</a>} title={<>Orang <em>nyangkut</em></>}>
      <p className={css.lead}>Materi yang paling perlu dibenahi ada di atas, dihitung dari kiriman bingung ditambah orang yang berhenti. <NavLink href={to("admin")}>Periksa proyek</NavLink></p>
      {error && <div className={css.failed}><Alert>{error}</Alert><ActionButton variant="quiet" busy={loading} onClick={load}>Coba lagi</ActionButton></div>}
      {!shown ? !error && <p role="status">Memuat rekap...</p>
        : !shown.length ? <Empty pose="keren"><p>Belum ada yang nyangkut. Kiriman bingung, tebakan meleset, dan orang yang berhenti di tengah materi akan muncul di sini.</p></Empty>
        : <>
          <p className={css.lead}>Yang main tanpa akun cuma terlihat lewat kiriman bingungnya. Kalau baru satu atau dua orang, bisa jadi kebetulan.</p>
          {shown.map((one) => <Trouble key={one.lesson} one={one} />)}
          {shown.length < list!.length && <div><ActionButton variant="quiet" onClick={() => setWhole(true)}>Tampilkan {list!.length - shown.length} materi lagi</ActionButton></div>}
        </>}
    </Page>
  );
}

function Trouble({ one }: { one: StuckLesson }) {
  const lesson = lessonOf(one), reports = reportsOf(one), stopped = stoppedAt(one);
  /** The step may have had another name when it was reported. */
  const step = (part: number, stage?: string | null) => { const name = stage ?? lesson?.stages?.[part]; return `Langkah ${part + 1}${name ? `, ${name}` : ""}`; };
  const scene = (id: string) => (Object.hasOwn(PARTS, id) ? PARTS[id] : id.replaceAll("-", " "));
  return (
    <Block id={`s-${one.lesson}`} title={lesson?.name ?? one.lesson} aside={<span className={css.code}>{lesson?.code ?? "Materi lama"}</span>}>
      <p className={css.sum}>{one.started ? `${one.started} orang mulai, ${one.finished} lulus.` : "Belum ada yang main pakai akun."}</p>
      <div className={css.parts}>
        {reports > 0 && <Part title="Kiriman bingung" total={`${reports} kiriman`}>
          {one.reports.map(({ part, stage, times }) => <Row key={`${part} ${stage}`} count={`${times} kiriman`}>{step(part, stage)}</Row>)}
          {one.notes.map(({ part, stage, note, sent_at }, i) => <li key={i} className={css.note}><p>{note}</p><small>{step(part, stage)}, <time dateTime={sent_at}>{day.format(new Date(sent_at))}</time></small></li>)}
        </Part>}
        {stopped > 0 && <Part title="Berhenti di tengah" total={`${stopped} orang`}>
          {one.stopped.map(({ part, people }) => <Row key={part} count={`${people} orang`}>{step(part)}</Row>)}
        </Part>}
        {one.missed.length > 0 && <Part title="Tebakan meleset">
          {one.missed.map(({ scene: at, thought, truth, people }) => <Row key={`${at} ${thought} ${truth}`} count={`${people} orang`}><b>{thought}</b>{truth && <span>{truth}</span>}<small>{scene(at)}</small></Row>)}
        </Part>}
        {one.hints.length > 0 && <Part title="Petunjuk dibuka">
          {one.hints.map(({ scene: at, people }) => <Row key={at} count={`${people} orang`}>{scene(at)}</Row>)}
        </Part>}
      </div>
    </Block>
  );
}

const Part = ({ title, total, children }: { title: string; total?: string; children: ReactNode }) => <section><h3>{title}{total && <small>{total}</small>}</h3><ul>{children}</ul></section>;
const Row = ({ count, children }: { count: string; children: ReactNode }) => <li><div>{children}</div><em>{count}</em></li>;
