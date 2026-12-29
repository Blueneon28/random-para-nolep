import { internet } from "./contents";

export type Book = { id: string; title: string; kind: "Pengetahuan" | "Komik" | "Novel"; cover: string; synopsis: string };

/** The one book that can be read. Its chapters are in contents.ts. */
export const main: Book = {
  id: internet.id, title: internet.title, kind: "Pengetahuan", cover: new URL("../assets/library/0.avif", import.meta.url).href,
  synopsis: "Penjelasan cara kerja internet dari dasar, lengkap dengan gambar, percobaan, dan sumber. Ceritanya mengikuti sebuah foto yang dikirim Moci di Jakarta kepada Nala di Makassar.",
};
/** Books still to come. Only their covers and what they are about are shown. */
export const coming: Book[] = [
  { id: "bulan", title: "Mengapa Bulan Tidak Jatuh?", kind: "Pengetahuan", cover: new URL("../assets/library/1.avif", import.meta.url).href, synopsis: "Bola yang dilempar akan kembali ke tanah. Kalau Bumi juga menarik Bulan, kenapa Bulan tetap di langit?" },
  { id: "moci-digital", title: "Moci di Dunia Digital", kind: "Komik", cover: new URL("../assets/library/2.avif", import.meta.url).href, synopsis: "Satu ketukan kaki di papan ketik membuat Moci tersedot ke dalam laptop. Ada yang menunggunya di balik layar." },
  { id: "detektif", title: "Detektif Algoritma", kind: "Komik", cover: new URL("../assets/library/3.avif", import.meta.url).href, synopsis: "Biskuit hilang, tepung tumpah. Jejak kaki menuju kaleng merah, tapi tak satu pun mengarah keluar." },
  { id: "tanpa-sinyal", title: "Kota Tanpa Sinyal", kind: "Novel", cover: new URL("../assets/library/4.avif", import.meta.url).href, synopsis: "Semua pemancar di kota padam pada pukul enam sore. Di atas gedung sekolah, Raka menerima satu pesan terakhir." },
  { id: "perpustakaan", title: "Perpustakaan Terakhir", kind: "Novel", cover: new URL("../assets/library/5.avif", import.meta.url).href, synopsis: "Setiap tengah malam, satu buku lenyap dari rak. Malam ini giliran buku yang menyimpan nama semua orang di kota." },
];
