import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ActionButton, Alert, Area, Submit, useForm } from "./Form";
import type { NewStuck } from "./lib/api/NewStuck";
import { call } from "./lib/account";
import { useBi } from "./lib/lang";
import type { Lesson } from "./lessons";
import css from "./Stuck.module.css";

/** The steps that were reported, until the page is loaded again. A lesson that is left and opened again still knows. */
const told = new Set<string>();

/** Says that this step is confusing, from anyone. It is no help and no guess, so nothing goes in the journal. */
export function Stuck({ lesson, at }: { lesson: Lesson; at: number }) {
  const bi = useBi();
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
    <button ref={button} type="button" className={css.open} aria-label={sent ? bi("Terkirim, bagian ini bikin bingung", "Sent, this step is confusing") : bi("Bagian ini bikin bingung", "This step is confusing")} aria-haspopup={sent ? undefined : "dialog"} aria-disabled={sent || undefined} onClick={() => { if (!sent) setOpen(true); }}>
      <span className={css.long}>{sent ? bi("Terkirim", "Sent") : bi("Bagian ini bikin bingung", "This step is confusing")}</span><span className={css.short}>{sent ? bi("Terkirim", "Sent") : bi("Bingung?", "Stuck?")}</span><span className={css.mark}>{sent ? "✓" : "?"}</span>
    </button>
    {/* Outside the bar, whose styles are for what stands in it. */}
    {open && createPortal(<dialog ref={box} className={`guide ${css.ask}`} aria-labelledby="bingung" onClose={() => { setOpen(false); button.current?.focus(); }}>
      {sent ? <div>
        <h1 id="bingung" tabIndex={-1}>{bi("Terkirim, makasih!", "Sent, thank you!")}</h1>
        <p>{bi("Sekarang ketahuan bagian mana yang perlu dibenahi. Soalmu masih menunggu.", "Now we know which part needs improvement. Your question is still waiting.")}</p>
        <div className="moves"><ActionButton onClick={close}>{bi("Kembali ke soal", "Back to question")}</ActionButton></div>
      </div> : <form {...props}>
        <h1 id="bingung" tabIndex={-1}>{bi("Bagian ini bikin bingung?", "Is this step confusing?")}</h1>
        <p>{bi("Kasih tahu, biar bisa dibenahi. Soalmu tetap menunggu.", "Let us know so we can make it clearer. Your question stays waiting.")}</p>
        <Area rows={2} label={bi("Bagian mananya? (boleh kosong)", "Which part? (optional)")} name="note" maxLength={300} value={note} onChange={(event) => write(event.target.value)} hint={bi("Terkirim tanpa nama. Jangan tulis data pribadi, seperti nama atau nomor HP.", "Sent anonymously. Please don't include personal info like your name or phone number.")} />
        <Alert>{errors.form}</Alert>
        <div className="moves">
          <ActionButton variant="quiet" onClick={close}>{bi("Nggak jadi", "Cancel")}</ActionButton>
          <Submit busy={busy}>{bi("Kirim", "Send")}</Submit>
        </div>
      </form>}
    </dialog>, document.body)}
  </>;
}
