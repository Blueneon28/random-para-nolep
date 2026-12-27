import art from "../../assets/library/digital.avif";
import { Frame, Recap, type Strip } from "../../library/Strip";
import { Panel } from "../../library/moci-digital";

const story: Strip = {
  art,
  frames: [
    { alt: "Moci mendekati laptop di meja.", line: "Kok nyala sendiri?", side: "right" },
    { alt: "Kaki Moci menekan tombol bercahaya.", line: "KLIK!", sound: true, side: "right" },
    { alt: "Moci tersedot ke lorong penuh kotak.", line: "WAAAA!", sound: true },
    { alt: "Ujung ekor Moci berubah jadi empat kotak putih.", line: "Ekorkuuu!", side: "left" },
    { alt: "Makhluk kotak menunjuk pintu emas.", line: "Jalan pulang? Lewat sini!" },
    { alt: "Moci melompat ke kamar. Teman barunya mengintip dari laptop.", line: "Eh, kamu ikut?!", side: "right" },
  ],
};

export const start = <><Frame story={story} at={0} /><Frame story={story} at={1} /></>;
export const middle = <><Frame story={story} at={2} /><Panel><Frame story={story} at={3} /></Panel></>;
export const end = <><Frame story={story} at={4} /><Frame story={story} at={5} /></>;
export const recap = <Recap story={story} frames={[1, 2, 4, 5]} line="Sekali pencet, pulang bawa teman!" />;
