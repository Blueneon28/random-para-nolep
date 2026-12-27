import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ActionButton, Alert, Area, Submit, useForm } from "./Form";
import type { NewStuck } from "./lib/api/NewStuck";
import { call } from "./lib/account";
import type { Lesson } from "./lessons";
import css from "./Stuck.module.css";

/** The steps that were reported, until the page is loaded again. A lesson that is left and opened again still knows. */
const told = new Set<string>();

/** Says that this step is confusing, from anyone. It is no help and no guess, so nothing goes in the journal. */
export function Stuck({ lesson, at }: { lesson: Lesson; at: number }) {
  const step = `${lesson.id} ${at}`, button = useRef<HTMLButtonElement>(null), box = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false), [sent, setSent] = useState(told.has(step)), [note, write] = useState("");
  // One id for the step, so trying again after a lost answer adds nothing.
  const [id] = useState(() => crypto.randomUUID());
  const { errors, busy, props } = useForm(() => ({}), async (read) => {
    await call("POST", "stuck", { id, lesson: lesson.id, part: at, stage: lesson.stages?.[at] ?? null, note: read("note") || null } satisfies NewStuck);
    told.add(step);
    setSent(true);
  }, () => ({}));
  useEffect(() => { if (open) box.current?.showModal(); }, [open]);
  // Also when the form makes way for the thanks, because the button that had the focus is gone then.
  useEffect(() => { if (open) box.current?.querySelector("h1")?.focus(); }, [open, sent]);
  const close = () => box.current?.close();
  return <>
    <button ref={button} type="button" className={css.open} aria-label={sent ? "Terkirim, bagian ini bikin bingung" : "Bagian ini bikin bingung"} aria-haspopup={sent ? undefined : "dialog"} aria-disabled={sent || undefined} onClick={() => { if (!sent) setOpen(true); }}>
      <span className={css.long}>{sent ? "Terkirim" : "Bagian ini bikin bingung"}</span><span className={css.short}>{sent ? "Terkirim" : "Bingung?"}</span><span className={css.mark}>{sent ? "✓" : "?"}</span>
    </button>
    {/* Outside the bar, whose styles are for what stands in it. */}
    {open && createPortal(<dialog ref={box} className={`guide ${css.ask}`} aria-labelledby="bingung" onClose={() => { setOpen(false); button.current?.focus(); }}>
      {sent ? <div>
        <h1 id="bingung" tabIndex={-1}>Terkirim, makasih!</h1>
        <p>Sekarang ketahuan bagian mana yang perlu dibenahi. Soalmu masih menunggu.</p>
        <div className="moves"><ActionButton onClick={close}>Kembali ke soal</ActionButton></div>
      </div> : <form {...props}>
        <h1 id="bingung" tabIndex={-1}>Bagian ini bikin bingung?</h1>
        <p>Kasih tahu, biar bisa dibenahi. Soalmu tetap menunggu.</p>
        <Area rows={2} label="Bagian mananya? (boleh kosong)" name="note" maxLength={300} value={note} onChange={(event) => write(event.target.value)} hint="Terkirim tanpa nama. Jangan tulis data pribadi, seperti nama atau nomor HP." />
        <Alert>{errors.form}</Alert>
        <div className="moves">
          <ActionButton variant="quiet" onClick={close}>Nggak jadi</ActionButton>
          <Submit busy={busy}>Kirim</Submit>
        </div>
      </form>}
    </dialog>, document.body)}
  </>;
}
