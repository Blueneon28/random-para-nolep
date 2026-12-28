import type { Piece } from "../toys/pieces";
import { Memory } from "../toys/Machine";
import { isRef, namesIn, type Plain, result, stepAt, trace, valueOf } from "../toys/run";
import { stopped } from "./bantu";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, unlike } from "./sebab";
import { ReadTheory } from "./Teori";
import { heapQuestions } from "./teori-heap";

const VIEW = { apart: true, lost: true, bare: true };
const alike = (one: unknown, other: unknown) => JSON.stringify(one) === JSON.stringify(other);

const CARD = 'function kartuBaru() {\n  let kartu = { umur: 3 };\n  return kartu;\n}\nlet moci = kartuBaru();\nconsole.log(moci.umur);';
const CardStays = (props: SceneProps) => (
  <GuessIt {...props} id="kartu-tertinggal" title="Kartu dari dalam fungsi" file="kartu.js" code={CARD} view={VIEW} before={<Memory step={stepAt(CARD, 2)} apart bare />}
    ask="Sesudah baris 3, fungsi kartuBaru selesai. Ia dan variabel kartu dibuang dari stack. Referensinya diberikan ke moci lewat return." todo="Tebak yang terjadi di baris 6."
    guesses={[
      { text: "Layar menampilkan 3" },
      { text: "Layar menampilkan undefined", no: "Objeknya masih utuh. Di gambar ia ada di luar stack, jadi tidak ikut dibuang.", belief: ["Objek ikut dibuang waktu fungsi yang membuatnya selesai", "Yang dibuang variabelnya. Objeknya bertahan selama masih bisa dicapai"] },
      { text: "Program berhenti, kartu sudah tidak ada", no: "Nama kartu memang sudah tidak ada. Tapi baris 6 memakai moci, dan moci punya referensinya.", belief: ["Objek di dalam fungsi tidak bisa dipakai di luar", "Bisa, kalau referensinya dikembalikan"] },
    ]}
    done={<p><b>Pas.</b> Yang dibuang cuma variabel kartu. Objeknya ada di luar stack, dan sekarang moci yang menunjuk ke sana.</p>} />
);

const noAge = "raka sudah tidak menunjuk ke kartu, jadi tidak ada umur yang bisa diganti.";
const letGo: Judge = (code) => {
  const { error } = result(code), end = trace(code).steps.at(-1), held = end?.calls[0]!.holds.filter(({ value }) => isRef(value)).map(({ name }) => name) ?? [];
  return {
    goals: [["Kartu Moci tidak ditunjuk siapa pun", !error && !!end && !held.length]],
    wrong: error ? stopped(error, noAge) : held.length === 2 ? "Yang kosong umurnya. Kartunya masih ditunjuk dini dan raka." : `Kartunya masih ditunjuk ${held[0]}.`,
    ...(!error && held.length === 1 && { belief: ["Mengosongkan satu nama membuang objeknya", "Objeknya masih ada kalau nama lain menunjuk ke sana"] }),
  };
};
const LetItGo = (props: SceneProps) => (
  <OrderIt {...props} broken id="lepas-semua" title="Lepaskan kartunya" file="kartu.js" head={'let dini = { nama: "Moci", umur: 3 };\nlet raka = dini;'} pieces={["raka.umur = null;", "dini = null;", "raka = null;"]} judge={letGo} view={VIEW}
    ask="Dua nama menunjuk ke kartu Moci. Kalau sebuah nama diisi null, nama itu tidak menunjuk ke apa-apa lagi." todo="Tambahkan baris sampai kartu Moci tidak ditunjuk siapa pun, lalu jalankan."
    hints={["Hitung panah yang masih menuju ke kartu Moci.", "Ada dua nama, jadi ada dua panah yang harus dilepas."]}
    done={<p><b>Lepas.</b> Tidak ada nama yang sampai ke kartu itu lagi, jadi kartunya boleh dibuang dari memori.</p>} />
);

const HeapTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const HANDING = ["dini = null;", "console.log(raka.nama);", "let raka = dini;", 'let dini = { nama: "Moci" };'];
const handed: Judge = (code) => {
  const { error } = result(code), all = code.split("\n").length === HANDING.length;
  return {
    goals: [["Keempat baris terpakai", all], ["Layar menampilkan Moci", lastOf(code) === "Moci"]],
    wrong: error ? /of null/.test(error.real?.text ?? "") ? stopped(error, "Waktu raka mengambilnya, dini sudah kosong. Kartunya sudah tidak bisa dicapai.") : undefined : "Masih ada baris yang belum dipakai.",
  };
};
const HandItOver = (props: SceneProps) => (
  <OrderIt {...props} broken id="titip-kartu" title="Titipkan dulu" file="kartu.js" pieces={HANDING} judge={handed} view={VIEW}
    ask="Dini mau melepas kartu Moci, tapi Raka masih mau memakainya." todo="Ketuk keempat barisnya sampai layar menampilkan Moci, lalu jalankan."
    hints={["Kapan raka harus mengambil referensinya, sebelum atau sesudah dini melepas?"]}
    done={<p><b>Pas.</b> raka sudah menunjuk ke kartunya sebelum dini melepas. Baris <code>dini = null;</code> juga boleh paling akhir.</p>} />
);

const nameOf = (one: Plain) => typeof one === "object" && one !== null && !Array.isArray(one) ? one.nama : undefined;
const carried: Judge = (code) => {
  const { error } = result(code), shown = lastOf(code), moci = shown === "Moci", always = moci && alike(valueOf(code, 'kartuBaru("Oyen")'), { nama: "Oyen", skor: 0 });
  return {
    goals: [["Layar menampilkan Moci", moci], ["Kartu untuk nama lain juga benar", always]],
    wrong: error ? /properties of undefined/.test(error.real?.text ?? "") ? stopped(error, /\breturn\s+\w/.test(bare(code)) ? "Yang dikembalikan fungsinya undefined. Kembalikan kartunya." : "Fungsinya tidak mengembalikan apa-apa, jadi moci berisi undefined.") : undefined
      : moci && nameOf(valueOf(code, 'kartuBaru("Oyen")')) === "Oyen" ? "Namanya sudah benar, tapi isi kartunya berbeda dari kartu di baris 2. Kembalikan kartu itu."
      : moci ? "Benar untuk Moci saja. Kembalikan kartu yang dibuat di baris 2."
      : /return siapa/.test(code) ? "Yang keluar cuma teks namanya, dan teks tidak punya properti nama. Kembalikan kartunya."
      : /return kartu\.nama/.test(code) ? "Yang keluar cuma teks namanya. Kembalikan seluruh kartunya."
      : "moci belum menunjuk ke kartu yang dibuat di baris 2.",
    ...(moci && !always && { belief: ["Cukup menulis hasilnya di kode", "Fungsinya harus benar untuk nama lain juga"] }),
  };
};
const CarryItOut = (props: SceneProps) => (
  <WriteIt {...props} broken id="bawa-keluar" title="Bawa kartunya keluar" file="kartu.js" start={'function kartuBaru(siapa) {\n  let kartu = { nama: siapa, skor: 0 };\n\n}\nlet moci = kartuBaru("Moci");\nconsole.log(moci.nama);'} judge={carried} view={VIEW}
    ask="Fungsi kartuBaru membuat kartu, lalu selesai. Belum ada yang memegang kartunya." todo="Tulis satu baris di dalam fungsi supaya moci menunjuk ke kartu itu."
    words={["return"]} signs={[";"]}
    hints={["Apa yang harus dikembalikan fungsi supaya kartunya bisa dicapai dari luar?", "return kartu;"]}
    done={(code) => /\breturn\s*\{/.test(bare(code)) ? <p><b>Moci tampil.</b> Yang kamu kembalikan objek baru dengan isi yang sama. Dengan return kartu; kartu di baris 2 sendiri yang sampai ke moci.</p>
      : <p><b>Kartunya selamat.</b> Variabel kartu dibuang, tapi moci sudah punya referensinya.</p>} />
);

/** Names nobody would choose, for two more cards beside those of the learner. */
const AGAIN = '\nlet cobaSatu = kartuBaru("A");\nlet cobaDua = kartuBaru("B");\ncobaSatu.skor = 7;', skorOf = (one: Plain) => typeof one === "object" && one !== null && !Array.isArray(one) ? one.skor : undefined;
const cards: Judge = (code) => {
  const { error } = result(code), names = namesIn(code), all = ["kartuBaru", "dini", "raka"].every((one) => names.includes(one)), shown = shownBy(code).join(" ");
  const fresh = !error && alike(valueOf(code + AGAIN, "[cobaSatu.nama, cobaDua.nama, cobaSatu.skor, cobaDua.skor]"), ["A", "B", 7, 0]);
  const one = valueOf(code, "dini === raka") === true, raised = skorOf(valueOf(code, "dini")) === 10 && skorOf(valueOf(code, "raka")) === 0;
  const made = valueOf(code, 'kartuBaru("A")'), begins = skorOf(made), off = nameOf(made) === "A" && begins !== undefined ? unlike(["skor", begins, 0]) : undefined;
  return {
    goals: [["Selalu kartu baru", fresh], ["dini dan raka terpisah", all && !one && raised], ["Layar: 10, 0", shown === "10 0"]],
    wrong: error ? /properties of undefined/.test(error.real?.text ?? "") ? stopped(error, "Fungsinya belum mengembalikan kartunya.") : undefined
      : !all ? "Fungsinya harus bernama kartuBaru, dan kartunya disimpan di dini dan raka."
      : one && fresh ? `${skorOf(valueOf(code, "raka")) === 0 ? "" : "Skor Raka ikut naik. "}Dua nama itu menunjuk ke satu kartu.`
      : one ? "Fungsinya selalu mengembalikan kartu yang sama. Tulis { } di dalam fungsi, supaya tiap panggilan membuat kartu baru."
      : off ? `Cara membuat kartunya sudah benar, tapi ${off}`
      : shown === "10 0" && !raised ? "Layarnya benar, tapi skor di kartu Dini belum berubah."
      : !fresh && raised && shown === "10 0" ? "Kartunya harus berisi nama yang dikirim, dan skor 0."
      : "Yang harus tampil 10, lalu 0.",
    ...(one && { belief: fresh ? ["Tanda = membuat objek baru", "Tanda = menyalin referensinya, jadi dua nama menunjuk ke satu kartu"] : ["Satu fungsi selalu mengembalikan objek yang sama", "Tiap { } yang jalan membuat objek baru"] }),
  };
};
const key = (name: string): Piece => ({ label: `${name}:`, put: `${name}: ` });
const TwoCards = (props: SceneProps) => (
  <WriteIt {...props} broken id="dua-kartu" title="Dua pemain, dua kartu" file="kartu.js" start="" judge={cards} view={VIEW}
    ask="Tiap pemain butuh kartu sendiri, berisi nama dan skor. Skor awalnya 0." todo="Buat fungsi kartuBaru(nama) yang mengembalikan kartu baru. Pakai untuk membuat dini dan raka. Tambah skor Dini 10, lalu tampilkan skor Dini, baru skor Raka."
    words={["function ( )", "return", "let", "console.log( )", key("nama"), key("skor")]} signs={["=", "+", "( )", "{ }", '""', ",", ";"]}
    hints={["Fungsinya mirip dengan yang tadi: buat objek, lalu return.", 'let dini = kartuBaru("Dini"); lalu baris yang sama untuk Raka.', "Tambah skornya dengan dini.skor = dini.skor + 10;"]}
    done={(code) => (bare(code).match(/\bkartuBaru\s*\(/g)?.length ?? 0) > 1 ? <p><b>Dua kartu, satu fungsi.</b> Tiap kali kartuBaru dipanggil, ada objek baru di heap, dan masing-masing tetap ada sesudah fungsinya selesai.</p>
      : <p><b>Dua kartu yang terpisah.</b> Fungsi kartuBaru juga sudah benar, tapi belum kamu pakai. Coba juga let dini = kartuBaru("Dini");</p>} />
);

const HeapRecall = (props: SceneProps) => <Recall {...props} asked={heapQuestions} />;

export const scenes = [CardStays, LetItGo, HeapTheory, HandItOver, CarryItOut, TwoCards, HeapRecall];
export { heapCards as theory } from "./teori-heap";
