import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const LAYERS: [name: string, does: string, shared?: true][] = [
  ["Aplikasi", "Menentukan isi dan arti data yang dikirim. Contoh: HTTP dan DNS."],
  ["Transport", "Mengantarkan data ke program yang tepat dan, jika diperlukan, memastikan data diterima lengkap. Contoh: TCP."],
  ["Internet", "Mengantarkan paket dari satu jaringan ke jaringan lain sampai ke alamat tujuan. Protokolnya: IP.", true],
  ["Link", "Mengirim data ke perangkat berikutnya yang terhubung langsung. Contoh: Wi-Fi dan jaringan seluler."],
];

const HEADERS: [name: string, holds: string][] = [
  ["Potongan foto", "1.400 byte"],
  ["Keterangan TCP", "nomor urut dan nomor port, 20 byte"],
  ["Keterangan IP", "alamat asal dan tujuan, 20 byte"],
  ["Keterangan Wi-Fi", "alamat router di rumah"],
];
function Packed({ upTo, last }: { upTo: number; last?: [string, string] }) {
  let node = <></>;
  for (let i = 0; i <= upTo; i++) {
    const [name, holds] = i === upTo && last ? last : HEADERS[i]!;
    node = <div className={i ? (i === upTo ? css.new : undefined) : css.core}>{name}<small>{holds}</small>{i > 0 && node}</div>;
  }
  return <div className={css.wrap}>{node}</div>;
}

const Packing = () => <Figure number="5.2" caption="Penambahan keterangan pada satu potongan foto, mulai dari HP Moci sampai di router.">
  <Stages steps={[
    { next: "Lanjut ke lapisan transport", say: "Lapisan aplikasi menyiapkan data yang akan dikirim, yaitu potongan foto." },
    { next: "Lanjut ke lapisan internet", say: "Lapisan transport menambahkan nomor urut agar foto dapat disusun kembali." },
    { next: "Lanjut ke lapisan link", say: "Lapisan internet menambahkan alamat pengirim dan alamat tujuan." },
    { next: "Kirim ke router", say: "Lapisan link menambahkan keterangan agar data dapat dikirim ke router melalui Wi-Fi." },
    { next: "Ulangi dari awal", say: "Router mengganti keterangan Wi-Fi dengan keterangan untuk jaringan berikutnya. Potongan foto tidak diubah." },
  ]} show={(at) => <Packed upTo={Math.min(at, 3)} last={at === 4 ? ["Keterangan serat optik", "untuk perangkat ISP berikutnya"] : undefined} />} />
</Figure>;

const body: Text["body"] = {
  pindah: <>
    <p>Moci sedang mengirim video kepada Nala melalui Wi-Fi di rumah. Sebelum pengirimannya selesai, ia pergi ke luar rumah. Sinyal Wi-Fi menghilang, lalu HP-nya beralih ke data seluler. Pengiriman video berhenti sebentar, kemudian dilanjutkan.</p>
    <p>Wi-Fi dan jaringan seluler menggunakan teknologi yang berbeda. Meskipun demikian, Moci tidak perlu memasang aplikasi lain atau mengubah pengaturan aplikasinya. Hal ini dimungkinkan karena pekerjaan di internet dibagi menjadi beberapa lapisan.</p>
  </>,
  surat: <>
    <p>Pembagian kerja ini dapat dibandingkan dengan pengiriman surat. Penulis surat menulis isi dan alamat. Petugas kantor pos membaca alamat dan menentukan ke kota mana surat harus dikirim. Pengemudi membawa kumpulan surat ke kota tersebut.</p>
    <p>Setiap orang memiliki tugas yang berbeda. Penulis surat tidak perlu mengetahui kendaraan yang digunakan, dan pengemudi tidak perlu mengetahui isi surat. Jika pengiriman lewat jalan raya diganti dengan kapal, cara menulis surat dan alamat tidak berubah.</p>
    <p>Internet menggunakan prinsip yang sama. Pekerjaan untuk mengirim data dibagi menjadi beberapa <b>lapisan</b>, dan setiap lapisan memiliki tugas tertentu. Perubahan pada satu lapisan tidak mengharuskan perubahan pada semua lapisan lain.</p>
  </>,
  empat: <>
    <p>Salah satu dokumen standar internet membagi pekerjaan tersebut menjadi empat lapisan.<Citation id="layers" /> Susunannya ditampilkan di Gambar 5.1, mulai dari lapisan yang berhubungan dengan aplikasi sampai lapisan yang berhubungan dengan perangkat jaringan.</p>
    <Figure number="5.1" caption="Empat lapisan internet. Lapisan yang berwarna gelap menggunakan protokol yang sama di seluruh internet, yaitu IP.">
      <ol className={css.layers}>
        {LAYERS.map(([name, does, shared]) => <li key={name} className={shared && css.shared}><b>{name}</b><span>{does}</span></li>)}
      </ol>
    </Figure>
    <p>Keempat lapisan ini sudah digunakan dalam pengiriman foto di Bab 1. Permintaan foto dengan <Lookup word="HTTP" /> termasuk lapisan aplikasi. Penyusunan paket berdasarkan nomor urut dilakukan oleh lapisan transport. Penentuan tujuan berdasarkan alamat IP dilakukan oleh lapisan internet. Pengiriman data dari HP ke router melalui Wi-Fi dilakukan oleh lapisan link.</p>
  </>,
  bungkus: <>
    <p>Saat data dikirim, setiap lapisan menambahkan keterangan yang dibutuhkan untuk tugasnya. Data dan keterangan dari satu lapisan kemudian diteruskan ke lapisan di bawahnya. Proses ini disebut enkapsulasi. Gambar 5.2 menunjukkan urutannya.</p>
    <Packing />
    <p>Setiap keterangan menambah ukuran paket. Keterangan TCP berukuran paling sedikit 20 byte,<Citation id="tcpHead" /> dan keterangan IPv4 juga paling sedikit 20 byte.<Citation id="ipHead" /> Karena itu, dari batas 1.500 byte per paket pada contoh di Bab 1, hanya 1.400 byte yang dihitung sebagai data foto.</p>
    <p>Di sisi penerima, prosesnya berlangsung dengan urutan terbalik. Setiap lapisan membaca dan melepas keterangan yang sesuai dengan tugasnya, sampai yang tersisa hanya potongan foto.</p>
  </>,
  router: <>
    <p>Seperti terlihat pada langkah terakhir di Gambar 5.2, <Lookup word="router" /> tidak memproses semua lapisan. Router melepas keterangan dari lapisan link, membaca alamat IP, lalu menambahkan keterangan baru yang sesuai dengan jaringan berikutnya. Proses ini berulang di setiap router yang dilewati, sedangkan alamat IP tujuannya tetap sama.</p>
    <p>Lapisan internet tidak menjamin bahwa semua paket akan sampai. Paket dapat hilang, diterima lebih dari satu kali, atau tiba dengan urutan yang berbeda.<Citation id="careless" /> Jika data harus lengkap, pemeriksaan dan pengiriman ulang dilakukan oleh lapisan transport di perangkat pengirim dan penerima.</p>
  </>,
  tukar: <>
    <p>Pembagian lapisan menjelaskan mengapa aplikasi Moci tetap berfungsi saat jaringannya berganti. Wi-Fi dan jaringan seluler berada di lapisan link. Ketika lapisan itu berganti, aplikasi tetap mengirim data dengan cara yang sama melalui lapisan di atasnya.</p>
    <p>Meskipun aplikasinya tidak perlu diganti, pengiriman sempat berhenti karena HP Moci mendapat alamat IP baru di jaringan seluler. Sambungan TCP dikenali berdasarkan alamat kedua perangkat.<Citation id="sockets" /> Ketika salah satu alamat berubah, sambungan lama tidak dapat digunakan lagi. Aplikasi kemudian membuat sambungan baru dan melanjutkan pengiriman.</p>
    <p>Protokol yang lebih baru, QUIC, dirancang agar sambungan dapat tetap digunakan meskipun alamat IP perangkat berubah.<Citation id="migrate" /> Protokol ini dibahas di Bab 30.</p>
  </>,
  pinggang: <>
    <p>Lapisan aplikasi memiliki banyak protokol karena setiap jenis layanan memiliki kebutuhan yang berbeda. Lapisan link juga memiliki banyak teknologi, seperti Wi-Fi, serat optik, satelit, dan jaringan seluler. Di antara keduanya, semua data dikirim menggunakan satu protokol yang sama, yaitu IP.<Citation id="one" /></p>
    <p>Penggunaan satu protokol bersama membuat internet mudah dikembangkan. Pembuat aplikasi tidak perlu menyesuaikan aplikasinya untuk setiap jenis jaringan. Sebaliknya, teknologi jaringan yang baru cukup dibuat agar dapat membawa paket IP. Setelah itu, aplikasi yang sudah ada dapat langsung menggunakannya.</p>
    <p>Inilah sebabnya email dan web yang dulu digunakan melalui kabel telepon sekarang dapat digunakan melalui serat optik, Wi-Fi, atau satelit.</p>
  </>,
  tujuh: <>
    <p>Dalam pelajaran jaringan komputer, kamu mungkin menemukan pembagian yang terdiri dari tujuh lapisan. Pembagian itu disebut model OSI.<Citation id="seven" /> Model OSI membagi pekerjaan jaringan dengan lebih rinci. Sebagai contoh, dua lapisan teratas pada model OSI digabung menjadi lapisan aplikasi dalam pembagian empat lapisan.</p>
    <p>Kedua model tersebut menjelaskan pekerjaan yang sama dengan tingkat kerincian yang berbeda. Buku ini menggunakan empat lapisan. Namun, istilah dari model OSI masih sering digunakan. Misalnya, “lapisan 3” pada model OSI merujuk pada lapisan tempat IP bekerja.</p>
  </>,
  kira: <>
    <Myth thought="Setiap lapisan adalah perangkat yang terpisah.">Lapisan adalah pembagian tugas, bukan pembagian perangkat. Satu HP menjalankan tugas dari keempat lapisan.</Myth>
    <Myth thought="TCP/IP adalah satu protokol.">TCP dan IP adalah dua protokol yang berbeda. IP mengantarkan paket ke alamat tujuan, sedangkan TCP memastikan data diterima lengkap dan berurutan.</Myth>
  </>,
  coba: <>
    <p>Informasi dari dua lapisan dapat dilihat di pengaturan Wi-Fi pada HP.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu buka pengaturan Wi-Fi.</li>
      <li>Pilih nama jaringan yang sedang digunakan untuk melihat keterangannya.</li>
      <li>Cari informasi tentang kekuatan sinyal dan alamat IP.</li>
    </ol>
    <Reveal ask="Kekuatan sinyal dan alamat IP masing-masing berkaitan dengan lapisan apa?">Kekuatan sinyal berkaitan dengan lapisan link, sedangkan alamat IP berkaitan dengan lapisan internet. Karena keduanya berbeda, HP dapat menampilkan sinyal Wi-Fi yang kuat tetapi tetap tidak dapat membuka situs jika belum mendapat alamat IP.</Reveal>
  </>,
  cek: <>
    <Question ask="Raka mengganti kabel jaringan di rumahnya dengan jenis baru yang dapat membawa paket IP. Apakah ia perlu mengganti browser?" options={[
      { say: "Tidak perlu", right: true, why: "Kabel berada di lapisan link, sedangkan browser berada di lapisan aplikasi. Selama paket IP dapat dikirim, browser tidak perlu diganti." },
      { say: "Perlu, agar sesuai dengan kabelnya", why: "Perhatikan Gambar 5.1. Kabel dan browser berada di lapisan yang berbeda." },
    ]} />
    <Question ask="Sebuah paket foto tiba di router ISP. Keterangan apa yang dibaca router untuk menentukan tujuan berikutnya?" options={[
      { say: "Isi foto", why: "Router tidak membutuhkan isi foto untuk meneruskan paket." },
      { say: "Alamat IP tujuan", right: true, why: "Router menggunakan alamat IP tujuan untuk menentukan ke mana paket harus diteruskan." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Pekerjaan di internet dibagi menjadi empat lapisan: aplikasi, transport, internet, dan link.</li>
      <li>Setiap lapisan menambahkan keterangan yang dibutuhkan untuk tugasnya. Proses ini disebut enkapsulasi.</li>
      <li>Router membaca alamat IP dan mengganti keterangan pada lapisan link.</li>
      <li>Teknologi di satu lapisan dapat diganti tanpa mengubah semua lapisan lain.</li>
      <li>IP digunakan bersama oleh berbagai aplikasi dan berbagai jenis jaringan.</li>
    </ul>
    <p>Bagian pertama buku ini sudah menjelaskan gambaran umum internet. Bagian berikutnya membahas cara foto, suara, dan video diubah menjadi data, serta cara data itu dikirim melalui kabel dan gelombang radio.</p>
  </>,
  sumber: <>
    <p>Pengiriman surat hanya perumpamaan. Ukuran keterangan pada Gambar 5.2 adalah ukuran terkecil, dan keterangan untuk enkripsi tidak ditampilkan.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["layers", "tcpHead", "ipHead", "careless", "sockets", "migrate", "one", "seven"] };
