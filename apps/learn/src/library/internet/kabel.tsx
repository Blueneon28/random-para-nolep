import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Pulses } from "./Drawings";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const LETTERS = [["M", "01001101"], ["o", "01101111"], ["c", "01100011"], ["i", "01101001"]] as const;

const body: Text["body"] = {
  sinyal: <>
    <p>Kabel tidak dapat membawa angka 0 dan 1 secara langsung. Bit harus diubah terlebih dahulu menjadi sesuatu yang dapat bergerak di dalam kabel, misalnya perubahan tegangan listrik atau cahaya. Perubahan yang membawa informasi ini disebut <b>sinyal</b>.</p>
    <p>Cara yang paling sederhana adalah menggunakan dua tingkat: sinyal tinggi untuk 1 dan sinyal rendah untuk 0. Pengirim dan penerima menyepakati lamanya setiap bit. Penerima kemudian memeriksa sinyal secara teratur dan mencatat apakah sinyalnya tinggi atau rendah.</p>
    <Figure number="9.1" caption="Sinyal untuk setiap huruf pada kata “Moci”, menggunakan nomor huruf dari Bab 6.">
      <Pick label="Huruf" options={LETTERS.map(([letter, bits]) => ({ name: letter, show: <Pulses bits={bits} /> }))} />
    </Figure>
    <p>Pada kenyataannya, kabel modern menggunakan cara yang lebih rumit agar satu perubahan sinyal dapat membawa beberapa bit sekaligus. Namun, prinsip dasarnya sama dengan Gambar 9.1.</p>
  </>,
  tembaga: <>
    <p>Kabel tembaga membawa sinyal dalam bentuk listrik. Kabel ini banyak digunakan di dalam rumah dan kantor, misalnya untuk menghubungkan komputer dengan router. Kabel jaringan yang umum disebut kabel Ethernet atau kabel LAN.</p>
    <p>Di dalam kabel Ethernet terdapat delapan kawat kecil yang disusun menjadi empat pasang. Kedua kawat dalam setiap pasang dipilin satu sama lain. Pilinan ini mengurangi gangguan dari kabel lain dan dari peralatan listrik di sekitarnya.</p>
    <p>Sinyal listrik melemah selama melewati tembaga. Semakin jauh jaraknya, semakin sulit penerima membedakan sinyal tinggi dan sinyal rendah. Karena itu, panjang kabel jaringan dibatasi. Salah satu jenis Ethernet cepat, misalnya, dirancang untuk jarak sampai 100 meter.<Citation id="copper" /></p>
  </>,
  serat: <>
    <p>Untuk jarak yang lebih jauh, digunakan kabel serat optik. Kabel ini membawa data dalam bentuk cahaya melalui serat kaca yang sangat tipis. Sebuah laser kecil di ujung kabel mengirimkan cahaya, dan alat di ujung lainnya mengubah cahaya itu kembali menjadi sinyal listrik.</p>
    <p>Serat optik terdiri dari dua lapisan kaca, yaitu inti di bagian tengah dan selubung di sekelilingnya. Cahaya bergerak di dalam inti. Ketika mencapai batas antara inti dan selubung, cahaya dipantulkan kembali ke dalam. Peristiwa ini disebut pemantulan sempurna, dan membuat cahaya tetap berada di dalam serat meskipun kabelnya membelok.<Citation id="guide" /></p>
    <p>Cahaya yang digunakan biasanya adalah inframerah, yang tidak dapat dilihat oleh mata manusia. Inframerah dipilih karena melemah lebih sedikit di dalam kaca dibandingkan cahaya tampak.</p>
    <Figure number="9.2" caption="Perbandingan kabel tembaga dan serat optik.">
      <table className={css.table}>
        <thead><tr><th scope="col"></th><th scope="col">Tembaga</th><th scope="col">Serat optik</th></tr></thead>
        <tbody>
          <tr><th scope="row">Bentuk sinyal</th><td>Listrik</td><td>Cahaya</td></tr>
          <tr><th scope="row">Jarak</th><td>Umumnya sampai 100 meter</td><td>Puluhan kilometer atau lebih</td></tr>
          <tr><th scope="row">Gangguan listrik</th><td>Dapat terpengaruh</td><td>Tidak terpengaruh</td></tr>
          <tr><th scope="row">Penggunaan</th><td>Di dalam rumah dan gedung</td><td>Antarkota, antarpulau, dan ke rumah</td></tr>
        </tbody>
      </table>
    </Figure>
  </>,
  jauh: <>
    <p>Cahaya di dalam serat optik juga melemah, tetapi jauh lebih sedikit daripada sinyal listrik di dalam tembaga. Kabel laut dapat mencapai ribuan kilometer, sehingga cahayanya tetap perlu diperkuat. Alat penguat dipasang di sepanjang kabel, biasanya sekitar setiap 70 kilometer.<Citation id="repeater" /></p>
    <p>Kapasitas serat optik sangat besar karena satu serat dapat membawa beberapa cahaya yang berbeda secara bersamaan. Perbedaannya mirip dengan perbedaan warna, meskipun cahaya ini tidak terlihat oleh mata. Setiap cahaya membawa datanya sendiri, lalu dipisahkan kembali di ujung kabel. Dengan cara ini, kapasitas kabel dapat ditambah dengan mengganti alat di kedua ujungnya, tanpa memasang kabel baru.</p>
  </>,
  rumah: <>
    <p>Sambungan internet di rumah biasanya menggunakan kedua jenis kabel tersebut. Kabel serat optik dari ISP masuk ke rumah dan dihubungkan ke sebuah alat yang sering disebut modem atau ONT. Alat ini mengubah cahaya menjadi sinyal listrik.</p>
    <p>Dari alat tersebut, data diteruskan ke router melalui kabel tembaga, kemudian ke HP melalui Wi-Fi. Pada banyak rumah, modem dan router digabungkan dalam satu kotak.</p>
    <p>Saat Moci mengirim foto, urutannya terbalik. Data keluar dari HP sebagai gelombang radio, diubah menjadi sinyal listrik di router, lalu menjadi cahaya di modem. Bentuk sinyalnya berubah, tetapi rangkaian bit yang dibawanya tetap sama.</p>
  </>,
  kira: <>
    <Myth thought="Data di serat optik bergerak secepat cahaya di ruang hampa.">Cahaya bergerak lebih lambat di dalam kaca, yaitu sekitar 200.000 kilometer per detik,<Citation id="fibre" /> atau kira-kira dua pertiga dari kecepatannya di ruang hampa.</Myth>
    <Myth thought="Serat optik lebih cepat karena cahaya bergerak lebih cepat daripada listrik.">Kecepatan sinyal pada kedua jenis kabel tidak jauh berbeda. Keunggulan serat optik adalah dapat membawa lebih banyak bit setiap detik dan menjangkau jarak yang lebih jauh.</Myth>
  </>,
  coba: <>
    <p>Percobaan ini dilakukan dengan mengamati saja. Jangan mencabut kabel, dan jangan melihat langsung ke ujung kabel serat optik karena cahayanya tidak terlihat tetapi dapat berbahaya bagi mata.</p>
    <ol className={css.steps}>
      <li>Cari router atau modem di rumah, sekolah, atau warnet.</li>
      <li>Cari kabel Ethernet yang terhubung ke alat itu. Kabel ini biasanya lebih tebal dan memiliki colokan bening berbentuk kotak.</li>
      <li>Cari kabel serat optik. Kabel ini biasanya lebih tipis dan memiliki colokan kecil berwarna hijau atau biru.</li>
    </ol>
    <Reveal ask="Jika alat itu memiliki kabel serat optik dan kabel Ethernet, apa kemungkinan fungsi masing-masing?">Kabel serat optik kemungkinan berasal dari ISP dan membawa data dari luar. Kabel Ethernet kemungkinan menghubungkan alat itu dengan router lain atau dengan komputer.</Reveal>
  </>,
  cek: <>
    <Question ask="Dua gedung yang berjarak 2 kilometer akan dihubungkan dengan kabel. Jenis kabel apa yang lebih tepat?" options={[
      { say: "Serat optik", right: true, why: "Jarak 2 kilometer terlalu jauh untuk kabel Ethernet tembaga, tetapi mudah dijangkau oleh serat optik." },
      { say: "Ethernet tembaga", why: "Perhatikan baris jarak di Gambar 9.2. Sampai berapa meter kabel tembaga umumnya digunakan?" },
    ]} />
    <Question ask="Mengapa cahaya tidak keluar dari serat optik yang membelok?" options={[
      { say: "Karena bagian luar kabel berwarna hitam", why: "Cahaya sudah ditahan sebelum mencapai pelindung luar. Ada lapisan kaca di sekeliling inti." },
      { say: "Karena dipantulkan di batas inti dan selubung", right: true, why: "Pemantulan sempurna mengembalikan cahaya ke dalam inti sehingga cahaya tetap mengikuti arah serat." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Bit dibawa oleh sinyal, misalnya perubahan tegangan listrik atau cahaya.</li>
      <li>Kabel tembaga membawa sinyal listrik dan cocok untuk jarak pendek.</li>
      <li>Serat optik membawa cahaya dan dapat digunakan untuk jarak yang jauh.</li>
      <li>Sinyal melemah selama perjalanan, sehingga kabel laut membutuhkan alat penguat.</li>
    </ul>
    <p>HP Moci tidak dihubungkan dengan kabel apa pun. Bab berikutnya menjelaskan bagaimana data dikirim melalui udara.</p>
  </>,
  sumber: <>
    <p>Gambar 9.1 menunjukkan cara yang paling sederhana. Ethernet yang sebenarnya menggunakan pengodean yang berbeda.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["copper", "guide", "repeater", "fibre"] };
