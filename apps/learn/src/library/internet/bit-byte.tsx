import { useState } from "react";
import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const WORTH = [128, 64, 32, 16, 8, 4, 2, 1];
function Switches() {
  const [bits, set] = useState([0, 1, 0, 0, 1, 1, 0, 1]);
  const value = bits.reduce((sum, bit, at) => sum + bit * WORTH[at]!, 0);
  return <Figure number="6.1" caption="Delapan bit membentuk satu byte. Tekan sebuah bit untuk mengubahnya, lalu perhatikan nilainya.">
    <div className={css.bits} role="group" aria-label="Delapan bit">
      {bits.map((bit, at) => <button type="button" key={at} aria-pressed={!!bit} aria-label={`Bit bernilai ${WORTH[at]}: ${bit}`} onClick={() => set(bits.map((one, i) => i === at ? 1 - one : one))}>{bit}<small>{WORTH[at]}</small></button>)}
    </div>
    <p className={css.state} aria-live="polite">Nilai: <b>{value}</b>. {value > 32 && value < 127 ? <>Dalam ASCII, angka ini mewakili <b>{String.fromCharCode(value)}</b>.</> : "Angka ini tidak mewakili huruf atau tanda yang terlihat dalam ASCII."}</p>
  </Figure>;
}

const body: Text["body"] = {
  bit: <>
    <p>Di dalam HP dan komputer, semua data disimpan sebagai rangkaian angka 0 dan 1. Satu angka tersebut disebut <Lookup word="bit" after="." /> Foto, tulisan, lagu, dan video semuanya tersusun dari bit.</p>
    <p>Komputer menggunakan dua angka karena dua keadaan mudah dibedakan oleh perangkat elektronik. Misalnya, tegangan listrik yang tinggi dapat mewakili 1 dan tegangan yang rendah dapat mewakili 0. Jika menggunakan sepuluh tingkat tegangan untuk angka 0 sampai 9, gangguan kecil sudah cukup untuk membuat sebuah angka salah dibaca.</p>
  </>,
  pola: <>
    <p>Satu bit hanya memiliki dua kemungkinan, sehingga belum banyak informasi yang dapat disimpan. Dengan dua bit, tersedia empat kemungkinan: 00, 01, 10, dan 11. Dengan tiga bit, tersedia delapan kemungkinan. Setiap tambahan satu bit membuat jumlah kemungkinannya menjadi dua kali lipat.</p>
    <p>Delapan bit yang digabungkan disebut satu <Lookup word="byte" after="." /><Citation id="units" /> Satu byte memiliki 256 kemungkinan dan dapat mewakili angka dari 0 sampai 255. Cara menghitung nilainya ditunjukkan di Gambar 6.1.</p>
    <Switches />
    <p>Setiap posisi memiliki nilai tertentu, mulai dari 128 di sebelah kiri sampai 1 di sebelah kanan. Nilai sebuah byte diperoleh dengan menjumlahkan posisi yang berisi 1. Untuk byte 01001101, posisi yang berisi 1 adalah 64, 8, 4, dan 1, sehingga nilainya 77. Cara menulis bilangan seperti ini disebut bilangan <Lookup word="biner" after="." /></p>
  </>,
  huruf: <>
    <p>Komputer menyimpan huruf dengan memberi nomor pada setiap huruf. Agar tulisan dapat dibaca di komputer lain, semua komputer harus menggunakan daftar nomor yang sama. Salah satu daftar yang paling awal adalah ASCII, yang memuat huruf Latin, angka, dan tanda baca.<Citation id="ascii" /></p>
    <Figure number="6.2" caption="Kata “Moci” disimpan sebagai empat byte.">
      <table className={css.table}>
        <thead><tr><th scope="col">Huruf</th><th scope="col">Nomor</th><th scope="col">Bit</th></tr></thead>
        <tbody>
          <tr><td>M</td><td>77</td><td>01001101</td></tr>
          <tr><td>o</td><td>111</td><td>01101111</td></tr>
          <tr><td>c</td><td>99</td><td>01100011</td></tr>
          <tr><td>i</td><td>105</td><td>01101001</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>ASCII tidak memuat huruf Arab, Jawa, Tionghoa, maupun emoji. Karena itu, sekarang digunakan aturan yang lebih luas bernama <Lookup word="UTF-8" after="." /> Karakter yang ada di ASCII tetap menggunakan satu byte, sedangkan karakter lain menggunakan dua sampai empat byte.<Citation id="utf8" /> Emoji wajah kucing, misalnya, membutuhkan empat byte, sama banyaknya dengan kata “Moci”.</p>
  </>,
  satuan: <>
    <p>Ukuran file biasanya terdiri dari ribuan sampai miliaran byte, sehingga digunakan satuan yang lebih besar. Satu kilobyte (KB) adalah seribu byte, satu megabyte (MB) adalah satu juta byte, dan satu gigabyte (GB) adalah satu miliar byte.</p>
    <p>Ada juga satuan yang menggunakan kelipatan 1.024, bukan 1.000. Contohnya mebibyte (MiB), yang sama dengan 1.024 × 1.024 atau 1.048.576 byte.<Citation id="units" /> Sebagian program menghitung dengan kelipatan 1.024, tetapi tetap menuliskan satuannya sebagai MB atau GB. Akibatnya, penyimpanan yang dijual sebagai 128 GB dapat tertulis sekitar 119 GB di layar, meskipun jumlah byte-nya sama.</p>
  </>,
  kecepatan: <>
    <p>Bit dan byte sering tertukar karena singkatannya mirip. Huruf b kecil berarti bit, sedangkan huruf B besar berarti byte. Ukuran file umumnya ditulis dalam byte, sedangkan kecepatan internet ditulis dalam bit per detik.</p>
    <p>Karena satu byte terdiri dari delapan bit, kecepatan internet perlu dibagi delapan untuk mengetahui banyaknya byte yang diterima setiap detik. Sambungan 80 Mbps, misalnya, dapat menerima paling banyak 10 MB per detik. File berukuran 40 MB membutuhkan waktu sekitar 4 detik.</p>
  </>,
  kira: <>
    <Myth thought="Angka 0 dan 1 benar-benar tertulis di dalam komputer.">Angka 0 dan 1 adalah cara manusia menuliskannya. Di dalam perangkat, bit berupa keadaan fisik, misalnya tinggi rendahnya tegangan atau ada tidaknya muatan listrik.</Myth>
    <Myth thought="Internet 100 Mbps dapat mengunduh 100 MB dalam satu detik.">Mbps berarti megabit per detik. Setelah dibagi delapan, hasilnya paling banyak 12,5 MB per detik.</Myth>
  </>,
  coba: <>
    <p>Percobaan ini menunjukkan perbedaan antara kapasitas penyimpanan yang tertulis di kemasan dan yang ditampilkan perangkat.</p>
    <ol className={css.steps}>
      <li>Cari tahu kapasitas penyimpanan HP atau laptopmu menurut penjualnya, misalnya 128 GB.</li>
      <li>Buka pengaturan penyimpanan di perangkat tersebut, lalu catat kapasitas totalnya.</li>
      <li>Bandingkan kedua angka itu.</li>
    </ol>
    <Reveal ask="Jika angkanya berbeda, apa saja kemungkinan penyebabnya?">Perangkat mungkin menghitung dengan kelipatan 1.024, sehingga angkanya lebih kecil. Sebagian ruang juga dapat dipakai oleh sistem. Beberapa perangkat menggunakan kelipatan 1.000 sehingga angkanya sama dengan yang tertulis di kemasan.</Reveal>
  </>,
  cek: <>
    <Question ask="Berapa banyak kemungkinan yang dapat dibuat dengan tiga bit?" options={[
      { say: "Enam", why: "Setiap tambahan satu bit menggandakan jumlah kemungkinan. Dua bit memiliki empat kemungkinan, jadi berapa untuk tiga bit?" },
      { say: "Delapan", right: true, why: "Dua bit memiliki empat kemungkinan. Dengan satu bit tambahan, jumlahnya menjadi dua kali lipat." },
    ]} />
    <Question ask="Sebuah video berukuran 100 MB diunduh dengan kecepatan 40 Mbps. Kira-kira berapa lama waktu yang dibutuhkan?" options={[
      { say: "2,5 detik", why: "Perhitungan ini membagi megabyte dengan megabit. Ubah dulu 40 Mbps menjadi MB per detik." },
      { say: "20 detik", right: true, why: "40 Mbps sama dengan 5 MB per detik, sehingga 100 MB membutuhkan 20 detik." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Semua data di komputer tersusun dari bit, yaitu angka 0 atau 1.</li>
      <li>Satu byte terdiri dari delapan bit dan memiliki 256 kemungkinan nilai.</li>
      <li>Huruf disimpan sebagai nomor menurut aturan seperti ASCII dan UTF-8.</li>
      <li>Ukuran file ditulis dalam byte, sedangkan kecepatan internet ditulis dalam bit per detik.</li>
    </ul>
    <p>Bab ini menjelaskan cara menyimpan tulisan. Bab berikutnya menjelaskan cara menyimpan foto, suara, dan video.</p>
  </>,
  sumber: <>
    <p>Perhitungan waktu unduh di bab ini menggunakan kecepatan tertinggi. Pada kenyataannya, waktu yang dibutuhkan biasanya lebih lama.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["units", "ascii", "utf8"] };
