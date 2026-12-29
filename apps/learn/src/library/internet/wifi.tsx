import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const JOINING = ["Menemukan nama jaringan", "Memeriksa kata sandi", "Menyepakati kunci enkripsi", "Mendapat alamat IP"];
const Joining = () => <Figure number="11.1" caption="Empat langkah sebelum HP dapat menggunakan Wi-Fi.">
  <Stages steps={[
    { next: "Mulai", say: "HP berada di dekat router, tetapi belum terhubung." },
    { next: "Lanjut", say: "Router mengumumkan nama jaringannya secara teratur, dan HP menerima pengumuman itu." },
    { next: "Lanjut", say: "HP membuktikan bahwa ia mengetahui kata sandi tanpa mengirimkan kata sandi itu secara langsung." },
    { next: "Lanjut", say: "HP dan router membuat kunci untuk mengacak data yang akan dikirim." },
    { next: "Ulangi dari awal", say: "Router memberikan alamat IP. HP sekarang dapat mengirim dan menerima data." },
  ]} show={(at) => <ol className={css.progress}>{JOINING.map((step, i) => <li key={step} data-done={i < at}>{step}</li>)}</ol>} />
</Figure>;

const Turns = ({ devices }: { devices: number }) => <div className={css.turns} aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} data-own={i % devices === 0} />)}</div>;

const body: Text["body"] = {
  akses: <>
    <p>Bab 10 menjelaskan bahwa HP mengirim data dengan gelombang radio. Di rumah, gelombang itu diterima oleh sebuah perangkat yang disebut titik akses, atau <i>access point</i>. Titik akses menghubungkan perangkat tanpa kabel dengan jaringan di rumah. Pada kebanyakan rumah, titik akses sudah menjadi bagian dari kotak router.</p>
    <p>Wi-Fi adalah nama untuk teknologi jaringan tanpa kabel yang digunakan oleh titik akses tersebut. Aturannya dibuat bersama sehingga HP, laptop, televisi, dan router dari merek yang berbeda dapat saling berkomunikasi.</p>
  </>,
  sambung: <>
    <p>Saat kamu memilih jaringan Wi-Fi dan memasukkan kata sandi, HP dan titik akses melakukan beberapa langkah. Semuanya biasanya selesai dalam beberapa detik. Urutannya ditunjukkan di Gambar 11.1.</p>
    <Joining />
    <p>Setelah berhasil terhubung, HP menyimpan nama jaringan dan kata sandinya. Karena itu, HP dapat terhubung kembali secara otomatis ketika kamu pulang ke rumah.</p>
  </>,
  aman: <>
    <p>Gelombang Wi-Fi dapat diterima oleh siapa pun yang berada di sekitarnya, termasuk orang di luar rumah. Agar isinya tidak dapat dibaca, data yang dikirim melalui Wi-Fi perlu dienkripsi.</p>
    <p>Jenis pengamanan yang banyak digunakan adalah WPA2 dan WPA3. WPA3 lebih baru dan lebih aman, tetapi keduanya masih dapat digunakan.<Citation id="homeSafe" /> Wi-Fi tanpa kata sandi, misalnya di beberapa tempat umum, sering tidak memberikan perlindungan apa pun.<Citation id="wifiSafe" /></p>
    <p>Enkripsi Wi-Fi hanya melindungi data antara HP dan titik akses. Setelah melewati router, data dilindungi oleh enkripsi lain, misalnya HTTPS. Itulah sebabnya situs yang menggunakan HTTPS tetap terlindungi meskipun dibuka melalui Wi-Fi umum.</p>
  </>,
  giliran: <>
    <p>Semua perangkat pada satu saluran Wi-Fi menggunakan gelombang yang sama. Jika dua perangkat mengirim data secara bersamaan, datanya dapat bertabrakan. Untuk mencegahnya, setiap perangkat memeriksa terlebih dahulu apakah saluran sedang digunakan. Jika saluran kosong, perangkat mengirim datanya. Jika tidak, perangkat menunggu.<Citation id="listen" /></p>
    <Figure number="11.2" caption="Pembagian waktu di satu saluran. Kotak berwarna adalah giliran HP-mu. Contoh ini menganggap semua perangkat aktif dan mendapat giliran yang sama.">
      <Pick label="Jumlah perangkat" options={[
        { name: <>1 perangkat</>, show: <><Turns devices={1} /><p>HP-mu dapat menggunakan seluruh waktu. Jika salurannya sanggup 100 Mbps, semuanya tersedia untukmu.</p></> },
        { name: <>4 perangkat</>, show: <><Turns devices={4} /><p>HP-mu mendapat seperempat waktu, atau sekitar 25 Mbps.</p></> },
        { name: <>10 perangkat</>, show: <><Turns devices={10} /><p>HP-mu mendapat sepersepuluh waktu, atau sekitar 10 Mbps.</p></> },
      ]} />
    </Figure>
    <p>Pembagian ini menjelaskan mengapa Wi-Fi terasa lambat ketika banyak orang menggunakannya bersamaan. Perangkat yang jauh dari titik akses juga memperlambat perangkat lain, karena pengirimannya membutuhkan waktu lebih lama dan menghabiskan lebih banyak giliran.</p>
  </>,
  posisi: <>
    <p>Letak titik akses sangat memengaruhi kualitas Wi-Fi. Tempat yang baik adalah di tengah rumah, di posisi yang agak tinggi, dan tidak tertutup lemari atau benda logam. Dengan posisi seperti itu, jarak ke setiap ruangan menjadi lebih pendek dan penghalangnya lebih sedikit.</p>
    <p>Gangguan juga dapat berasal dari Wi-Fi tetangga yang menggunakan saluran yang sama atau berdekatan. Pada frekuensi 2,4 GHz, saluran yang disarankan adalah 1, 6, dan 11 karena jaraknya cukup jauh sehingga tidak saling mengganggu.<Citation id="channels" /> Kebanyakan router memilih saluran secara otomatis.</p>
  </>,
  generasi: <>
    <p>Teknologi Wi-Fi terus diperbarui. Setiap generasi diberi nomor agar mudah dibedakan. Wi-Fi 4 diperkenalkan pada 2009, Wi-Fi 5 pada 2014, Wi-Fi 6 pada 2018, dan Wi-Fi 7 pada 2024.<Citation id="wifiYears" /> Generasi yang lebih baru umumnya lebih cepat dan lebih baik dalam melayani banyak perangkat.</p>
    <p>Perangkat dari generasi yang berbeda tetap dapat saling terhubung. Namun, kecepatannya mengikuti kemampuan perangkat yang lebih lama. HP yang hanya mendukung Wi-Fi 5 tidak menjadi secepat Wi-Fi 7 hanya karena routernya diganti.</p>
  </>,
  kira: <>
    <Myth thought="Menyembunyikan nama Wi-Fi membuat jaringan aman.">Nama yang disembunyikan masih dapat ditemukan dengan alat tertentu. Yang melindungi jaringan adalah enkripsi dan kata sandi yang kuat.</Myth>
    <Myth thought="Wi-Fi yang lambat selalu disebabkan oleh ISP.">Penyebabnya juga dapat berasal dari dalam rumah, misalnya jarak yang terlalu jauh, dinding yang tebal, atau terlalu banyak perangkat yang aktif.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat jaringan Wi-Fi lain yang berbagi gelombang di sekitarmu.</p>
    <ol className={css.steps}>
      <li>Buka pengaturan Wi-Fi di HP dan lihat daftar jaringan yang tersedia.</li>
      <li>Hitung jumlah jaringan yang muncul, lalu perhatikan mana yang memiliki tanda gembok.</li>
      <li>Pindah ke ruangan lain dan lihat apakah daftarnya berubah.</li>
    </ol>
    <Reveal ask="Apa arti tanda gembok, dan mengapa daftarnya dapat berubah?">Tanda gembok berarti jaringan itu menggunakan kata sandi dan enkripsi. Daftarnya berubah karena kekuatan sinyal setiap jaringan berbeda di setiap tempat. Jaringan yang sinyalnya terlalu lemah tidak ditampilkan.</Reveal>
  </>,
  cek: <>
    <Question ask="Kamu membuka situs dengan HTTPS melalui Wi-Fi umum tanpa kata sandi. Apakah isi halaman itu dapat dibaca oleh orang lain di tempat yang sama?" options={[
      { say: "Tidak", right: true, why: "Wi-Fi itu memang tidak mengenkripsi data, tetapi HTTPS tetap melindungi isi halaman dari HP sampai ke server." },
      { say: "Ya, karena Wi-Fi tidak memakai kata sandi", why: "Enkripsi Wi-Fi memang tidak ada, tetapi masih ada perlindungan lain dari HP sampai ke server." },
    ]} />
    <Question ask="Internet menjadi lambat hanya ketika seluruh keluarga menggunakan Wi-Fi bersamaan. Apa penyebab yang paling mungkin?" options={[
      { say: "Kata sandi Wi-Fi terlalu pendek", why: "Kata sandi memengaruhi keamanan, bukan kecepatan." },
      { say: "Perangkat harus berbagi giliran", right: true, why: "Semakin banyak perangkat yang aktif, semakin sedikit waktu yang diperoleh setiap perangkat. Kapasitas dari ISP juga dibagi." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Titik akses menghubungkan perangkat tanpa kabel dengan jaringan rumah.</li>
      <li>Sebelum terhubung, HP menemukan jaringan, memeriksa kata sandi, membuat kunci, dan mendapat alamat IP.</li>
      <li>WPA2 dan WPA3 mengenkripsi data antara HP dan titik akses.</li>
      <li>Perangkat pada saluran yang sama mengirim data secara bergantian.</li>
    </ul>
    <p>Wi-Fi membawa data dari HP ke router. Bab berikutnya menjelaskan bagaimana data menemukan perangkat yang tepat di dalam satu jaringan.</p>
  </>,
  sumber: <>
    <p>Pembagian waktu pada Gambar 11.2 disederhanakan. Pada kenyataannya, setiap perangkat tidak selalu mendapat giliran yang sama, dan sebagian waktu digunakan untuk pengaturan.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["homeSafe", "wifiSafe", "listen", "channels", "wifiYears"] };
