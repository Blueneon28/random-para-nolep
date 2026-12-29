import { type ReactNode, useEffect, useRef, useState } from "react";
import { ActionButton, Alert, Area, Board, Field, NavLink, Screen, Submit, useForm } from "./Form";
import type { Project } from "./lib/api/Project";
import { taskMeta } from "./lib/en/meta";
import { bi as biStatic, getLang, useBi } from "./lib/lang";
import { projects, useProjects } from "./lib/projects";
import { treeOf } from "./lib/tree";
import { useJournal } from "./lib/useJournal";
import { tasks } from "./lessons/proyek";
import css from "./Proyek.module.css";
import { to } from "./lib/route";

const dayId = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" });
const dayEn = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long" });
/** People paste addresses without the front part. */
const full = (raw: string) => (raw && !/^[a-z]+:/i.test(raw) ? `https://${raw}` : raw);
const linkError = (raw: string) => {
  if (!raw) return undefined;
  try {
    const url = new URL(full(raw));
    return url.protocol === "https:" && url.hostname.includes(".") && !url.username && !url.port && raw.length <= 280 ? undefined : biStatic("Pakai alamat https yang bisa dibuka orang lain.", "Use a public https link anyone can open.");
  } catch { return biStatic("Ini belum jadi alamat. Contoh: https://github.com/nama/halaman", "That isn't a valid URL yet. Example: https://github.com/name/page"); }
};

/** Hand in the project of a parent skill, and follow what happens to it. */
export function ProjectPage({ trunk: id }: { trunk: string }) {
  const bi = useBi();
  const trunk = treeOf(useJournal()).find((one) => one.id === id), rawTask = tasks[id], task = rawTask && taskMeta(id, rawTask), sent = useProjects().find((one) => one.trunk === id);
  const state = trunk?.mastery === 1 ? "accepted" : sent?.status === "waiting" ? "waiting" : trunk?.ready ? (sent ? "returned" : "ready") : "early";
  if (!trunk || !task) return (
    <Screen name="proyek" tone="ulang" mark="?" pose="tanya" title={bi("Belum ada proyeknya", "No project yet")} head={bi("Segera hadir", "Coming soon")} detail={<p>{bi("Tugas untuk skill ini lagi disusun.", "The project brief for this skill is still being written.")}</p>}>
      <Board action={<NavLink variant="primary" href={to("skill")}>{bi("Lihat skill tree", "View skill tree")}</NavLink>}><p>{bi("Tugas untuk skill ini lagi disusun.", "The project brief for this skill is still being written.")}</p></Board>
    </Screen>
  );
  const work = <>
    <p className={css.goal}>{task.goal}</p>
    <ul className="rules">{task.checks.map((check) => <li key={check}>{check}</li>)}</ul>
  </>;
  const done = trunk.subs.filter((sub) => sub.state === "whole").length;
  return (
    <Screen key={state} name={`proyek-${state}`} tone={state === "accepted" ? "lanjut" : state === "returned" ? "catatan" : "peta"} mark={trunk.mark} pose={{ accepted: "keren", waiting: "tanya", returned: "fokus", ready: "sapa", early: "fokus" }[state] as "keren"} title={bi(`Proyek ${task.name}`, `${task.name} project`)} bar={<a href={to("skill")}>{bi("Skill", "Skills")}</a>}
      told head={{ accepted: bi("Diterima", "Accepted"), waiting: bi("Lagi diperiksa", "Under review"), returned: bi("Perlu diperbaiki", "Needs revisions"), ready: bi("Siap dikirim", "Ready to submit"), early: bi("Belum bisa dikirim", "Not ready yet") }[state]}
      detail={{
        accepted: <p>{bi(`${task.name} utuh di skill tree-mu.`, `${task.name} is complete on your skill tree.`)}</p>,
        waiting: <p>{bi("Hasilnya dikirim ke emailmu, dan muncul di sini.", "The result will be emailed to you and shown here.")}</p>,
        returned: <p>{bi("Perbaiki, lalu kirim lagi. Bisa berkali-kali.", "Revise and resubmit as many times as you need.")}</p>,
        ready: <p>{bi("Semua ujiannya sudah lulus. Tinggal ini.", "All exams passed. Just this left.")}</p>,
        early: <p>{bi(`${done} dari ${trunk.subs.length} ujian sudah lulus.`, `${done} of ${trunk.subs.length} exams passed.`)}</p>,
      }[state]}>
      {state === "accepted" && <Board action={<NavLink variant="primary" href={to("skill")}>{bi("Lihat di skill tree", "View in skill tree")}</NavLink>}>{sent?.remark ? <Remark text={sent.remark} /> : <p>{task.goal}</p>}</Board>}
      {state === "waiting" && <Waiting sent={sent!} />}
      {state === "early" && <Board action={<NavLink variant="primary" href={to("skill")}>{bi("Lihat skill tree", "View skill tree")}</NavLink>}>
        <p>{bi("Yang belum:", "Still needed:")} <b>{trunk.subs.filter((sub) => sub.state !== "whole").map((sub) => sub.name).join(", ")}</b>.</p>
        {work}
      </Board>}
      {(state === "ready" || state === "returned") && <Send trunk={id} before={sent}>{state === "returned" && <Remark text={sent!.remark!} />}{work}</Send>}
    </Screen>
  );
}

const Remark = ({ text }: { text: string }) => {
  const bi = useBi();
  return <div className={`remark ${css.remark}`}><h2>{bi("Catatan pemeriksa", "Reviewer notes")}</h2><p>{text}</p></div>;
};
export const Links = ({ project }: { project: Project }) => {
  const bi = useBi();
  return <ul className={`links ${css.links}`}>{([["Web", project.live_url], [bi("Kode", "Code"), project.code_url]] as const).map(([name, url]) => url && <li key={name}><span>{name}</span><a href={url} target="_blank" rel="noopener noreferrer nofollow">{url.replace("https://", "")}</a></li>)}</ul>;
};

function Waiting({ sent }: { sent: Project }) {
  const bi = useBi();
  const withdrawLabel = bi("Batalkan kiriman", "Withdraw submission");
  const [error, setError] = useState(""), [sure, setSure] = useState(false), [busy, setBusy] = useState(false);
  const keep = useRef<HTMLButtonElement>(null), ask = useRef<HTMLButtonElement>(null), asked = useRef(false);
  // The pressed button makes room for the others, so the focus goes with it.
  useEffect(() => { if (sure) keep.current?.focus(); else if (asked.current) ask.current?.focus(); asked.current = sure; }, [sure]);
  const withdraw = async () => {
    if (busy) return;
    setBusy(true);
    try { await projects.withdraw(sent.id); } catch { setError(bi("Belum batal. Mungkin sudah selesai diperiksa, atau servernya nggak menjawab.", "Couldn't withdraw. It may already be reviewed, or the server isn't responding.")); }
    setBusy(false);
  };
  const date = (getLang() === "en" ? dayEn : dayId).format(new Date(sent.sent_at));
  return (
    <Board action={<NavLink variant="primary" href={to("skill")}>{bi("Lihat skill tree", "View skill tree")}</NavLink>}
      // "Nggak jadi" keeps the whole width of the button it replaces, so a second press can never land on "Ya, batalkan".
      more={sure ? <><span className={css.stay} data-room={withdrawLabel}><button ref={keep} type="button" className="textlink" onClick={() => setSure(false)}>{bi("Nggak jadi", "Cancel")}</button></span><button type="button" className="textlink" aria-disabled={busy || undefined} onClick={withdraw}>{bi("Ya, batalkan", "Yes, withdraw")}</button></>
        : <button ref={ask} type="button" className="textlink" onClick={() => setSure(true)}>{withdrawLabel}</button>}>
      <p>{bi(`Dikirim ${date}. Yang memeriksa orang, bukan mesin, jadi bisa makan waktu beberapa hari.`, `Submitted ${date}. Reviewed by a real person, not a bot, so it can take a few days.`)}</p>
      <Links project={sent} />
      <Alert>{error}</Alert>
    </Board>
  );
}

function Send({ trunk, before, children }: { trunk: string; before?: Project; children: ReactNode }) {
  const bi = useBi();
  const { errors, busy, props } = useForm((read) => {
    const live = read("live_url"), code = read("code_url");
    return { live_url: linkError(live) ?? (live || code ? undefined : biStatic("Isi minimal satu link.", "Fill in at least one link.")), code_url: linkError(code), story: read("story") ? undefined : biStatic("Ceritakan sedikit dulu.", "Tell us a little bit first.") };
  }, (read) => projects.send({ trunk, live_url: full(read("live_url")) || null, code_url: full(read("code_url")) || null, story: read("story") }),
    (code) => (code === 409 ? { form: biStatic("Kirimannya nggak masuk. Mungkin masih ada yang lagi diperiksa. Muat ulang halamannya.", "Submission couldn't go through. One might still be under review. Reload the page.") } : code === 400 ? { form: biStatic("Ada link yang nggak bisa dipakai. Cek lagi alamatnya.", "One of the links isn't valid. Double-check the URL.") } : {}));
  // The button stays in sight on a long form, but the message is at its end.
  useEffect(() => { if (errors.form) props.ref.current?.querySelector("[role=alert]")?.scrollIntoView({ block: "nearest" }); }, [errors]);
  return (
    <Board form={props} action={<Submit busy={busy}>{before ? bi("Kirim lagi", "Resubmit") : bi("Kirim proyek", "Submit project")}</Submit>}>
      {children}
      <Field label={bi("Link web-nya", "Live site link")} name="live_url" type="text" inputMode="url" autoComplete="off" defaultValue={before?.live_url ?? ""} hint={bi("Halaman yang bisa langsung dibuka.", "A page anyone can open right away.")} error={errors.live_url} />
      <Field label={bi("Link kodenya", "Code repository link")} name="code_url" type="text" inputMode="url" autoComplete="off" defaultValue={before?.code_url ?? ""} hint={bi("GitHub atau tempat lain. Repo publik bisa menampilkan nama dan email dari Git, jadi cek dulu.", "GitHub or similar. Public repos can show your Git name and email, so double-check first.")} error={errors.code_url} />
      <Area label={bi("Bagian paling susah", "Hardest part")} name="story" maxLength={1000} defaultValue={before?.story ?? ""} hint={bi("Yang mana, dan gimana kamu memecahkannya?", "What was it, and how did you solve it?")} error={errors.story} />
      <Alert>{errors.form}</Alert>
    </Board>
  );
}
