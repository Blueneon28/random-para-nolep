import { type ChangeEvent, useState } from "react";
import { NavLink } from "./Form";
import { useAccount } from "./lib/account";
import { lessonAbout, lessonName, stageName } from "./lib/en/meta";
import { journal } from "./lib/journal";
import { getLang, tx, useBi, usePack } from "./lib/lang";
import { progressOf, resumeAt } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { groupsOf, type Trace } from "./mistakes";
import { Block, Empty, Page } from "./Page";
import css from "./Notes.module.css";
import { to } from "./lib/route";

const dayId = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" });
const dayEn = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long" });
const Day = ({ at }: { at: string }) => <time dateTime={at}>{(getLang() === "en" ? dayEn : dayId).format(new Date(at))}</time>;

/** What the journal knows about this mistake, so whoever reads it can judge whether it was a slip. */
function Facts({ times, trace: { part, last, since } }: { times: number; trace: Trace }) {
  const bi = useBi();
  return <div className={css.facts}>
    {part && <strong>{stageName(part)}</strong>}
    <span>{times > 1 ? bi("Terakhir meleset", "Last missed") : bi("Meleset sekali,", "Missed once,")} <Day at={last} />.</span>
    {part && <span>{since.state === "clean" ? bi(<>Bagian ini selesai lagi <Day at={since.at} />, tanpa meleset atau petunjuk.</>, <>Completed cleanly on <Day at={since.at} />, with no misses or hints.</>)
      : since.state === "done" ? bi("Sesudah itu bagian ini selesai.", "Finished this part afterward.") : bi("Bagian ini belum selesai sejak itu.", "Haven't finished this part since then.")}</span>}
  </div>;
}

/** Guesses that missed, and the file that carries progress to another device. */
export function Notes() {
  const bi = useBi();
  const { user } = useAccount(), all = useJournal(), groups = groupsOf(all), { next } = progressOf(all);
  usePack(...groups.map((group) => group.id));
  const [message, setMessage] = useState("");
  function save() {
    const url = URL.createObjectURL(new Blob([journal.export()], { type: "application/json" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `progres-rpn-${new Date().toISOString().slice(0, 10)}.json` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function load(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const added = journal.import(await file.text());
      setMessage(added ? bi(`${added} catatan masuk.`, `${added} entries imported.`) : bi("Isinya sudah ada semua di sini.", "Everything in that file is already here."));
    } catch {
      setMessage(bi("File itu bukan progres dari sini.", "That file isn't a progress export from here."));
    }
  }
  return (
    <Page bar={<a href={to("")}>Menu</a>} title={bi(<>Kukira, <em>ternyata</em></>, <>I thought, <em>turns out</em></>)}>
      {groups.length ? <>
        <p className={css.lead}>{bi("Tebakanmu yang meleset. Ini bagian paling berguna buat dibaca lagi.", "Your missed guesses. This is the most useful page to revisit.")}</p>
        {groups.some((group) => group.nol) && <p className={css.lead}>{bi("Tebakan yang sama persis dijadikan satu. Yang berulang dan belum beres ada di atas. Yang cuma sekali bisa jadi salah tekan.", "Identical guesses are grouped together. Repeated unresolved ones stay at the top; a one-off might just be a misclick.")}</p>}
      </> : <Empty pose="tanya">
        <p>{bi("Belum ada tebakan yang meleset. Kalau nanti ada, isinya muncul di sini. Nggak usah takut salah tebak.", "No missed guesses yet. Whenever you miss one, it'll show up here. Don't be afraid to guess.")}</p>
          {next && <NavLink variant="primary" href={to(next.id)}>{all.length ? bi("Lanjut main", "Keep playing") : bi("Mulai main", "Start playing")}</NavLink>}
      </Empty>}
      <p className={css.lead}>{bi("Lupa arti istilah?", "Forgot a term?")} <NavLink href={to("kamus")}>{bi("Buka kamus", "Open glossary")}</NavLink></p>
      {groups.map((group) => {
        const title = group.nol ? lessonName(group.nol) : group.name === "Materi lama" ? bi("Materi lama", "Older lesson") : group.name;
        return (
          <Block key={group.id} id={`n-${group.id}`} title={title} aside={group.name !== "Materi lama" && <NavLink href={to(group.id)}>{bi("Main lagi", "Play again")}<span className="sr"> {title}</span></NavLink>}>
            {group.nol && <p className={css.about}>{group.nol.code}. {lessonAbout(group.nol)}{resumeAt(group.nol) > 0 && bi(` Kamu berhenti di bagian ${group.nol.stages?.[resumeAt(group.nol)]}.`, ` Paused at ${stageName(group.nol.stages?.[resumeAt(group.nol)] ?? "")}.`)}</p>}
            <ul className={css.guesses}>{group.guesses.map((one) => (
              <li key={JSON.stringify([one.trace?.scene, one.thought, one.truth])}>
                <p><b>{bi("Kukira", "I thought")}</b>{tx(one.thought, group.id)}{one.times > 1 && <small>{bi(`${one.times} kali`, `${one.times} times`)}</small>}</p>
                {one.truth && <p><b>{bi("Ternyata", "Turns out")}</b>{tx(one.truth, group.id)}</p>}
                {one.trace && <Facts times={one.times} trace={one.trace} />}
              </li>
            ))}</ul>
          </Block>
        );
      })}
      <section className={css.file} aria-labelledby="pindah">
        <h2 id="pindah">{bi("Pindah perangkat", "Switch devices")}</h2>
        <p>{user ? bi("Progresmu ikut akun, jadi cukup masuk di perangkat lain. File ini cadangan tambahan.", "Your progress syncs with your account. Just sign in on another device. This file is an extra backup.") : bi("Progres cuma ada di browser ini. Simpan sebagai file kalau mau dibawa.", "Progress only lives in this browser. Save it to a file to bring it elsewhere.")}</p>
        <div className={css.moves}><button type="button" className="quiet" onClick={save}>{bi("Simpan ke file", "Save to file")}</button><label className="quiet">{bi("Muat dari file", "Load from file")}<input type="file" accept="application/json,.json" onChange={load} /></label></div>
        <p role="status">{message}</p>
      </section>
    </Page>
  );
}
