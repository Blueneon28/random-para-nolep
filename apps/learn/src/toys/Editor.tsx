import { Fragment, type KeyboardEvent, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useBi } from "../lib/lang";
import css from "./Editor.module.css";
import { breakAt, fit, type Key, keyOf, nextGap, type Piece, SAID_EN } from "./pieces";
import { tidy } from "./tidy";

type Kind = "tag" | "attr" | "text" | "value" | "figure" | "quiet";
type Coloured = [Kind | null, string];

/** Colours by position, like a real editor: an unclosed quote paints everything it swallows. */
function readHtml(code: string): Coloured[] {
  const out: Coloured[] = [];
  const parts = /(<!--[\s\S]*?(?:-->|$))|(<\/?[a-z][\w-]*)((?:"[^"]*(?:"|$)|'[^']*(?:'|$)|[^>"'])*)(>?)|([^<]+|<)/gi;
  for (const [, comment, tag, inside = "", end = "", text] of code.matchAll(parts)) {
    if (comment) out.push(["quiet", comment]);
    else if (tag) {
      out.push(["tag", tag]);
      for (const [piece] of inside.matchAll(/"[^"]*"?|'[^']*'?|[\w-]+|[^\w"'-]+/g)) out.push([/^["']/.test(piece) ? "value" : /^\w/.test(piece) ? "attr" : null, piece]);
      out.push(["tag", end]);
    } else out.push([null, text ?? ""]);
  }
  return out;
}

function readCss(code: string): Coloured[] {
  const out: Coloured[] = [];
  const parts = /(\/\*[\s\S]*?(?:\*\/|$))|([{};])|([^{};:]+)(?=:(?![^{};]*\{))|(:)([^{};]*)(?!\{)|([^{};]+)/g;
  for (const [, comment, mark, name, colon, value, other] of code.matchAll(parts)) {
    if (comment) out.push(["quiet", comment]);
    else if (mark) out.push(["quiet", mark]);
    else if (name) out.push(["attr", name]);
    else if (colon) out.push(["quiet", colon], ["value", value ?? ""]);
    else out.push(["tag", other ?? ""]);
  }
  return out;
}

export function readJs(code: string): Coloured[] {
  const parts = /(\/\/.*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|(\b(?:let|const|if|else|while|for|break|function|return|true|false|null|undefined)\b)|(\bconsole\.log\b)|([;(),{}[\]])|([\p{L}_$][\p{L}\d_$]*|[^\p{L}\d"';(),{}[\]/_$]+|[\s\S])/gu;
  return [...code.matchAll(parts)].map(([all, comment, text, figure, word, call, mark]): Coloured => [comment || mark ? "quiet" : text ? "value" : figure ? "figure" : word ? "tag" : call ? "attr" : null, all]);
}

/** Replaces text the way typing does, so undo keeps working. */
function type(field: HTMLTextAreaElement, from: number, to: number, text: string) {
  field.setSelectionRange(from, to);
  document.execCommand(text ? "insertText" : "delete", false, text);
}
/** Tab moves the chosen lines in or out by two spaces. */
function shift(field: HTMLTextAreaElement, out: boolean) {
  const { value, selectionStart: a, selectionEnd: b } = field;
  if (!out && a === b) return type(field, a, b, "  ");
  const start = value.lastIndexOf("\n", a - 1) + 1, next = value.indexOf("\n", b), stop = next < 0 ? value.length : next;
  const old = value.slice(start, stop), fresh = old.split("\n").map((line) => (out ? line.replace(/^ {1,2}/, "") : line && `  ${line}`)).join("\n");
  if (fresh === old) return;
  const first = old.length === fresh.length ? 0 : out ? -(old.match(/^ {0,2}/)![0].length) : 2;
  type(field, start, stop, fresh);
  field.setSelectionRange(Math.max(start, a + first), Math.max(start, b + fresh.length - old.length));
}
/** Where the cursor stands. The coloured copy has the same letters in the same places, and unlike the field it can be measured. */
function cursorBox(field: HTMLTextAreaElement, copy: Element) {
  const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT), letter = document.createRange();
  let left = field.selectionEnd, text = walk.nextNode() as Text | null;
  while (text && left >= text.length) { left -= text.length; text = walk.nextNode() as Text | null; }
  if (!text) return;
  letter.setStart(text, left);
  letter.setEnd(text, left + 1);
  return letter.getClientRects()[0];
}
const idOf = (title: string) => `kode-${title.replace(/\W/g, "-")}`;

/** Straightens the indentation in one press, for phones that have no Tab key. */
export const TidyButton = ({ title }: { title: string }) => {
  const bi = useBi();
  return (
    <button type="button" className={css.tidy} onClick={() => {
      const field = document.getElementById(idOf(title)) as HTMLTextAreaElement | null;
      if (!field || field.readOnly) return;
      const fresh = tidy(title, field.value);
      if (fresh === field.value) return;
      field.focus();
      type(field, 0, field.value.length, fresh);
      field.blur();
    }}>{bi("Rapikan", "Format")}</button>
  );
};

const WORDS: Piece[] = ["let", "console.log( )"], SIGNS: Piece[] = ["=", "+", "-", "*", ";"];
type KeysProps = {
  title: string; names?: string[];
  /** Labels from toys/pieces.ts, or pieces of the lesson's own. A lesson that names some gets a button to the next empty place as well. */
  words?: Piece[]; signs?: Piece[];
  /** After a run this one button stands there instead of the pieces, so a phone has room for the result. */
  onBack?: () => void;
};
/**
 * Pieces of code to press, for a phone whose keyboard hides the signs two layers deep. Pressing one does not open the
 * keyboard, so a line can be put together without it. A press on the code itself opens it as always.
 */
export function Keys({ title, names = [], words = WORDS, signs = SIGNS, onBack }: KeysProps) {
  const bi = useBi();
  const press = (act: (field: HTMLTextAreaElement) => void) => () => {
    const field = document.getElementById(idOf(title)) as HTMLTextAreaElement | null;
    if (!field || field.readOnly) return;
    if (document.activeElement !== field) { field.inputMode = "none"; field.focus({ preventScroll: true }); }
    act(field);
  };
  const put = (key: Key) => press((field) => {
    const { value, selectionStart: a, selectionEnd: b } = field, { text, cursor } = fit(value, a, key);
    type(field, a, b, text);
    field.setSelectionRange(cursor, cursor);
  });
  const enter = press((field) => {
    const { value, selectionStart: a, selectionEnd: b } = field, { at, text } = a === b ? breakAt(value, a) : { at: a, text: "\n" }; type(field, at, Math.max(at, b), text);
    // Above the first line it is the empty one that someone wants to write on.
    if (!at && !b && value) field.setSelectionRange(0, 0);
  });
  const erase = press((field) => { const { selectionStart: a, selectionEnd: b } = field; if (b) type(field, a === b ? a - 1 : a, b, ""); });
  const wipe = press((field) => {
    const { value, selectionStart: a } = field, start = value.lastIndexOf("\n", a - 1) + 1, next = value.indexOf("\n", a), end = next < 0 ? value.length : next;
    // The line and one of the breaks beside it, so no hole is left.
    if (value) type(field, next < 0 ? Math.max(0, start - 1) : start, next < 0 ? end : end + 1, "");
  });
  const own = words !== WORDS || signs !== SIGNS;
  const jump = press((field) => { const to = nextGap(field.value, field.selectionEnd); field.setSelectionRange(to, to); });
  // Holding on to the focus: without this the press would close a keyboard that is open.
  const hold = { type: "button" as const, onPointerDown: (event: { preventDefault: () => void }) => event.preventDefault() };
  return (
    <div className={css.keys} role="group" aria-label={bi("Potongan kode", "Code snippets")}>
      {onBack ? <button type="button" className={css.again} onClick={onBack}>{bi("Ubah kode", "Edit code")}</button> : <>
      <div data-no-tx="">{[...words.map(keyOf), ...names.map((one): Key => ({ put: one, label: one }))].map((key) => <button {...hold} key={key.label} onClick={put(key)}>{key.label}</button>)}</div>
      <div>{signs.map(keyOf).map((key) => <button {...hold} key={key.label} aria-label={key.said && bi(key.said, SAID_EN[key.said] ?? key.said)} onClick={put(key)}>{key.label}</button>)}
        {own && <button {...hold} aria-label={bi("Ke tempat kosong berikutnya", "Jump to next blank")} onClick={jump}>→</button>}
        <button {...hold} aria-label={bi("Baris baru", "New line")} onClick={enter}>↵</button>
        <button {...hold} aria-label={bi("Hapus satu huruf", "Delete character")} onClick={erase}>⌫</button>
        {own && <button {...hold} className={css.wipe} onClick={wipe}>{bi("Hapus baris ini", "Delete line")}</button>}</div></>}
    </div>
  );
}

/** Marks where each line of the file begins. A line that wraps keeps its one number, because the mark stands in the copy, which wraps the same way. */
const numbered = (text: string) => text.split(/(?<=\n)/).map((line, i) => <Fragment key={i}>{line}{line.endsWith("\n") && <i className={css.row} />}</Fragment>);

/** A plain textarea with the coloured text underneath, so typing, undo and screen readers stay native. */
export function Editor({ title, value, readOnly, onChange }: { title: string; value: string; readOnly?: boolean; onChange: (text: string) => void }) {
  const bi = useBi();
  const field = useRef<HTMLTextAreaElement>(null);
  // After Escape the next Tab leaves the editor, so nobody gets stuck in it.
  const leaving = useRef(false);
  const [told, setTold] = useState(false);
  // Finished: put the on-screen keyboard away so the result can be seen.
  useEffect(() => { if (readOnly) field.current?.blur(); }, [readOnly]);
  // The browser looks for the cursor before the field has grown by the new line, so after Enter it would stay below the edge.
  useLayoutEffect(() => {
    const node = field.current!, pane = node.closest(".sheet");
    if (!pane || document.activeElement !== node) return;
    const line = cursorBox(node, node.previousElementSibling!), edge = pane.getBoundingClientRect().bottom;
    if (line && line.bottom > edge) pane.scrollTop += line.bottom - edge;
  }, [value]);
  // Only what is said about a program counts its lines.
  const rows = title.endsWith(".js");
  const pieces = (title.endsWith(".css") ? readCss : title.endsWith(".js") ? readJs : readHtml)(value);
  // The first press on a piece of code lands on the empty line, or at the end.
  useEffect(() => { const node = field.current!, gap = /\n *(?=\n)/.exec(node.value), at = gap ? gap.index + gap[0].length : node.value.length; if (title.endsWith(".js")) node.setSelectionRange(at, at); }, []);

  function key(event: KeyboardEvent<HTMLTextAreaElement>) {
    const node = event.currentTarget;
    if (event.key === "Escape") { leaving.current = true; return; }
    if (event.key === "Tab" && !leaving.current && !readOnly) {
      event.preventDefault();
      setTold(true);
      shift(node, event.shiftKey);
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing && !readOnly && !event.ctrlKey && !event.metaKey) {
      // The new line starts where this one did, one step deeper after an opening brace.
      event.preventDefault();
      const { selectionStart: a, selectionEnd: b } = node, line = node.value.slice(node.value.lastIndexOf("\n", a - 1) + 1, a);
      type(node, a, b, `\n${line.match(/^ */)![0]}${/\{\s*$/.test(line) ? "  " : ""}`);
    }
    if (event.key !== "Shift") leaving.current = false;
  }
  return (
    <div className={`editor ${css.editor}`} data-rows={rows || undefined}>
      <pre aria-hidden="true">{rows && <i className={css.row} />}{pieces.map(([kind, text], i): ReactNode => { const said = rows ? numbered(text) : text; return kind ? <span key={i} data-kind={kind}>{said}</span> : <Fragment key={i}>{said}</Fragment>; })}{"\n"}</pre>
      <textarea ref={field} id={idOf(title)} aria-label={title} aria-describedby={`${idOf(title)}-keluar`} value={value} readOnly={readOnly} onKeyDown={key}
        onPointerDown={({ currentTarget: node }) => { if (node.inputMode === "none") { node.inputMode = ""; node.blur(); } }}
        spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" onChange={(event) => onChange(event.target.value)} />
      <p id={`${idOf(title)}-keluar`} className={told ? css.leave : "sr"}>{bi("Keluar dari kotak kode: tombol Esc, lalu Tab", "Leave code editor: press Esc, then Tab")}</p>
    </div>
  );
}
