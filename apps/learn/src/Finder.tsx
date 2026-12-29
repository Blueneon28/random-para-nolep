import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { type Found, find } from "./lib/find";
import { useBi } from "./lib/lang";
import { lookOf, type Skill, type Sub, type Trunk } from "./lib/tree";
import { lookAt, Sign, wordOf } from "./Sign";
import css from "./Finder.module.css";

type Spot = Trunk | Sub | Skill;
const nameOf = (one: Spot) => (one.kind === "skill" ? one.label ?? one.name : one.name);
const Glass = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M10 2a8 8 0 1 0 4.6 14.5l5 5 2.8-2.8-5-5A8 8 0 0 0 10 2zm0 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" /></svg>;

/** The way into the tree by name: a word to look for, or parent, part and skill one after the other. A choice goes to its place on the map. */
export function Finder({ trunks, spot, open, onOpen, onPick }: { trunks: Trunk[]; spot?: Spot; open: boolean; onOpen: (open: boolean) => void; onPick: (one: Spot) => void }) {
  const bi = useBi();
  const door = useRef<HTMLButtonElement>(null), back = useRef(false);
  const close = () => { back.current = true; onOpen(false); };
  // Only once the button can be reached again.
  useEffect(() => { if (!open && back.current) { back.current = false; door.current?.focus(); } }, [open]);
  return <>
    <button type="button" ref={door} inert={open} className={css.door} aria-expanded={open} aria-controls={open ? "cari" : undefined} onClick={() => onOpen(!open)}><Glass /><span>{bi("Cari materi", "Find lesson")}</span></button>
    {open && <Drawer trunks={trunks} spot={spot} onClose={close} onPick={onPick} />}
  </>;
}

function Drawer({ trunks, spot, onClose, onPick }: { trunks: Trunk[]; spot?: Spot; onClose: () => void; onPick: (one: Spot) => void }) {
  const bi = useBi();
  const [typed, setTyped] = useState(""), field = useRef<HTMLInputElement>(null), sheet = useRef<HTMLElement>(null);
  // It opens where the map is: the parent and the part of what is chosen there.
  const holds = (one: Trunk | Sub): boolean => one.key === spot?.key || (one.kind === "trunk" ? one.subs.some(holds) : one.skills.some((skill) => skill.key === spot?.key));
  const [trunk, setTrunk] = useState(() => trunks.find(holds)?.key), [sub, setSub] = useState(() => trunks.flatMap((one) => one.subs).find(holds)?.key);
  // A keyboard that slides over the list would hide the list, so on a touch screen the field waits to be pressed.
  useEffect(() => { (matchMedia("(pointer:fine)").matches ? field : sheet).current?.focus(); sheet.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" }); }, []);
  /** One parent and one part open at a time. What closes above may not take the pressed row out of sight. */
  const fold = (set: (key: string | undefined) => void, key: string, isOpen: boolean) => (event: { currentTarget: HTMLElement }) => {
    const row = event.currentTarget;
    set(isOpen ? undefined : key);
    requestAnimationFrame(() => row.scrollIntoView({ block: "nearest" }));
  };
  const found = find(trunks, typed), looking = !!typed.trim();
  const keys = (event: KeyboardEvent) => { if (event.key === "Escape") { event.preventDefault(); onClose(); } };

  const skillRow = (skill: Skill, place?: Found) => {
    const look = lookAt(skill, trunks);
    return <li key={skill.key}><button type="button" className={css.skill} data-look={look} aria-current={skill.key === spot?.key || undefined} onClick={() => onPick(skill)}>
      <i className={css.sign}><Sign look={look} /></i>
      <span>{nameOf(skill)}{place && <small>{place.trunk.name} / {place.sub.name}{place.word && <> · <b>{place.word}</b></>}</small>}</span>
      <em>{wordOf(look)}</em>
    </button></li>;
  };
  const there = (one: Trunk | Sub) => <li><button type="button" className={css.there} aria-current={one.key === spot?.key || undefined} onClick={() => onPick(one)}>{bi(`Lihat ${one.name} di peta`, `Show ${one.name} on map`)}</button></li>;
  const mark = (one: Trunk | Sub) => <i className={css.mark} data-look={lookOf(one)} aria-hidden="true"><b>{one.mark}</b></i>;

  return (
    <section id="cari" ref={sheet} tabIndex={-1} className={css.drawer} aria-label={bi("Cari materi", "Find lesson")} onKeyDown={keys}>
      <div className={css.top}>
        <label className={css.field}><Glass /><input ref={field} type="search" value={typed} placeholder={bi("Misalnya RAM", "e.g. RAM")} aria-label={bi("Nama materi", "Lesson name")} enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false}
          onChange={(event) => setTyped(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && found[0]) onPick(found[0].skill); }} /></label>
        <button type="button" className={css.shut} onClick={onClose}>{bi("Tutup", "Close")}</button>
      </div>
      <p className={looking ? css.count : "sr"} role="status">{!looking ? "" : found.length ? bi(`${found.length} materi`, `${found.length} ${found.length === 1 ? "lesson" : "lessons"}`) : bi(`Nggak ada materi yang cocok dengan “${typed.trim()}”.`, `No lessons match “${typed.trim()}”.`)}</p>
      {looking ? found.length
        ? <ul className={css.rows}>{found.map((one) => skillRow(one.skill, one))}</ul>
        : <button type="button" className={css.there} onClick={() => { setTyped(""); field.current?.focus(); }}>{bi("Hapus, lalu lihat semua materi", "Clear and show all lessons")}</button>
      : <ul className={css.rows}>{trunks.map((one) => {
        const isOpen = trunk === one.key;
        return <li key={one.key}>
          <button type="button" className={css.trunk} aria-expanded={isOpen} onClick={fold(setTrunk, one.key, isOpen)}>{mark(one)}<span>{one.name}</span><em>{one.passed}/{one.total}</em></button>
          {isOpen && <ul className={css.inside}>{there(one)}{one.subs.map((part) => {
            const isOut = sub === part.key;
            return <li key={part.key}>
              <button type="button" className={css.sub} aria-expanded={isOut} onClick={fold(setSub, part.key, isOut)}>{mark(part)}<span>{part.name}</span><em>{part.passed}/{part.total}</em></button>
              {isOut && <ul className={css.inside}>{part.exam && there(part)}{part.skills.map((skill) => skillRow(skill))}</ul>}
            </li>;
          })}</ul>}
        </li>;
      })}</ul>}
    </section>
  );
}
