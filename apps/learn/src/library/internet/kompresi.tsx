import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Row } from "./Drawings";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const body: Text["body"] = {
  perlu: <>
    <p>Menurut perhitungan di Bab 7, foto Moci seharusnya berukuran 36 MB. Namun, file yang dikirimnya hanya berukuran 3 MB. Meskipun ukurannya 12 kali lebih kecil, foto itu tetap terlihat seperti aslinya.</p>
    <p>Proses mengurangi ukuran data disebut <Lookup word="kompresi" after="." /> Dengan kompresi, file lebih cepat dikirim, menggunakan lebih sedikit kuota, dan tidak menghabiskan banyak ruang penyimpanan. Ada dua jenis kompresi, yaitu kompresi yang mempertahankan seluruh data dan kompresi yang menghilangkan sebagian data.</p>
  </>,
  ulang: <>
    <p>Jenis pertama memanfaatkan data yang berulang. Misalnya, sebuah baris pada foto langit terdiri dari 16 piksel dengan warna yang sama. Daripada menulis warna itu 16 kali, komputer cukup mencatat “16 piksel biru”. Gambar 8.1 menunjukkan cara ini pada tiga baris gambar yang berbeda.</p>
    <Figure number="8.1" caption="Setiap kelompok piksel yang sama dicatat dengan dua angka, yaitu jumlah piksel dan nomor warnanya. Tanpa kompresi, setiap baris membutuhkan 16 angka.">
      <Pick label="Baris gambar" options={[
        { name: "Langit", show: <><Row cells="bbbbbbbbbbbbbbbb" /><p>16 biru.</p><p><b>2 angka</b>, jauh lebih sedikit daripada 16.</p></> },
        { name: "Gedung", show: <><Row cells="bbbbkkkkkkbbbbbb" /><p>4 biru, 6 hitam, 6 biru.</p><p><b>6 angka</b>, masih lebih sedikit daripada 16.</p></> },
        { name: "Acak", show: <><Row cells="bkybykbbykbykybk" /><p>1 biru, 1 hitam, 1 kuning, dan seterusnya.</p><p><b>30 angka</b>, lebih banyak daripada 16.</p></> },
      ]} />
    </Figure>
    <p>Contoh “Acak” menunjukkan bahwa kompresi jenis ini hanya berguna jika datanya memiliki bagian yang berulang. Jika tidak, hasilnya dapat menjadi lebih besar. Tidak ada cara kompresi seperti ini yang dapat mengecilkan semua jenis data.<Citation id="deflate" /></p>
  </>,
  utuh: <>
    <p>Kompresi yang dijelaskan di atas disebut kompresi <i>lossless</i>, atau tanpa kehilangan data. Setelah dibuka kembali, datanya sama persis dengan aslinya. Cara yang digunakan oleh program sebenarnya lebih rumit, tetapi prinsipnya tetap sama, yaitu mencari bagian yang berulang dan menuliskannya dengan lebih singkat.</p>
    <p>Kompresi ini digunakan untuk data yang tidak boleh berubah sedikit pun, misalnya dokumen dan program. File ZIP dan gambar PNG termasuk jenis ini.<Citation id="png" /> Halaman web juga sering dikompresi oleh server sebelum dikirim, kemudian dibuka kembali oleh browser.<Citation id="encoding" /></p>
  </>,
  hilang: <>
    <p>Foto jarang memiliki banyak piksel yang benar-benar sama, sehingga kompresi lossless tidak cukup untuk mengecilkannya dari 36 MB menjadi 3 MB. Oleh karena itu, foto biasanya menggunakan kompresi <i>lossy</i>, yang menghilangkan sebagian data.</p>
    <p>Data yang dihilangkan dipilih dengan mempertimbangkan kemampuan mata dan telinga manusia. Pada foto JPEG, perubahan warna yang sangat halus disederhanakan karena sulit dilihat. Tingkat penyederhanaannya dapat diatur: semakin tinggi kompresinya, semakin kecil ukuran filenya dan semakin terlihat penurunan mutunya.<Citation id="jpeg" /> MP3 menggunakan prinsip yang serupa dengan mengurangi bagian suara yang kurang terdengar.<Citation id="mp3" /></p>
    <Figure number="8.2" caption="Perbandingan dua jenis kompresi.">
      <table className={css.table}>
        <thead><tr><th scope="col"></th><th scope="col">Lossless</th><th scope="col">Lossy</th></tr></thead>
        <tbody>
          <tr><th scope="row">Hasil</th><td>Sama persis dengan aslinya</td><td>Mirip dengan aslinya</td></tr>
          <tr><th scope="row">Ukuran</th><td>Bergantung pada banyaknya bagian yang berulang</td><td>Dapat berkurang banyak</td></tr>
          <tr><th scope="row">Contoh</th><td>ZIP, PNG</td><td>JPEG, MP3, video</td></tr>
          <tr><th scope="row">Digunakan untuk</th><td>Dokumen, program, gambar bertulisan</td><td>Foto, musik, video</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Data yang sudah dihilangkan tidak dapat dikembalikan. Karena itu, foto yang berkali-kali disimpan ulang dengan kompresi lossy dapat terlihat semakin buram atau bergaris-garis.</p>
  </>,
  video: <>
    <p>Video dapat dikompresi lebih jauh lagi karena gambar yang berurutan biasanya hampir sama. Saat Nala berbicara dalam panggilan video, bagian yang banyak berubah hanya wajahnya, sedangkan dinding di belakangnya tetap.</p>
    <p>Kompresi video memanfaatkan kesamaan itu. Satu gambar disimpan secara lengkap, sedangkan gambar berikutnya sebagian besar hanya mencatat perubahannya.<Citation id="avc" /> Inilah sebabnya video dengan banyak gerakan, seperti pertandingan sepak bola, membutuhkan lebih banyak data daripada video orang yang duduk berbicara.</p>
    <p>Cara ini juga menjelaskan mengapa gambar kadang terlihat kotak-kotak saat sambungan sedang buruk. Jika catatan perubahan tidak diterima, HP menampilkan gambar berikutnya berdasarkan data yang tidak lengkap.</p>
  </>,
  kira: <>
    <Myth thought="Memasukkan foto JPEG ke dalam ZIP akan membuatnya jauh lebih kecil.">Foto JPEG sudah dikompresi, sehingga hampir tidak ada pola berulang yang tersisa. Ukurannya hanya berkurang sedikit atau bahkan bertambah.</Myth>
    <Myth thought="Semua kompresi menurunkan mutu.">Kompresi lossless tidak mengubah data. Dokumen yang dikeluarkan dari file ZIP sama persis dengan dokumen sebelum dimasukkan.</Myth>
  </>,
  coba: <>
    <p>Banyak aplikasi pesan mengompresi ulang foto yang dikirim. Percobaan ini menunjukkan perbedaannya.</p>
    <ol className={css.steps}>
      <li>Pilih sebuah foto di HP, lalu catat ukuran filenya.</li>
      <li>Kirim foto itu kepada temanmu sebagai foto biasa, lalu kirim sekali lagi sebagai dokumen atau file.</li>
      <li>Minta temanmu menyimpan keduanya, lalu bandingkan ukuran filenya.</li>
    </ol>
    <Reveal ask="Mana yang lebih kecil, dan apa akibatnya?">Foto yang dikirim sebagai foto biasa umumnya lebih kecil karena dikompresi ulang oleh aplikasi. Pengirimannya lebih cepat, tetapi sebagian rinciannya hilang. Foto yang dikirim sebagai dokumen biasanya tidak diubah.</Reveal>
  </>,
  cek: <>
    <Question ask="Kamu ingin mengecilkan file program sebelum mengirimnya. Jenis kompresi apa yang tepat?" options={[
      { say: "Lossless", right: true, why: "Program tidak dapat dijalankan dengan benar jika ada datanya yang berubah, sehingga seluruh data harus dapat dikembalikan." },
      { say: "Lossy", why: "Kompresi lossy menghilangkan sebagian data. Apa yang terjadi jika sebagian isi program hilang?" },
    ]} />
    <Question ask="Dua video memiliki lama dan jumlah piksel yang sama. Video mana yang umumnya membutuhkan lebih banyak data?" options={[
      { say: "Orang duduk membaca buku", why: "Sebagian besar gambarnya tidak berubah, sehingga perubahan yang perlu dicatat hanya sedikit." },
      { say: "Pertandingan sepak bola", right: true, why: "Hampir seluruh gambar berubah setiap saat, sehingga lebih banyak perubahan yang harus dicatat." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Kompresi mengurangi ukuran data agar lebih cepat dikirim dan lebih hemat ruang.</li>
      <li>Kompresi lossless menuliskan data berulang dengan lebih singkat, dan data aslinya dapat dikembalikan.</li>
      <li>Kompresi lossy menghilangkan data yang sulit dilihat atau didengar manusia.</li>
      <li>Video dikompresi dengan mencatat perubahan dari satu gambar ke gambar berikutnya.</li>
    </ul>
    <p>Foto Moci sekarang sudah berbentuk rangkaian bit dan ukurannya sudah cukup kecil untuk dikirim. Bab berikutnya menjelaskan bagaimana bit-bit itu dibawa melalui kabel.</p>
  </>,
  sumber: <>
    <p>Cara mencatat pada Gambar 8.1 adalah bentuk yang disederhanakan. ZIP dan PNG menggunakan cara yang lebih rumit untuk menemukan pola.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["deflate", "png", "encoding", "jpeg", "mp3", "avc"] };
