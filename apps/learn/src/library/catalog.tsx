import { internetBook } from "./internetBook";
import { Fragment, type ComponentType, type ReactNode } from "react";

export const kinds = ["Semua", "Pengetahuan", "Komik", "Novel"] as const;
type Interaction = "Simulasi" | "Kuis" | "Praktikum" | "Video" | "Panel interaktif" | "Petunjuk" | "Teks tersembunyi";
export type Leaf = { title: string; body: ReactNode };
type Chapter = {
  id: string;
  pages: { title?: string; interactions: Interaction[] }[];
  load: (book: Book) => Promise<Leaf[]>;
};
export type Book = {
  id: string;
  title: string;
  cover: string;
  kind: Exclude<typeof kinds[number], "Semua">;
  genres: string[];
  topic: string;
  synopsis: string;
  minutes: number;
  /** Only the opening of a longer book. The reader is told before opening it. */
  excerpt?: true;
  chapters: Chapter[];
};

// Only the outline is needed on the shelf. Each block selects its own content after opening.
function chapter<T>(id: string, load: () => Promise<T>, pages: {
  title?: string;
  blocks: { interaction?: Interaction; render: (content: T, book: Book) => ReactNode }[];
}[]): Chapter {
  return {
    id,
    pages: pages.map(({ title, blocks }) => ({ title, interactions: blocks.flatMap(block => block.interaction ? [block.interaction] : []) })),
    async load(book) {
      const content = await load();
      return pages.map(({ title, blocks }) => ({
        title: title ?? book.title,
        body: blocks.map((block, key) => <Fragment key={key}>{block.render(content, book)}</Fragment>),
      }));
    },
  };
}

const internet = chapter(internetBook.chapter, () => import("./internet"), [
  { title: "Perjalanan sebuah foto", blocks: [
    { render: m => m.opening },
  ] },
  { title: "Dua kali perjalanan", blocks: [
    { render: m => m.delivery },
    { interaction: "Simulasi", render: m => <m.Delivery /> },
  ] },
  { title: "Apa yang dikirim?", blocks: [
    { render: m => m.data },
  ] },
  { title: "Ponsel Nala menyala", blocks: [
    { render: m => m.receive },
  ] },
  { title: "Siapa yang meminta?", blocks: [
    { render: m => m.client },
  ] },
  { title: "Sekarang giliranmu", blocks: [
    { render: m => m.quiz },
    { interaction: "Kuis", render: m => <m.Question /> },
  ] },
  { title: "Bulan yang sama", blocks: [
    { render: m => m.moon },
  ] },
  { title: "Catatan bacaan", blocks: [
    { render: m => m.sources },
  ] },
]);

type Excerpt = {
  Illustration?: ComponentType;
  opening: string;
  action: string;
  ending: string;
  question: string;
  source?: { url: string; label: string };
};

function excerpt(interaction: Interaction, load: () => Promise<Excerpt>, video?: () => Promise<ComponentType>) {
  return chapter<{ text: Excerpt; view: typeof import("./Excerpt"); Video?: ComponentType }>("cuplikan", async () => {
    const [text, view, Video] = await Promise.all([load(), import("./Excerpt"), video?.()]);
    return { text, view, Video };
  }, [
    { blocks: [{ render: ({ view }, book) => <view.Opening book={book} /> }] },
    { title: "Halaman pertama", blocks: [
      { render: ({ text }) => <>
        <p>{text.opening}</p>
        {text.Illustration && <text.Illustration />}
      </> },
      { interaction, render: ({ view, text }) => <view.Reveal action={text.action} ending={text.ending} /> },
    ] },
    { title: "Coba bayangkan", blocks: [
      { render: ({ text }) => <p>{text.question}</p> },
      ...(video ? [{ interaction: "Video" as const, render: ({ Video }: { Video?: ComponentType }) => Video && <Video /> }] : []),
    ] },
    { title: "Akhir cuplikan", blocks: [{ render: ({ view, text }, book) => <view.End book={book} source={text.source} /> }] },
  ]);
}

type Comic = { start: ReactNode; middle: ReactNode; end: ReactNode; recap: ReactNode };

function comic(load: () => Promise<Comic>, titles: [string, string, string], interaction: Interaction) {
  return chapter("cuplikan", load, [
    { title: titles[0], blocks: [{ render: strip => strip.start }] },
    { title: titles[1], blocks: [{ interaction, render: strip => strip.middle }] },
    { title: titles[2], blocks: [{ render: strip => strip.end }] },
    { title: "Rekap empat panel", blocks: [{ render: strip => strip.recap }] },
  ]);
}

export const books: Book[] = [
  {
    id: internetBook.id, title: internetBook.title, cover: new URL("../assets/library/0.avif", import.meta.url).href,
    kind: "Pengetahuan", genres: ["Teknologi"], topic: "Jaringan",
    synopsis: "Moci mengirim foto ke temannya. Apa yang terjadi sejak ia menekan tombol kirim sampai foto itu muncul di layar temannya?",
    minutes: 4, chapters: [internet],
  },
  {
    id: "bulan", title: "Mengapa Bulan Tidak Jatuh?", cover: new URL("../assets/library/1.avif", import.meta.url).href,
    kind: "Pengetahuan", genres: ["Sains"], topic: "Astronomi",
    synopsis: "Bola yang dilempar akan kembali ke tanah. Kalau Bumi juga menarik Bulan, kenapa Bulan tetap di langit?",
    minutes: 1, excerpt: true, chapters: [excerpt("Teks tersembunyi", () => import("./bulan"), async () => (await import("./MoonVideo")).MoonVideo)],
  },
  {
    id: "moci-digital", title: "Moci di Dunia Digital", cover: new URL("../assets/library/2.avif", import.meta.url).href,
    kind: "Komik", genres: ["Petualangan", "Fantasi"], topic: "Petualangan komputer",
    synopsis: "Satu ketukan kaki di papan ketik membuat Moci tersedot ke dalam laptop. Ada yang menunggunya di balik layar.",
    minutes: 1, chapters: [comic(() => import("../comic/library/moci-digital"), ["Satu ketukan", "Ekorku!", "Pintu emas"], "Panel interaktif")],
  },
  {
    id: "detektif", title: "Detektif Algoritma", cover: new URL("../assets/library/3.avif", import.meta.url).href,
    kind: "Komik", genres: ["Misteri"], topic: "Misteri logika",
    synopsis: "Biskuit hilang, tepung tumpah. Jejak kaki menuju kaleng merah, tapi tak satu pun mengarah keluar.",
    minutes: 1, chapters: [comic(() => import("../comic/library/detektif"), ["Biskuit hilang", "Jejak searah", "Ketahuan!"], "Petunjuk")],
  },
  {
    id: "tanpa-sinyal", title: "Kota Tanpa Sinyal", cover: new URL("../assets/library/4.avif", import.meta.url).href,
    kind: "Novel", genres: ["Misteri", "Fiksi ilmiah"], topic: "Misteri teknologi",
    synopsis: "Semua pemancar di kota padam pada pukul enam sore. Di atas gedung sekolah, Raka menerima satu pesan terakhir.",
    minutes: 1, excerpt: true, chapters: [excerpt("Teks tersembunyi", () => import("./tanpa-sinyal"))],
  },
  {
    id: "perpustakaan", title: "Perpustakaan Terakhir", cover: new URL("../assets/library/5.avif", import.meta.url).href,
    kind: "Novel", genres: ["Fantasi", "Misteri"], topic: "Fantasi buku",
    synopsis: "Setiap tengah malam, satu buku lenyap dari rak. Malam ini giliran buku yang menyimpan nama semua orang di kota.",
    minutes: 1, excerpt: true, chapters: [excerpt("Teks tersembunyi", () => import("./perpustakaan"))],
  },
];

export function outline(book: Book) {
  const pages = book.chapters.flatMap(chapter => chapter.pages);
  return { count: pages.length, interactions: [...new Set(pages.flatMap(page => page.interactions))] };
}
