import { useState } from "react";
import art from "../../assets/library/detektif.avif";
import { Frame, Recap, type Strip } from "../../library/Strip";

const story: Strip = {
  art,
  frames: [
    { alt: "Detektif kecil menemukan tepung tumpah dan remah biskuit.", line: "Biskuitku hilang!", side: "right" },
    { alt: "Kaca pembesar menunjukkan jejak kaki dari tepung.", line: "Aha! Jejak kaki." },
    { alt: "Jejak berakhir persis di depan kaleng merah.", line: "Tak ada jejak balik?" },
    { alt: "Detektif menempelkan telinganya ke kaleng.", line: "Ssst…", side: "right" },
    { alt: "Tutup kaleng terangkat. Dua telinga putih muncul.", line: "KREK!", sound: true },
    { alt: "Seekor kucing putih di dalam kaleng memegang sisa biskuit.", line: "Mau separuh?", side: "right" },
  ],
};

function Listen() {
  const [heard, listen] = useState(false);
  return <>
    <Frame story={story} at={3} sound={heard ? "KRIUK…" : undefined} />
    <button aria-pressed={heard} onClick={() => listen(!heard)}>{heard ? "Berhenti mendengarkan" : "Dengarkan kaleng"}</button>
  </>;
}

export const start = <><Frame story={story} at={0} /><Frame story={story} at={1} /></>;
export const middle = <><Frame story={story} at={2} /><Listen /></>;
export const end = <><Frame story={story} at={4} /><Frame story={story} at={5} /></>;
export const recap = <Recap story={story} frames={[0, 1, 2, 5]} line="Jejaknya cuma searah. Pelakunya masih di dalam!" />;
