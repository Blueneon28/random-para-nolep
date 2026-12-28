import { useEffect, useRef, useState } from "react";
import { lessons } from "./lessons";
import { glossaryOf } from "./lib/glossary";
import { terms } from "./lib/istilah";
import { useJournal } from "./lib/useJournal";
import { internetBook } from "./library/internetBook";
import { references, sourceURL, type Source } from "./library/references";
import { ActionButton } from "./ui/controls/Action";
import css from "./Encyclopedia.module.css";
import { to } from "./lib/route";

type Reading = { page: number; source: Source; related: string[] };
const readings: Record<string, Reading> = {
  server: { page: 2, source: "roles", related: ["klien", "http", "get"] },
  klien: { page: 5, source: "roles", related: ["server", "get", "http"] },
  paket: { page: 3, source: "packets", related: ["router", "ip"] },
  router: { page: 3, source: "packets", related: ["paket", "ip"] },
  http: { page: 4, source: "roles", related: ["get", "klien", "server"] },
  get: { page: 4, source: "get", related: ["http", "server", "klien"] },
};

function relatedTo(name: string, names: string[]) {
  const entry = terms[name]!;
  const lesson = entry.from.split("/")[0];
  const candidates = [
    ...(readings[name]?.related ?? []),
    ...entry.means.toLowerCase().split(/[^a-z0-9-]+/),
    ...names.filter(other => terms[other]!.from.split("/")[0] === lesson),
    ...names.filter(other => terms[other]!.means.toLowerCase().split(/[^a-z0-9-]+/).includes(name)),
  ];
  return [...new Set(candidates)].filter(other => other !== name && names.includes(other)).slice(0, 4);
}

type Props = { initial?: string; library: boolean; close: () => void };

export default function Encyclopedia({ initial, library, close }: Props) {
  const [trail, setTrail] = useState(initial ? [initial] : []);
  const [query, search] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const journal = useJournal();
  const { groups } = glossaryOf(journal);
  const learned = groups.flatMap(group => group.words.map(word => word.name));
  const names = [...new Set(library ? [...learned, ...Object.keys(readings)] : learned)].sort();
  const name = trail.at(-1);
  const entry = name ? terms[name] : undefined;
  const lesson = entry && lessons.find(item => item.id === entry.from.split("/")[0]);
  const reading = name ? readings[name] : undefined;
  const related = entry && name ? relatedTo(name, names) : [];
  const term = query.trim().toLowerCase();
  const results = names.filter(key => [key, terms[key]!.plain, terms[key]!.means].join(" ").toLowerCase().includes(term));
  const select = (key: string) => setTrail([...trail, key]);

  useEffect(() => {
    const target = name ? heading.current : field.current;
    target?.closest("dialog")?.scrollTo(0, 0);
    target?.focus({ preventScroll: true });
  }, [name]);

  return <>
    <header>
      {name ? <ActionButton variant="text" onClick={() => setTrail(trail.slice(0, -1))}>
        ← {trail.length > 1 ? trail.at(-2) : "Semua istilah"}
      </ActionButton> : <h2>Ensiklopedia</h2>}
      <button className={css.close} aria-label="Tutup ensiklopedia" onClick={close}>×</button>
    </header>
    {entry && name ? <div className={css.detail}>
      <h2 tabIndex={-1} ref={heading}>{name}{entry.plain && <span> / {entry.plain}</span>}</h2>
      <p>{entry.means}</p>
      {related.length > 0 && <section>
        <h3>Istilah terkait</h3>
        <div className={css.links}>{related.map(other =>
          <ActionButton variant="text" key={other} onClick={() => select(other)}>{other}</ActionButton>)}</div>
      </section>}
      <section>
        <h3>Baca lebih lanjut</h3>
        {lesson && <a href={to(lesson.id)} target="_blank" rel="noopener noreferrer">Materi Learn · {lesson.name} ↗</a>}
        {reading && <a href={to(`library/${internetBook.id}/${internetBook.chapter}/${reading.page}`)} target="_blank" rel="noopener noreferrer">
          {internetBook.title} · Halaman {reading.page} ↗
        </a>}
        {reading && <a href={sourceURL(reading.source)} target="_blank" rel="noopener noreferrer">
          {references[reading.source].label} · IETF RFC {references[reading.source].rfc} §{references[reading.source].section} ↗
        </a>}
      </section>
      <ActionButton onClick={close}>{initial ? "Kembali ke bacaan" : library ? "Kembali ke rak" : "Kembali ke kamus"}</ActionButton>
    </div> : <>
      <input ref={field} type="search" aria-label="Cari istilah atau artinya" placeholder="Cari istilah atau artinya"
        value={query} onChange={event => search(event.currentTarget.value)} />
      <p role="status">{results.length ? results.length + " istilah" : "Istilah belum ditemukan. Coba kata lain."}</p>
      {results.map(key => <button key={key} className={css.row} onClick={() => select(key)}>
        <b>{key}</b> {terms[key]!.plain}<span aria-hidden="true">→</span>
      </button>)}
      {!results.length && query && <ActionButton variant="text" onClick={() => { search(""); field.current?.focus(); }}>Hapus pencarian</ActionButton>}
    </>}
  </>;
}
