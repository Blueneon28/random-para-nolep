import { useEffect, useRef, useState } from "react";
import { lessons } from "./lessons";
import { lessonName } from "./lib/en/meta";
import { glossaryOf } from "./lib/glossary";
import { terms } from "./lib/istilah";
import { enTerms } from "./lib/istilah-en";
import { tx, useBi, useLang } from "./lib/lang";
import { useJournal } from "./lib/useJournal";
import { internet } from "./library/contents";
import { sourceOf, type Source } from "./library/sources";
import { ActionButton } from "./ui/controls/Action";
import css from "./Encyclopedia.module.css";
import { to } from "./lib/route";

/** Where the book explains a word, and what it leans on there. */
type Reading = { at: string; source?: Source; related: string[] };
const FIRST = "satu-ketukan";
const readings: Record<string, Reading> = {
  server: { at: `${FIRST}/titip`, source: "roles", related: ["klien", "http", "get"] },
  klien: { at: `${FIRST}/titip`, source: "roles", related: ["server", "get", "http"] },
  isp: { at: "isp/peran", source: "peering", related: ["router", "ip"] },
  ip: { at: `${FIRST}/alamat`, source: "address", related: ["dns", "paket", "router"] },
  dns: { at: `${FIRST}/alamat`, source: "names", related: ["domain", "ip"] },
  paket: { at: `${FIRST}/paket`, source: "packets", related: ["router", "ip"] },
  router: { at: "router-modem/router", source: "packets", related: ["paket", "ip"] },
  https: { at: `${FIRST}/kunci`, source: "tls", related: ["http", "server"] },
  request: { at: `${FIRST}/minta`, source: "roles", related: ["response", "http"] },
  response: { at: `${FIRST}/minta`, source: "roles", related: ["request", "http"] },
  http: { at: `${FIRST}/minta`, source: "roles", related: ["get", "klien", "server"] },
  get: { at: `${FIRST}/minta`, source: "get", related: ["http", "server", "klien"] },
  browser: { at: "apa-itu-internet/web", source: "web", related: ["http", "url"] },
  bit: { at: "bit-byte/bit", source: "units", related: ["byte", "biner"] },
  byte: { at: "bit-byte/pola", source: "units", related: ["bit", "utf-8"] },
  biner: { at: "bit-byte/pola", related: ["bit", "byte"] },
  "utf-8": { at: "bit-byte/huruf", source: "utf8", related: ["byte"] },
  piksel: { at: "jadi-angka/piksel", related: ["byte", "kompresi"] },
  sampel: { at: "jadi-angka/suara", source: "pcm", related: ["byte", "kompresi"] },
  kompresi: { at: "kompresi/perlu", source: "deflate", related: ["byte", "piksel"] },
  bandwidth: { at: `${FIRST}/waktu`, related: ["bit"] },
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
  const lang = useLang(), bi = useBi();
  const [trail, setTrail] = useState(initial ? [initial] : []);
  const [query, search] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const journal = useJournal();
  const { groups } = glossaryOf(journal);
  const learned = groups.flatMap(group => group.words.map(word => word.key));
  const names = [...new Set(library ? [...learned, ...Object.keys(readings)] : learned)].sort();
  const name = trail.at(-1);
  const entry = name ? terms[name] : undefined;
  const shown = (key: string) => {
    const idTerm = terms[key]!;
    if (lang !== "en") return { label: key, plain: idTerm.plain, means: idTerm.means };
    const enTerm = enTerms[key];
    return { label: enTerm?.label ?? key, plain: enTerm?.plain, means: enTerm?.means ?? idTerm.means };
  };
  const lesson = entry && lessons.find(item => item.id === entry.from.split("/")[0]);
  const reading = name ? readings[name] : undefined;
  const related = entry && name ? relatedTo(name, names) : [];
  const term = query.trim().toLowerCase();
  const results = names.filter(key => {
    const s = shown(key);
    return [key, s.label, s.plain, s.means].join(" ").toLowerCase().includes(term);
  });
  const select = (key: string) => setTrail([...trail, key]);

  useEffect(() => {
    const target = name ? heading.current : field.current;
    target?.closest("dialog")?.scrollTo(0, 0);
    target?.focus({ preventScroll: true });
  }, [name]);

  const current = name && entry ? shown(name) : undefined;
  return <>
    <header>
      {name ? <ActionButton variant="text" onClick={() => setTrail(trail.slice(0, -1))}>
        ← {trail.length > 1 ? shown(trail.at(-2)!).label : bi("Semua istilah", "All terms")}
      </ActionButton> : <h2>{bi("Ensiklopedia", "Encyclopedia")}</h2>}
      <button className={css.close} aria-label={bi("Tutup ensiklopedia", "Close encyclopedia")} onClick={close}>×</button>
    </header>
    {entry && name && current ? <div className={css.detail}>
      <h2 tabIndex={-1} ref={heading}>{current.label}{current.plain && <span> / {current.plain}</span>}</h2>
      <p>{current.means}</p>
      {related.length > 0 && <section>
        <h3>{bi("Istilah terkait", "Related terms")}</h3>
        <div className={css.links}>{related.map(other =>
          <ActionButton variant="text" key={other} onClick={() => select(other)}>{shown(other).label}</ActionButton>)}</div>
      </section>}
      <section>
        <h3>{bi("Baca lebih lanjut", "Read more")}</h3>
        {lesson && <a href={to(lesson.id)} target="_blank" rel="noopener noreferrer">{bi("Materi Learn", "Learn lesson")} · {lessonName(lesson)} ↗</a>}
        {reading && <a href={to(`library/${internet.id}/${reading.at}`)} target="_blank" rel="noopener noreferrer">{tx(internet.title, "library")}{bi("", " (in Indonesian)")} ↗</a>}
        {reading?.source && <a href={sourceOf(reading.source).url} target="_blank" rel="noopener noreferrer">
          {tx(sourceOf(reading.source).label, "library")} · {tx(sourceOf(reading.source).at ?? "", "library")} ↗
        </a>}
      </section>
      <ActionButton onClick={close}>{initial ? bi("Kembali ke bacaan", "Back to reading") : library ? bi("Kembali ke rak", "Back to shelf") : bi("Kembali ke kamus", "Back to glossary")}</ActionButton>
    </div> : <>
      <input ref={field} type="search" aria-label={bi("Cari istilah atau artinya", "Search terms or meanings")} placeholder={bi("Cari istilah atau artinya", "Search terms or meanings")}
        value={query} onChange={event => search(event.currentTarget.value)} />
      <p role="status">{results.length ? bi(`${results.length} istilah`, `${results.length} ${results.length === 1 ? "term" : "terms"}`) : bi("Istilah belum ditemukan. Coba kata lain.", "No matching terms. Try another word.")}</p>
      {results.map(key => {
        const s = shown(key);
        return <button key={key} className={css.row} onClick={() => select(key)}>
          <b>{s.label}</b> {s.plain}<span aria-hidden="true">→</span>
        </button>;
      })}
      {!results.length && query && <ActionButton variant="text" onClick={() => { search(""); field.current?.focus(); }}>{bi("Hapus pencarian", "Clear search")}</ActionButton>}
    </>}
  </>;
}
