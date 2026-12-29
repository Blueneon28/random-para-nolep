import { type ReactNode, useEffect, useState } from "react";
import { ActionButton, Board, NavLink, Screen } from "./Form";
import type { Book, Lesson } from "./lessons";
import { lessonAbout, lessonName } from "./lib/en/meta";
import { useBi } from "./lib/lang";
import { LanguageSwitch, SettingsButton } from "./Top";
import css from "./Fetched.module.css";
import { to } from "./lib/route";

/**
 * Waits for the file a lesson is in. It holds the whole lesson and its review, so nothing more is needed from
 * the network once it is open.
 */
export function Fetched({ lesson, load, children }: { lesson: Lesson; load: () => Promise<Book>; children: (book: Book) => ReactNode }) {
  const bi = useBi();
  const [book, setBook] = useState<Book | null>(null), [failed, fail] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => {
    let here = true;
    load().then((it) => { if (here) setBook(it); }, () => { if (here) fail(true); });
    return () => { here = false; };
  }, [load]);
  if (book) return children(book);
  if (!failed) return <div className="play">
    <header className="bar"><a href={to("")}>{bi("Keluar", "Exit")}</a><span className="serial">{lesson.code}</span><LanguageSwitch compact /><SettingsButton /></header>
    <main><p role="status" className={css.wait}>{bi("Sebentar...", "Just a moment...")}</p></main>
  </div>;
  // A browser may remember that a file failed, or the file may be gone since a release. Loading the page again settles both.
  const again = () => { setBusy(true); load().then(setBook, () => { if (navigator.onLine) location.reload(); else setBusy(false); }); };
  const lName = lessonName(lesson), lAbout = lessonAbout(lesson);
  return (
    <Screen name={`gagal-${lesson.id}`} tone="catatan" mark={lesson.code.slice(-2)} pose="tanya" title={bi("Materinya belum terbuka", "Couldn't open this lesson")} bar={<a href={to("")}>Menu</a>} kind="end" tape={{ front: bi("Belum terbuka", "Not loaded"), back: lName }}
      detail={<><p className="serial">{lesson.code}</p><h2>{lName}</h2><p>{lAbout}</p></>}>
      <Board action={<ActionButton busy={busy} onClick={again}>{bi("Coba lagi", "Try again")}</ActionButton>} more={<NavLink href={to("")}>{bi("Kembali ke menu", "Back to menu")}</NavLink>}>
        <p>{bi("Isinya gagal diunduh. Cek internetmu, lalu coba lagi. Progresmu masih tersimpan.", "Failed to download the lesson. Check your connection and try again. Your progress is safe.")}</p>
      </Board>
    </Screen>
  );
}
