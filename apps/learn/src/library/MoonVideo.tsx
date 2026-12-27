import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useVisibility } from "./playback";
import css from "./Media.module.css";

export function MoonVideo() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useLayoutEffect(() => { if (open) ref.current?.scrollIntoView({ block: "nearest" }); }, [open]);
  useVisibility(ref, close, open);
  return <div className={css.video}>
    <p>Dari satelit DSCOVR, Bulan terlihat melintas di depan Bumi. Rangkaian foto ini memperlihatkan sebagian kecil perjalanannya mengelilingi Bumi.</p>
    <button aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? "Tutup video" : "Tonton video NASA di YouTube"}
    </button>
    {open && <>
      <iframe ref={ref} title="EPIC View of Moon Transiting the Earth, NASA dan NOAA"
        src="https://www.youtube-nocookie.com/embed/DMdhQsHbWTs"
        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <a href="https://www.youtube.com/watch?v=DMdhQsHbWTs" target="_blank" rel="noopener noreferrer">Buka di YouTube ↗</a>
    </>}
  </div>;
}
