import { useState } from "react";
import { Lookup } from "../../Lookup";
import { to } from "../../lib/route";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { usePlayback } from "../playback";
import { Changing, Figure, Myth, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const move = (path: HTMLDivElement, progress: number) => path.style.setProperty("--travel", `${progress * 100}%`);

const SAYS = ["Foto hanya ada di HP Moci.", "Server sudah menyimpan foto. HP Nala masih mati.", "Foto sekarang ada di HP Moci, di server, dan di HP Nala.", "Foto sedang dikirim ke server. HP Nala masih mati.", "HP Nala sudah menyala dan sedang mengambil foto dari server."];
function Delivery() {
  const [leg, setLeg] = useState(0);
  const { ref, phase, play, pause, reset } = usePlayback(2100, move);
  const arrived = phase === "done" ? leg : Math.max(0, leg - 1), moving = phase === "playing" || phase === "paused";
  function advance() {
    if (leg === 2) { setLeg(0); reset(); }
    else { setLeg(leg + 1); play(); }
  }
  return <Figure number="1.1" caption="Pengiriman foto terjadi dalam dua tahap. Tekan tombol untuk menjalankan tiap tahap.">
    <div className={css.path} ref={ref} data-leg={leg}>
      <span><i className={css.phone} data-full="true" />Moci</span>
      <span><i className={css.server} data-full={arrived >= 1} />Server</span>
      <span><i className={css.phone} data-full={arrived === 2} data-off={leg < 2} />Nala</span>
      {moving && <i className={css.travel} aria-hidden="true" />}
    </div>
    <Changing all={SAYS.map((say) => <p>{say}</p>)} now={<p>{moving
      ? leg === 1 ? SAYS[3] : SAYS[4]
      : SAYS[arrived]}</p>} />
    <button type="button" onClick={moving ? phase === "playing" ? pause : play : advance}>
      {moving ? phase === "playing" ? "Jeda" : "Lanjutkan" : ["Kirim foto", "Nyalakan HP Nala", "Ulangi"][leg]}
    </button>
  </Figure>;
}

const LOAD = 1400, SIZES = [["Foto kecil", "500 KB", 500_000], ["Foto Moci", "3 MB", 3_000_000], ["Foto besar", "12 MB", 12_000_000]] as const;
const id = (number: number) => number.toLocaleString("id-ID");
function Pieces() {
  const [at, pick] = useState(1), [, , bytes] = SIZES[at]!, count = Math.ceil(bytes / LOAD);
  return <Figure number="1.3" caption="Jumlah paket untuk tiga ukuran foto, jika setiap paket memuat 1.400 byte. Satu kotak mewakili 100 paket.">
    <div className={css.sizes} role="group" aria-label="Ukuran foto">
      {SIZES.map(([name, size], i) => <button type="button" key={size} aria-pressed={at === i} onClick={() => pick(i)}>{name}<br />{size}</button>)}
    </div>
    <div className={css.pieces} aria-hidden="true">{Array.from({ length: Math.ceil(count / 100) }, (_, i) => <i key={i} />)}</div>
    <p className={css.state} aria-live="polite">{id(bytes)} ÷ {id(LOAD)} = <b>{id(count)} paket</b></p>
  </Figure>;
}

const STOPS: [name: string, does: string, chapters: string][] = [
  ["HP Moci", "Mengubah foto menjadi data, lalu membaginya menjadi paket.", "Bab 6 sampai 8"],
  ["Router di rumah Moci", "Menerima data lewat Wi-Fi dan meneruskannya ke luar rumah.", "Bab 11 sampai 13"],
  ["ISP", "Perusahaan yang menghubungkan rumah Moci ke jaringan lain.", "Bab 15"],
  ["Server di Jakarta", "Menyimpan foto sampai diminta oleh penerimanya.", "Bab 38"],
  ["Kabel laut", "Membawa data ke Sulawesi dalam bentuk cahaya.", "Bab 9 dan 26"],
  ["Menara seluler dan HP Nala", "Menara mengirim data lewat gelombang radio, lalu HP menampilkan fotonya.", "Bab 10 dan 14"],
];

const body: Text["body"] = {
  foto: <>
    <p>Pukul sembilan malam, Moci memotret bulan dari jendela kamarnya di Jakarta. Sahabatnya, Nala, tinggal di Makassar dan tidak bisa melihat bulan karena langit di sana mendung. Moci membuka aplikasi pesan, memilih foto tadi, lalu menekan tombol <b>Kirim</b>.</p>
    <p>Jarak Jakarta ke Makassar sekitar 1.400 kilometer dan dipisahkan oleh Laut Jawa. Jika foto itu dicetak dan dikirim lewat pos, Nala baru menerimanya beberapa hari kemudian. Lewat HP, tanda bahwa foto sudah terkirim muncul hanya dalam beberapa detik.</p>
    <p>Namun, malam itu HP Nala mati karena baterainya habis. Artinya, foto itu sudah terkirim tetapi belum diterima oleh Nala. Lalu, di mana foto itu berada?</p>
    <p>Bab ini menjelaskan perjalanan foto itu secara garis besar, dari HP Moci sampai ke HP Nala. Beberapa istilah hanya diperkenalkan secara singkat, karena setiap bagian akan dibahas lebih dalam di bab-bab berikutnya.</p>
  </>,
  titip: <>
    <p>Cara kerja aplikasi pesan mirip dengan tempat penitipan barang di stasiun. Kamu bisa menitipkan tas pada pagi hari, lalu temanmu mengambilnya pada sore hari. Kalian tidak perlu datang pada waktu yang sama karena ada petugas yang menyimpan tas itu.</p>
    <p>Saat Moci menekan Kirim, fotonya tidak langsung menuju HP Nala. Foto itu dikirim ke komputer lain yang selalu menyala. Di komputer itu ada program yang bertugas menerima foto, menyimpannya, dan memberikannya kepada penerima yang memintanya. Program seperti ini disebut <Lookup word="server" after="." /> Dalam percakapan sehari-hari, komputer yang menjalankannya juga sering disebut server.</p>
    <p>Aplikasi di HP Moci dan HP Nala disebut <Lookup word="klien" after="," /> yaitu program yang meminta layanan kepada server. Komunikasi selalu dimulai oleh klien, kemudian server memberikan tanggapan.<Citation id="roles" /></p>
    <Delivery />
    <p>Dengan demikian, pertanyaan di awal bab sudah terjawab: foto Moci tersimpan di server. Pengirimannya terjadi dalam dua tahap, yaitu dari HP Moci ke server, lalu dari server ke HP Nala. Jarak waktu antara kedua tahap itu bisa kurang dari satu detik, tetapi bisa juga berjam-jam jika HP penerima sedang mati.</p>
    <p>Lama penyimpanan foto di server berbeda-beda untuk setiap layanan. Ada layanan yang menghapus foto setelah diterima, dan ada yang tetap menyimpannya agar bisa dibuka dari perangkat lain.</p>
  </>,
  peta: <>
    <p>Gambar 1.1 menampilkan pengiriman foto secara sederhana. Pada kenyataannya, foto itu melewati banyak perangkat sebelum sampai ke tujuan. Gambar 1.2 menunjukkan enam tempat utama yang dilewatinya, mulai dari HP Moci sampai HP Nala.</p>
    <Figure number="1.2" caption="Enam tempat utama yang dilewati foto. Dalam contoh ini, server berada di Jakarta.">
      <ol className={css.route}>
        {STOPS.map(([name, does, where]) => <li key={name}><b>{name}</b><span>{does}</span><small>{where}</small></li>)}
      </ol>
    </Figure>
    <p>Perangkat-perangkat itu berada di jaringan yang berbeda dan dimiliki oleh pihak yang berbeda. Rumah Moci memiliki jaringan sendiri. <Lookup word="ISP" /> mengelola jaringan yang jauh lebih besar. Tempat server berada dan perusahaan seluler yang dipakai Nala juga memiliki jaringan masing-masing.</p>
    <p>Semua jaringan tersebut saling terhubung. Gabungan dari jaringan-jaringan yang saling terhubung inilah yang disebut internet.<Citation id="networks" /> Karena terdiri dari banyak jaringan, internet tidak memiliki satu pusat dan tidak dimiliki oleh satu perusahaan.</p>
    <p>Data yang dikirim ke pulau atau negara lain umumnya melewati kabel yang dipasang di dasar laut. Menurut ITU, badan PBB untuk urusan telekomunikasi, kabel laut membawa sekitar 99% lalu lintas internet dunia.<Citation id="cables" /></p>
  </>,
  alamat: <>
    <p>Sebelum mengirim foto, HP Moci harus mengetahui alamat server. Aplikasi hanya menyimpan nama server, misalnya <i>foto.contoh</i>. Nama seperti ini mudah diingat manusia, tetapi pengiriman data di jaringan menggunakan alamat berupa angka, misalnya 203.0.113.25. Alamat ini disebut alamat <Lookup word="IP" after="." /></p>
    <p>Untuk menemukan alamat IP dari sebuah nama, HP menggunakan layanan bernama <Lookup word="DNS" after="." /> Fungsinya mirip dengan daftar kontak di HP: kamu memilih nama seseorang, lalu HP menggunakan nomor teleponnya. HP Moci mengirimkan nama <i>foto.contoh</i> kepada DNS, kemudian DNS memberikan alamat IP-nya.<Citation id="names" /></p>
    <p>Data DNS tidak disimpan di satu komputer, tetapi tersebar di banyak tempat di seluruh dunia. Jawaban yang sudah diperoleh juga disimpan sementara di dekat pengguna, sehingga pencarian yang sama tidak perlu diulang setiap saat.<Citation id="remembered" /></p>
  </>,
  paket: <>
    <p>Setelah alamat server diketahui, foto bisa dikirim. Ukuran foto Moci adalah 3 MB, atau sekitar tiga juta byte. Byte adalah satuan untuk mengukur banyaknya data, dan akan dibahas di Bab 6.</p>
    <p>Data sebesar itu tidak dikirim sekaligus karena jalur internet digunakan bersama oleh banyak orang. Jika satu foto menggunakan jalur sampai seluruhnya selesai terkirim, pengguna lain harus menunggu. Selain itu, jika ada bagian yang rusak di tengah pengiriman, seluruh foto harus dikirim dari awal.</p>
    <p>Karena itu, foto dibagi menjadi potongan-potongan kecil.<Citation id="segments" /> Setiap potongan dilengkapi dengan keterangan berupa alamat pengirim, alamat tujuan,<Citation id="address" /> dan nomor urut. Satu potongan data beserta keterangannya disebut <Lookup word="paket" after="." /></p>
    <p>Pada jaringan kabel yang umum digunakan, ukuran satu paket paling besar adalah 1.500 byte.<Citation id="frame" /> Sebagian ruangnya dipakai untuk keterangan tadi. Dalam contoh ini, kita anggap setiap paket memuat 1.400 byte data foto. Jumlah paket yang dibutuhkan dapat dilihat di Gambar 1.3.</p>
    <Pieces />
    <p>Berdasarkan perhitungan itu, foto Moci dikirim dalam 2.143 paket. Sebagai perbandingan, 1.400 byte dapat memuat sekitar 1.400 huruf, atau kira-kira satu halaman buku berukuran kecil.</p>
  </>,
  jalan: <>
    <p>Paket pertama-tama diterima oleh <Lookup word="router" /> di rumah Moci. Router adalah perangkat yang meneruskan paket dari satu jaringan ke jaringan lain.<Citation id="packets" /> Di rumah, router biasanya menjadi satu dengan perangkat Wi-Fi.</p>
    <p>Router tidak menentukan seluruh jalur dari awal sampai akhir. Router hanya membaca alamat tujuan pada paket, lalu menentukan ke router mana paket itu harus diteruskan.<Citation id="hop" /> Router berikutnya melakukan hal yang sama, sampai paket tiba di tujuan. Cara ini mirip dengan bertanya arah di setiap persimpangan: setiap orang hanya menunjukkan jalan ke persimpangan berikutnya.</p>
    <p>Setiap paket dikirim secara terpisah dari paket lainnya.<Citation id="alone" /> Akibatnya, dua paket dari foto yang sama bisa melewati jalur yang berbeda dan tiba dengan urutan yang berbeda. Ada pula paket yang hilang di perjalanan, misalnya ketika sebuah router menerima terlalu banyak data dan harus membuang sebagian paket.</p>
    <p>Agar foto tetap utuh, pengiriman paket diatur oleh TCP. TCP menggunakan nomor urut untuk menyusun kembali paket-paket yang diterima. Jika ada nomor yang belum diterima, paket tersebut dikirim ulang.<Citation id="segments" /> Dengan cara ini, hanya paket yang hilang yang perlu dikirim lagi, bukan seluruh foto.</p>
  </>,
  kunci: <>
    <p>Paket yang dikirim Moci melewati perangkat milik banyak pihak. Karena itu, isi foto perlu dilindungi agar tidak dapat dibaca oleh pihak lain selama perjalanan.</p>
    <p>Sebelum foto dikirim, aplikasi Moci dan server menyepakati kunci rahasia. Kunci ini digunakan untuk mengacak isi paket sehingga hanya aplikasi dan server yang dapat membacanya.<Citation id="tls" /> Proses mengacak data dengan kunci disebut enkripsi. Pada situs web, perlindungan ini digunakan oleh <Lookup word="HTTPS" after="." /></p>
    <p>Enkripsi tidak menyembunyikan semua informasi. Alamat tujuan tetap harus terbaca agar router dapat meneruskan paket, dan jumlah data yang dikirim masih dapat diperkirakan. Yang dilindungi adalah isi fotonya.</p>
    <p>Dalam contoh ini, enkripsi hanya melindungi data antara HP Moci dan server. Pengelola server masih mungkin membuka foto tersebut. Beberapa aplikasi pesan memberikan perlindungan tambahan yang disebut enkripsi ujung ke ujung. Dengan cara itu, foto hanya dapat dibuka di HP pengirim dan penerima. Enkripsi dibahas lebih lanjut di Bab 33 dan 43.</p>
  </>,
  minta: <>
    <p>Keesokan paginya, Nala mengisi baterai dan menyalakan HP-nya. Aplikasi pesan di HP Nala menghubungi server untuk memeriksa apakah ada kiriman baru. Server menjawab bahwa ada satu foto dari Moci dan memberikan alamat untuk mengambilnya.</p>
    <p>Aplikasi Nala kemudian mengirim permintaan untuk mengambil foto itu. Pesan permintaan ini disebut <Lookup word="request" after="," /> sedangkan jawaban dari server disebut <Lookup word="response" after="." /> Aturan penulisan kedua pesan itu bernama <Lookup word="HTTP" after="." /> Untuk mengambil data, request menggunakan perintah <Lookup word="GET" after="." /><Citation id="get" /></p>
    <p>Server memeriksa terlebih dahulu apakah pengirim request berhak menerima foto itu. Setelah itu, server mengirim response yang diawali dengan kode tiga angka. Arti beberapa kode dijelaskan di Gambar 1.4.</p>
    <Figure number="1.4" caption="Tiga contoh kode response yang dapat diterima aplikasi Nala.">
      <dl className={css.codes}>
        <div><dt>200</dt><dd>Permintaan berhasil dan foto dikirimkan.<Citation id="ok" /></dd></div>
        <div><dt>403</dt><dd>Permintaan ditolak, misalnya karena yang meminta bukan penerima foto.<Citation id="denied" /></dd></div>
        <div><dt>404</dt><dd>Foto tidak ditemukan, misalnya karena sudah dihapus.<Citation id="missing" /></dd></div>
      </dl>
    </Figure>
    <p>Karena Nala adalah penerimanya, server mengirim kode 200 beserta fotonya. Foto itu kembali dibagi menjadi paket, dikirim melalui kabel laut ke Sulawesi, lalu dipancarkan oleh menara seluler ke HP Nala. HP Nala menyusun kembali paket-paket itu, membuka enkripsinya, dan menampilkan fotonya di layar.</p>
    <p>Nala membalas, “Terima kasih! Di sini mendung, jadi aku tidak bisa melihat bulan.” Pesan balasan ini dikirim dengan cara yang sama, tetapi arahnya dari HP Nala ke server, lalu ke HP Moci.</p>
  </>,
  waktu: <>
    <p>Di dalam kabel serat optik, data dibawa oleh cahaya dengan kecepatan sekitar 200.000 kilometer per detik.<Citation id="fibre" /> Untuk menempuh 1.400 kilometer, waktu yang dibutuhkan adalah 1.400 ÷ 200.000 = 0,007 detik, atau 7 milidetik. Jalur kabel yang sebenarnya lebih panjang karena tidak lurus, tetapi waktunya tetap sangat singkat.</p>
    <p>Sebagian besar waktu justru digunakan untuk mengirim seluruh data foto dari HP. Satu byte terdiri dari delapan <Lookup word="bit" after="," /> sehingga tiga juta byte sama dengan 24 juta bit. Jika sambungan internet Moci dapat mengirim 10 juta bit per detik, seluruh foto selesai dikirim dalam 2,4 detik. Perbandingan keduanya ditampilkan di Gambar 1.5.</p>
    <Figure number="1.5" caption="Perbandingan waktu tempuh cahaya dan waktu untuk mengirim seluruh data foto. Panjang batang sesuai dengan perbandingan sebenarnya.">
      <dl className={css.bars}>
        <div><dt>Cahaya menempuh 1.400 km</dt><dd style={{ "--part": 7 / 2400 } as React.CSSProperties}>7 milidetik</dd></div>
        <div><dt>Mengirim 24 juta bit</dt><dd style={{ "--part": 1 } as React.CSSProperties}>2.400 milidetik</dd></div>
      </dl>
    </Figure>
    <p>Dari contoh ini, pengiriman foto yang lama lebih sering disebabkan oleh kecilnya kapasitas sambungan daripada jauhnya jarak. Waktu yang dibutuhkan data untuk sampai ke tujuan disebut latensi, sedangkan banyaknya data yang dapat dikirim setiap detik disebut <Lookup word="bandwidth" after="." /> Kedua istilah ini dibahas di Bab 31.</p>
  </>,
  kira: <>
    <Myth thought="Wi-Fi sama dengan internet.">Wi-Fi hanya menghubungkan HP dengan router. Jika sambungan dari router ke ISP terputus, sinyal Wi-Fi tetap terlihat penuh, tetapi internet tidak dapat digunakan.</Myth>
    <Myth thought="Foto dikirim langsung ke HP penerima.">Pada aplikasi dalam contoh ini, foto disimpan dulu di server. Karena itu, foto dapat terkirim meskipun HP penerima sedang mati.</Myth>
    <Myth thought="Sebagian besar data internet dikirim lewat satelit.">Hampir semua data antarnegara dikirim lewat kabel laut. Satelit terutama digunakan di daerah yang sulit dijangkau kabel.</Myth>
    <Myth thought="Foto yang dihapus dari HP akan hilang dari semua tempat.">Mengirim foto berarti membuat salinannya. Menghapus foto dari HP tidak otomatis menghapus salinan di server atau di HP penerima, kecuali aplikasi menyediakan fitur tersebut.</Myth>
  </>,
  coba: <>
    <p>Percobaan ini menunjukkan perbedaan antara pesan yang masih berada di HP dan pesan yang sudah sampai di server.</p>
    <ol className={css.steps}>
      <li>Buka aplikasi pesan yang biasa kamu gunakan, lalu aktifkan mode pesawat. Pastikan Wi-Fi juga mati.</li>
      <li>Kirim pesan singkat kepada temanmu, lalu perhatikan tanda di sebelah pesan tersebut.</li>
      <li>Matikan mode pesawat, tunggu beberapa saat, lalu perhatikan kembali tandanya.</li>
    </ol>
    <p>Pada banyak aplikasi, pesan yang belum terkirim ditandai dengan gambar jam atau tulisan “mengirim”. Setelah HP kembali terhubung ke internet, tanda itu berubah menjadi “terkirim”.</p>
    <Reveal ask="Perhatikan Gambar 1.2. Saat mode pesawat aktif, di nomor berapa pesanmu berhenti?">Nomor 1, yaitu di HP-mu sendiri. Mode pesawat mematikan sambungan radio, sehingga pesan tidak dapat dikirim ke router atau menara seluler.</Reveal>
  </>,
  cek: <>
    <Question ask="Foto Moci sudah tersimpan di server dan Nala berhak mengambilnya. Setelah itu, HP Moci mati karena kehabisan baterai. Apakah Nala masih bisa mengunduh foto tersebut?" options={[
      { say: "Bisa", right: true, why: "Nala mengambil foto dari server, sehingga HP Moci tidak perlu menyala." },
      { say: "Tidak bisa", why: "Perhatikan kembali Gambar 1.1. Pada tahap kedua, dari mana foto diambil?" },
    ]} />
    <Question ask="Foto Moci dikirim dalam 2.143 paket, dan satu paket hilang di perjalanan. Apa yang dikirim ulang?" options={[
      { say: "Seluruh foto", why: "Setiap paket memiliki nomor urut, sehingga paket yang belum diterima dapat diketahui." },
      { say: "Satu paket yang hilang", right: true, why: "Nomor urut menunjukkan paket mana yang belum diterima, sehingga hanya paket itu yang perlu dikirim ulang." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Foto dikirim ke server terlebih dahulu, kemudian diambil oleh penerimanya.</li>
      <li>Internet adalah gabungan banyak jaringan yang saling terhubung dan tidak memiliki satu pemilik.</li>
      <li>DNS digunakan untuk menemukan alamat IP dari sebuah nama.</li>
      <li>Data dibagi menjadi paket, lalu diteruskan dari satu router ke router berikutnya.</li>
      <li>TCP menyusun paket sesuai urutannya dan mengirim ulang paket yang hilang.</li>
      <li>Enkripsi melindungi isi paket, tetapi alamat tujuannya tetap terbaca.</li>
      <li>Lama pengiriman lebih banyak dipengaruhi oleh ukuran data dan bandwidth daripada jarak.</li>
    </ul>
    <p>Bab berikutnya menjelaskan pengertian internet dengan lebih rinci, termasuk perbedaannya dengan web.</p>
    <p className={css.play}>Topik di bab ini juga tersedia dalam bentuk permainan: <a href={to("pesan")}>paket</a>, <a href={to("nyasar")}>alamat IP</a>, <a href={to("router")}>router</a>, dan <a href={to("klik")}>perjalanan satu klik</a>.</p>
  </>,
  sumber: <>
    <p>Nomor di dalam teks merujuk pada daftar berikut. Tempat penitipan barang, daftar kontak, dan persimpangan jalan hanya perumpamaan. Ukuran foto, kecepatan sambungan, dan lokasi server hanya contoh. Jarak Jakarta ke Makassar dihitung sebagai garis lurus.</p>
    <SourceList />
  </>,
};

export const text: Text = {
  opener: <div className={css.moon} role="img" aria-label="Bulan sabit di atas kota tempat Moci tinggal" />,
  body,
  sources: ["roles", "networks", "cables", "names", "remembered", "segments", "address", "frame", "packets", "hop", "alone", "tls", "get", "ok", "denied", "missing", "fibre"],
};
