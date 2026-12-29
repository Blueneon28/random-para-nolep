import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Lengths, Strength } from "./Drawings";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const body: Text["body"] = {
  gelombang: <>
    <p>HP mengirim dan menerima data tanpa kabel dengan menggunakan gelombang radio. Gelombang radio termasuk gelombang elektromagnetik, sama seperti cahaya yang kita lihat.<Citation id="waves" /> Perbedaannya, gelombang radio jauh lebih panjang dan tidak dapat dilihat oleh mata.<Citation id="longest" /></p>
    <p>Gelombang ini dipancarkan oleh antena. Di dalam antena HP, arus listrik bergerak bolak-balik dengan sangat cepat dan menghasilkan gelombang radio. Ketika gelombang itu mencapai antena lain, misalnya di router, gelombang tersebut menimbulkan arus listrik kecil yang dapat dibaca. Gelombang radio tidak memerlukan udara untuk merambat, sehingga dapat juga digunakan untuk berkomunikasi dengan satelit di luar angkasa.</p>
  </>,
  frekuensi: <>
    <p>Banyaknya getaran gelombang dalam satu detik disebut frekuensi, dan satuannya adalah hertz (Hz). Satu gigahertz (GHz) berarti satu miliar getaran per detik. Wi-Fi bekerja pada frekuensi sekitar 2,4 GHz, 5 GHz, dan 6 GHz.<Citation id="bands" /></p>
    <p>Frekuensi berhubungan dengan panjang gelombang. Semakin tinggi frekuensinya, semakin pendek gelombangnya. Perbandingannya dapat dilihat di Gambar 10.1.</p>
    <Figure number="10.1" caption="Panjang gelombang untuk tiga frekuensi. Lebar setiap gambar mewakili jarak 40 sentimeter.">
      <Pick label="Frekuensi" options={[
        { name: "0,9 GHz", show: <><Lengths centimetres={33.3} /><p>Panjang gelombang sekitar 33 sentimeter. Digunakan oleh sebagian jaringan seluler.</p></> },
        { name: "2,4 GHz", show: <><Lengths centimetres={12.5} /><p>Panjang gelombang sekitar 12,5 sentimeter. Digunakan oleh Wi-Fi dan Bluetooth.</p></> },
        { name: "5 GHz", show: <><Lengths centimetres={6} /><p>Panjang gelombang sekitar 6 sentimeter. Digunakan oleh Wi-Fi.</p></> },
      ]} />
    </Figure>
  </>,
  bit: <>
    <p>Gelombang radio yang bentuknya selalu sama belum membawa informasi. Agar dapat membawa bit, gelombang harus diubah menurut aturan yang diketahui oleh pengirim dan penerima. Proses mengubah gelombang untuk membawa data disebut <b>modulasi</b>.</p>
    <Figure number="10.2" caption="Contoh modulasi sederhana. Gelombang yang tinggi mewakili 1, dan gelombang yang rendah mewakili 0.">
      <Strength bits="10110" />
    </Figure>
    <p>Pada Gambar 10.2, yang diubah adalah tinggi gelombangnya. Cara lain adalah menggeser gelombang sehingga puncaknya datang lebih cepat atau lebih lambat. Wi-Fi dan jaringan seluler menggabungkan kedua cara itu agar satu perubahan dapat membawa beberapa bit.</p>
    <p>Banyaknya bit yang dapat dibawa bergantung pada kekuatan sinyal. Jika sinyalnya kuat dan jelas, lebih banyak bit dapat dibawa sekaligus. Jika sinyalnya lemah, perangkat menggunakan perubahan yang lebih sederhana agar tidak salah dibaca. Akibatnya, pengiriman data menjadi lebih lambat.</p>
  </>,
  jarak: <>
    <p>Gelombang radio menyebar ke segala arah, sehingga kekuatannya berkurang dengan cepat ketika menjauh dari antena. Dinding, lantai, air, dan logam juga menyerap atau memantulkan sebagian gelombang. Inilah sebabnya sinyal Wi-Fi melemah di ruangan yang jauh dari router.</p>
    <p>Pengaruhnya berbeda untuk setiap frekuensi. Wi-Fi 2,4 GHz menjangkau lebih jauh dan lebih mudah menembus dinding. Wi-Fi 5 GHz dan 6 GHz lebih cepat, tetapi jangkauannya lebih pendek.<Citation id="reach" /> Karena itu, banyak router menyediakan lebih dari satu frekuensi, dan HP memilih yang sesuai dengan kondisi sinyalnya.</p>
  </>,
  bersama: <>
    <p>Kabel hanya menghubungkan perangkat yang terpasang di kedua ujungnya, sedangkan gelombang radio dapat diterima oleh semua perangkat di sekitarnya. Jika dua perangkat mengirim pada frekuensi dan waktu yang sama, kedua sinyal bercampur sehingga sulit dibaca. Gangguan ini disebut interferensi.</p>
    <p>Ada dua cara utama untuk menguranginya. Pertama, frekuensi dibagi menjadi beberapa saluran sehingga perangkat dapat menggunakan saluran yang berbeda. Kedua, perangkat yang menggunakan saluran yang sama mengirim data secara bergantian. Semakin banyak perangkat yang berbagi saluran, semakin lama setiap perangkat harus menunggu.</p>
    <p>Karena gelombang radio digunakan bersama, pemerintah di setiap negara mengatur pembagian frekuensinya. Frekuensi untuk jaringan seluler, televisi, dan penerbangan dipisahkan agar tidak saling mengganggu.</p>
  </>,
  kira: <>
    <Myth thought="Gelombang radio dari HP sama berbahayanya dengan radiasi nuklir.">Keduanya memiliki energi yang sangat berbeda. Energi gelombang radio dari HP terlalu rendah untuk merusak DNA.<Citation id="health" /></Myth>
    <Myth thought="Sinyal Wi-Fi yang penuh berarti internetnya pasti cepat.">Tanda sinyal hanya menunjukkan kekuatan gelombang antara HP dan router. Kecepatan internet juga dipengaruhi oleh banyaknya pengguna dan sambungan dari router ke ISP.</Myth>
  </>,
  coba: <>
    <p>Percobaan ini menunjukkan pengaruh jarak dan dinding terhadap sinyal Wi-Fi.</p>
    <ol className={css.steps}>
      <li>Berdirilah di dekat router, lalu jalankan tes kecepatan internet dan catat hasilnya.</li>
      <li>Pindah ke ruangan lain dengan satu atau dua dinding di antaranya, lalu ulangi tes tersebut.</li>
      <li>Ulangi sekali lagi di tempat yang paling jauh dari router.</li>
    </ol>
    <Reveal ask="Mengapa kecepatannya dapat menurun meskipun HP masih terhubung?">Sinyal yang lemah lebih sulit dibaca. Agar tidak terjadi kesalahan, HP dan router menggunakan modulasi yang lebih sederhana, sehingga lebih sedikit bit yang dikirim setiap detik. Data yang salah dibaca juga harus dikirim ulang.</Reveal>
  </>,
  cek: <>
    <Question ask="Kamar Moci dipisahkan oleh tiga dinding dari router. Frekuensi Wi-Fi mana yang lebih mungkin tetap terhubung dengan baik?" options={[
      { say: "2,4 GHz", right: true, why: "Frekuensi 2,4 GHz memiliki jangkauan lebih jauh dan lebih mudah menembus dinding." },
      { say: "5 GHz", why: "Frekuensi 5 GHz lebih cepat, tetapi apa kekurangannya jika ada banyak dinding?" },
    ]} />
    <Question ask="Apa yang dilakukan modulasi?" options={[
      { say: "Mengubah gelombang agar dapat membawa bit", right: true, why: "Bentuk gelombang diubah menurut aturan yang diketahui oleh pengirim dan penerima." },
      { say: "Memperkuat gelombang agar menjangkau lebih jauh", why: "Memperkuat gelombang tidak menambahkan informasi. Perhatikan kembali apa yang berubah di Gambar 10.2." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Gelombang radio adalah gelombang elektromagnetik yang dipancarkan dan diterima oleh antena.</li>
      <li>Semakin tinggi frekuensinya, semakin pendek panjang gelombangnya.</li>
      <li>Modulasi mengubah gelombang agar dapat membawa bit.</li>
      <li>Sinyal radio melemah karena jarak dan penghalang.</li>
      <li>Perangkat yang menggunakan saluran yang sama harus mengirim data secara bergantian.</li>
    </ul>
    <p>Bagian kedua buku ini telah menjelaskan perjalanan foto Moci dari cahaya di kamera, menjadi bit, lalu menjadi sinyal. Bagian berikutnya membahas perangkat yang mengirim dan meneruskan sinyal tersebut, mulai dari Wi-Fi di rumah.</p>
  </>,
  sumber: <>
    <p>Panjang gelombang dihitung dari kecepatan cahaya dibagi frekuensinya. Gambar 10.2 menunjukkan satu cara modulasi yang disederhanakan.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["waves", "longest", "bands", "reach", "health"] };
