import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const LIGHT = 299_792;
/** Up and down for the question, up and down again for the answer. */
const Height = ({ km, say }: { km: number; say: string }) => <>
  <p className={css.big}>{Math.round(km * 4 / LIGHT * 1000)} milidetik</p>
  <p>Jarak yang ditempuh: 4 × {km.toLocaleString("id")} km = {(km * 4).toLocaleString("id")} km. {say}</p>
</>;

const body: Text["body"] = {
  perlu: <>
    <p>Kabel serat optik dan menara seluler tidak dapat dibangun di semua tempat. Beberapa desa berada di pegunungan atau di pulau kecil yang penduduknya sedikit. Kapal dan pesawat bahkan selalu berpindah tempat. Untuk keadaan seperti ini, internet dapat disediakan melalui satelit.</p>
    <p>Satelit digunakan sebagai perantara di angkasa. Antena di rumah pengguna mengirim gelombang radio ke satelit. Satelit meneruskannya ke stasiun bumi, yaitu bangunan dengan antena besar yang terhubung dengan internet. Jawabannya menempuh jalur yang sama dengan arah sebaliknya.</p>
    <Figure number="27.1" caption="Perjalanan permintaan dari sebuah desa melalui satelit.">
      <ol className={css.route}>
        <li><b>Antena di desa</b><span>Mengirim permintaan ke satelit.</span></li>
        <li><b>Satelit</b><span>Menerima sinyal, lalu memancarkannya ke bumi.</span></li>
        <li><b>Stasiun bumi</b><span>Meneruskan permintaan ke internet melalui kabel.</span></li>
        <li><b>Server</b><span>Mengirim jawaban yang kembali melalui stasiun bumi dan satelit.</span></li>
      </ol>
    </Figure>
  </>,
  tinggi: <>
    <p>Satelit untuk internet ditempatkan pada ketinggian yang berbeda. Satelit geostasioner berada 35.786 kilometer di atas khatulistiwa. Pada ketinggian ini, satelit mengelilingi bumi dalam waktu yang sama dengan perputaran bumi, sehingga terlihat diam dari permukaan bumi. Satelit orbit rendah berada di bawah 2.000 kilometer.<Citation id="orbits" /></p>
    <p>Ketinggian menentukan latensi, yaitu waktu yang diperlukan sampai jawaban diterima. Setiap permintaan harus naik ke satelit dan turun ke stasiun bumi. Jawabannya juga harus naik dan turun. Jadi, jarak antara bumi dan satelit ditempuh empat kali.</p>
    <Figure number="27.2" caption="Waktu perjalanan gelombang radio untuk satu permintaan dan jawabannya, jika satelit berada tepat di atas pengguna dan stasiun bumi.">
      <Pick label="Jenis satelit" options={[
        { name: "Geostasioner", show: <Height km={35786} say="Hampir setengah detik, sebelum ditambah waktu di jaringan darat." /> },
        { name: "Orbit rendah", show: <Height km={550} say="Contoh ini menggunakan ketinggian 550 kilometer." /> },
      ]} />
    </Figure>
    <p>Pada kenyataannya, latensi lebih besar karena ada waktu pemrosesan dan perjalanan di darat. Pada 2024, Starlink yang menggunakan satelit orbit rendah melaporkan latensi sekitar 33 milidetik pada jam sibuk di Amerika Serikat.<Citation id="starLatency" /></p>
    <p>Perbedaan ini paling terasa saat panggilan video dan permainan daring. Dengan satelit geostasioner, suara lawan bicara terdengar terlambat. Untuk membaca berita atau menonton video, latensi yang besar tidak terlalu mengganggu.</p>
  </>,
  gerak: <>
    <p>Meskipun latensinya besar, satelit geostasioner masih digunakan karena jumlah satelit yang diperlukan jauh lebih sedikit. Satu satelit geostasioner dapat menjangkau wilayah seluas Indonesia secara terus-menerus. Antena di bumi juga cukup diarahkan satu kali.</p>
    <p>Satelit orbit rendah bergerak sangat cepat dan mengelilingi bumi dalam waktu sekitar 90 menit. Dari satu tempat, satelit hanya terlihat selama beberapa menit. Karena itu, layanan ini memerlukan ratusan sampai ribuan satelit. Sambungan pengguna terus dipindahkan dari satu satelit ke satelit lain, mirip dengan handover di Bab 14.</p>
    <Figure number="27.3" caption="Perbandingan dua jenis satelit untuk internet.">
      <table className={css.table}>
        <thead><tr><th scope="col"></th><th scope="col">Geostasioner</th><th scope="col">Orbit rendah</th></tr></thead>
        <tbody>
          <tr><th scope="row">Letak di langit</th><td>Terlihat diam</td><td>Terus bergerak</td></tr>
          <tr><th scope="row">Jumlah satelit</th><td>Satu dapat cukup untuk satu negara</td><td>Ratusan atau lebih</td></tr>
          <tr><th scope="row">Latensi</th><td>Besar</td><td>Kecil</td></tr>
        </tbody>
      </table>
    </Figure>
  </>,
  batas: <>
    <p>Kapasitas satelit digunakan bersama oleh semua pengguna di wilayah yang dilayaninya. Jika penggunanya terlalu banyak, kecepatan setiap pengguna menurun. Karena itu, satelit lebih cocok untuk daerah yang penduduknya sedikit daripada untuk kota besar.</p>
    <p>Cuaca juga berpengaruh. Air hujan menyerap gelombang radio, terutama pada frekuensi tinggi. Gangguan ini disebut <i>rain fade</i>.<Citation id="rainFade" /> Di Indonesia yang sering mengalami hujan deras, sambungan dapat melambat atau terputus sementara sampai hujannya reda.</p>
    <p>Untuk jumlah data yang sama, biaya satelit juga jauh lebih besar daripada kabel. Satelit harus diluncurkan dengan roket dan tidak dapat diperbaiki dengan mudah. Hal ini menjelaskan mengapa kabel tetap digunakan untuk sebagian besar data internet.</p>
  </>,
  indonesia: <>
    <p>Indonesia sudah menggunakan satelit sejak Palapa pada 1976, seperti dijelaskan di Bab 4. Untuk internet, pemerintah meluncurkan satelit SATRIA-1 pada Juni 2023. Kapasitasnya 150 Gbps.<Citation id="satria" /> Satelit geostasioner ini terutama digunakan untuk sekolah, puskesmas, dan kantor pemerintah di daerah yang belum terjangkau kabel.</p>
    <p>Layanan satelit orbit rendah juga sudah tersedia. Pada Mei 2024, Starlink diuji coba di beberapa puskesmas, termasuk sebuah puskesmas di Kepulauan Aru, Maluku, yang sebelumnya tidak memiliki akses internet.<Citation id="starAru" /></p>
    <p>Satelit juga menjadi cadangan ketika kabel laut terputus. Kapasitasnya tidak cukup untuk menggantikan seluruh kabel, sehingga biasanya diutamakan untuk layanan yang penting, misalnya rumah sakit dan perbankan.</p>
  </>,
  kira: <>
    <Myth thought="Situs yang dibuka melalui satelit tersimpan di satelit itu.">Satelit umumnya hanya meneruskan data. Server tetap berada di bumi, sehingga data harus turun ke stasiun bumi dan melewati kabel.</Myth>
    <Myth thought="Satelit akan segera menggantikan kabel laut.">Kabel dapat membawa jauh lebih banyak data dengan biaya yang lebih rendah. Keduanya digunakan bersama sesuai dengan kebutuhan setiap tempat.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat satelit orbit rendah secara langsung. Lakukan di tempat yang aman dan ajak orang dewasa jika kamu masih anak-anak.</p>
    <ol className={css.steps}>
      <li>Pilih malam yang cerah, sekitar satu jam setelah matahari terbenam.</li>
      <li>Cari tempat yang tidak terlalu terang, lalu perhatikan langit selama 15 menit.</li>
      <li>Temukan titik cahaya yang bergerak lurus dan tidak berkedip.</li>
      <li>Hitung waktu yang diperlukan titik itu untuk melintasi langit.</li>
    </ol>
    <Reveal ask="Mengapa titik itu bergerak, sedangkan satelit geostasioner tidak?">Satelit orbit rendah mengelilingi bumi dalam waktu sekitar 90 menit, jauh lebih cepat daripada perputaran bumi. Satelit geostasioner bergerak seiring dengan perputaran bumi, sehingga terlihat diam. Letaknya juga terlalu jauh untuk dilihat tanpa alat bantu. Titik yang berkedip biasanya adalah pesawat.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah sekolah di pulau kecil menggunakan satelit geostasioner. Kegiatan mana yang paling terganggu oleh latensinya?" options={[
      { say: "Mengunduh buku pelajaran", why: "Setelah pengunduhan dimulai, data mengalir terus. Tambahan setengah detik di awal hampir tidak terasa." },
      { say: "Diskusi melalui panggilan video", right: true, why: "Setiap jawaban terdengar terlambat, sehingga orang sering berbicara bersamaan." },
    ]} />
    <Question ask="Mengapa layanan satelit orbit rendah memerlukan banyak satelit?" options={[
      { say: "Karena setiap satelit hanya terlihat sebentar dari satu tempat", right: true, why: "Satelit bergerak cepat. Agar sambungan tidak terputus, satelit lain harus sudah terlihat sebelum satelit pertama menghilang." },
      { say: "Karena satu satelit hanya dapat melayani satu rumah", why: "Satu satelit melayani banyak pengguna sekaligus. Pikirkan gerakannya di langit." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Satelit menghubungkan tempat yang sulit dijangkau kabel dengan stasiun bumi.</li>
      <li>Satelit geostasioner terlihat diam, tetapi latensinya besar karena letaknya jauh.</li>
      <li>Satelit orbit rendah memiliki latensi kecil, tetapi memerlukan banyak satelit.</li>
      <li>Hujan dan jumlah pengguna memengaruhi kecepatan internet satelit.</li>
    </ul>
    <p>Bagian kelima buku ini telah mengikuti paket melewati router, jaringan milik banyak perusahaan, dasar laut, dan angkasa. Bagian berikutnya membahas bagaimana perangkat di kedua ujung memastikan bahwa datanya diterima dengan lengkap.</p>
  </>,
  sumber: <>
    <p>Waktu di Gambar 27.2 dihitung dengan kecepatan cahaya di ruang hampa, yaitu 299.792 kilometer per detik.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["orbits", "starLatency", "rainFade", "satria", "starAru"] };
