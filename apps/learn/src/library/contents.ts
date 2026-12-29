import type { ReactNode } from "react";
import type { Source } from "./sources";

export type Section = { id: string; title: string };
/** What a chapter brings when it is opened. `body` has one entry for each of its sections, under the same id. */
export type Text = { opener?: ReactNode; body: Record<string, ReactNode>; sources: Source[] };
export type Chapter = { id: string; name: string; number: number; part: number; asks?: string; minutes?: number; sections: Section[]; load?: () => Promise<Text> };
export type Written = Chapter & Required<Pick<Chapter, "load" | "minutes" | "asks">>;
export type Part = { name: string; number: number; chapters: Chapter[] };

export const internet = { id: "internet", title: "Bagaimana Internet Bekerja?" };

const outline: [part: string, chapters: [id: string, name: string][]][] = [
  ["Mengenal internet", [["satu-ketukan", "Perjalanan sebuah foto"], ["apa-itu-internet", "Apa itu internet"], ["sejarah", "Sejarah internet"], ["indonesia", "Internet di Indonesia"], ["lapisan", "Lapisan-lapisan internet"]]],
  ["Dari data menjadi sinyal", [["bit-byte", "Bit dan byte"], ["jadi-angka", "Foto, suara, dan video digital"], ["kompresi", "Kompresi"], ["kabel", "Kabel tembaga dan serat optik"], ["radio", "Gelombang radio"]]],
  ["Jaringan di sekitar kita", [["wifi", "Wi-Fi"], ["switch", "Switch dan MAC address"], ["router-modem", "Router dan modem rumah"], ["seluler", "Jaringan seluler 4G dan 5G"], ["isp", "ISP"]]],
  ["Alamat dan nama", [["ipv4", "IPv4"], ["ipv6", "IPv6"], ["dhcp", "DHCP"], ["nat", "NAT"], ["dns", "DNS"], ["domain", "Domain dan pemiliknya"]]],
  ["Perjalanan data", [["paket", "Paket"], ["routing", "Routing"], ["bgp", "BGP"], ["internet-exchange", "Internet exchange"], ["kabel-laut", "Kabel laut"], ["satelit", "Satelit"]]],
  ["Pengiriman data", [["port", "Port"], ["tcp", "TCP"], ["udp-quic", "UDP dan QUIC"], ["kecepatan", "Bandwidth, latensi, dan jitter"], ["kemacetan", "Kemacetan jaringan"]]],
  ["Keamanan dan privasi", [["enkripsi", "Enkripsi"], ["https", "HTTPS dan sertifikat"], ["vpn", "VPN"], ["serangan", "Penipuan dan serangan siber"], ["jejak", "Cookie dan jejak digital"]]],
  ["Server dan layanan", [["data-center", "Server dan data center"], ["http", "HTTP"], ["browser", "Cara browser menampilkan halaman"], ["cdn", "Cache dan CDN"], ["cloud", "Cloud"], ["pesan", "Email, chat, dan notifikasi"], ["streaming", "Streaming dan game online"]]],
  ["Internet sehari-hari", [["rusak", "Mencari penyebab gangguan"], ["padam", "Gangguan internet skala besar"], ["pengurus", "Siapa yang mengelola internet"], ["setengah-detik", "Rangkuman seluruh perjalanan"]]],
];

/** Chapters that can be read. The rest say "Segera hadir". Section ids are kept in bookmarks and links, so they stay as they are. */
const written: Record<string, Omit<Written, "id" | "name" | "number" | "part">> = {
  "satu-ketukan": {
    asks: "Foto Moci sudah terkirim, padahal HP Nala sedang mati. Di mana foto itu berada?",
    minutes: 11,
    load: () => import("./internet/satu-ketukan").then((it) => it.text),
    sections: [
      { id: "foto", title: "Foto bulan untuk Nala" },
      { id: "titip", title: "Foto disimpan di server" },
      { id: "peta", title: "Jalur yang dilewati foto" },
      { id: "alamat", title: "Mencari alamat server" },
      { id: "paket", title: "Foto dibagi menjadi paket" },
      { id: "jalan", title: "Cara paket sampai ke tujuan" },
      { id: "kunci", title: "Menjaga kerahasiaan foto" },
      { id: "minta", title: "Nala mengambil fotonya" },
      { id: "waktu", title: "Berapa lama pengirimannya" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "apa-itu-internet": {
    asks: "Jika semua situs web di dunia ditutup, apakah internet ikut hilang?",
    minutes: 5,
    load: () => import("./internet/apa-itu-internet").then((it) => it.text),
    sections: [
      { id: "kotak", title: "Di mana letak internet?" },
      { id: "bangun", title: "Dari jaringan menjadi internet" },
      { id: "aturan", title: "Protokol, aturan bersama" },
      { id: "ujung", title: "Tugas jaringan dan tugas perangkat" },
      { id: "web", title: "Perbedaan internet dan web" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "sejarah": {
    asks: "Bagaimana jaringan yang awalnya hanya berisi empat komputer menjadi internet yang kita pakai sekarang?",
    minutes: 4,
    load: () => import("./internet/sejarah").then((it) => it.text),
    sections: [
      { id: "lo", title: "Pesan pertama di ARPANET" },
      { id: "kenapa", title: "Alasan ARPANET dibuat" },
      { id: "potong", title: "Munculnya gagasan paket" },
      { id: "satu", title: "TCP/IP menyatukan banyak jaringan" },
      { id: "tumbuh", title: "Internet bertambah besar" },
      { id: "miliar", title: "Internet sekarang" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "indonesia": {
    asks: "Indonesia terdiri dari belasan ribu pulau. Bagaimana semuanya dihubungkan ke internet?",
    minutes: 5,
    load: () => import("./internet/indonesia").then((it) => it.text),
    sections: [
      { id: "pulau", title: "Tantangan negara kepulauan" },
      { id: "langit", title: "Satelit Palapa" },
      { id: "kampus", title: "Internet di kampus" },
      { id: "kapan", title: "Mengapa tahunnya berbeda-beda" },
      { id: "warnet", title: "ISP, modem, dan warnet" },
      { id: "laut", title: "Palapa Ring" },
      { id: "sekarang", title: "Yang belum terhubung" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "lapisan": {
    asks: "Mengapa aplikasi yang sama tetap berfungsi saat HP berpindah dari Wi-Fi ke data seluler?",
    minutes: 6,
    load: () => import("./internet/lapisan").then((it) => it.text),
    sections: [
      { id: "pindah", title: "Berpindah jaringan saat mengirim" },
      { id: "surat", title: "Perumpamaan kantor pos" },
      { id: "empat", title: "Empat lapisan internet" },
      { id: "bungkus", title: "Cara lapisan bekerja sama" },
      { id: "router", title: "Lapisan yang dibaca router" },
      { id: "tukar", title: "Mengganti satu lapisan" },
      { id: "pinggang", title: "Peran IP sebagai penghubung" },
      { id: "tujuh", title: "Model tujuh lapisan OSI" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "bit-byte": {
    asks: "Bagaimana komputer menyimpan tulisan hanya dengan angka 0 dan 1?",
    minutes: 4,
    load: () => import("./internet/bit-byte").then((it) => it.text),
    sections: [
      { id: "bit", title: "Bit" },
      { id: "pola", title: "Byte dan nilainya" },
      { id: "huruf", title: "Menyimpan huruf" },
      { id: "satuan", title: "Satuan ukuran data" },
      { id: "kecepatan", title: "Membedakan bit dan byte" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "jadi-angka": {
    asks: "Bagaimana gambar dan suara diubah menjadi angka?",
    minutes: 4,
    load: () => import("./internet/jadi-angka").then((it) => it.text),
    sections: [
      { id: "piksel", title: "Piksel" },
      { id: "warna", title: "Menyimpan warna" },
      { id: "suara", title: "Menyimpan suara" },
      { id: "video", title: "Menyimpan video" },
      { id: "batas", title: "Batas ketelitian data digital" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "kompresi": {
    asks: "Mengapa foto yang seharusnya berukuran 36 MB dapat menjadi hanya 3 MB?",
    minutes: 4,
    load: () => import("./internet/kompresi").then((it) => it.text),
    sections: [
      { id: "perlu", title: "Mengapa data perlu dikompresi" },
      { id: "ulang", title: "Memanfaatkan data yang berulang" },
      { id: "utuh", title: "Kompresi tanpa kehilangan data" },
      { id: "hilang", title: "Kompresi dengan menghilangkan sebagian data" },
      { id: "video", title: "Kompresi video" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "kabel": {
    asks: "Apa yang bergerak di dalam kabel ketika data dikirim?",
    minutes: 4,
    load: () => import("./internet/kabel").then((it) => it.text),
    sections: [
      { id: "sinyal", title: "Mengubah bit menjadi sinyal" },
      { id: "tembaga", title: "Kabel tembaga" },
      { id: "serat", title: "Kabel serat optik" },
      { id: "jauh", title: "Mengirim data sampai ribuan kilometer" },
      { id: "rumah", title: "Kabel di rumah" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
  "radio": {
    asks: "Bagaimana HP mengirim data tanpa kabel?",
    minutes: 4,
    load: () => import("./internet/radio").then((it) => it.text),
    sections: [
      { id: "gelombang", title: "Gelombang radio" },
      { id: "frekuensi", title: "Frekuensi dan panjang gelombang" },
      { id: "bit", title: "Membawa bit dengan gelombang" },
      { id: "jarak", title: "Pengaruh jarak dan penghalang" },
      { id: "bersama", title: "Berbagi frekuensi" },
      { id: "kira", title: "Kesalahpahaman yang umum" },
      { id: "coba", title: "Percobaan" },
      { id: "cek", title: "Latihan" },
      { id: "ringkas", title: "Ringkasan" },
      { id: "sumber", title: "Sumber" },
    ],
  },
};

let number = 0;
export const parts: Part[] = outline.map(([name, chapters], at) => ({
  name, number: at + 1,
  chapters: chapters.map(([id, title]) => ({ id, name: title, number: ++number, part: at + 1, sections: [], ...written[id] })),
}));
export const chapters = parts.flatMap((part) => part.chapters);
export const isWritten = (chapter: Chapter | undefined): chapter is Written => !!chapter?.load;
export const ready = chapters.filter(isWritten);
