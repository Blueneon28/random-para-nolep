import type { CSSProperties } from "react";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const TRIP = [[90, 20], [60, 50], [35, 75], [15, 95]] as const;
const Moving = () => <Figure number="14.1" caption="Kekuatan sinyal dua menara yang diterima HP saat Moci berada di dalam bus.">
  <Stages steps={[
    { next: "Bus berjalan", say: "HP terhubung ke menara A karena sinyalnya paling kuat." },
    { next: "Bus terus berjalan", say: "Sinyal menara A melemah. HP melaporkan kekuatan kedua sinyal kepada jaringan." },
    { next: "Bus menjauh", say: "Sinyal menara B sekarang lebih kuat. Jaringan memindahkan sambungan HP ke menara B." },
    { next: "Ulangi dari awal", say: "HP terhubung ke menara B. Panggilan dan pengiriman data tidak terputus." },
  ]} show={(at) => <dl className={css.bars}>
    {["A", "B"].map((name, i) => <div key={name}><dt>Menara {name}{(at < 2 ? 0 : 1) === i && " (terhubung)"}</dt><dd style={{ "--part": TRIP[at]![i]! / 100 } as CSSProperties}>{TRIP[at]![i]}%</dd></div>)}
  </dl>} />
</Figure>;

const body: Text["body"] = {
  sel: <>
    <p>Di luar rumah, HP menggunakan jaringan seluler. Jaringan ini terdiri dari banyak menara yang tersebar di seluruh wilayah. Setiap menara memiliki antena yang berkomunikasi dengan HP di sekitarnya melalui gelombang radio.</p>
    <p>Wilayah yang dilayani oleh satu antena atau sekelompok antena disebut sel. Dari kata inilah nama seluler berasal. Pembagian wilayah menjadi sel diperlukan karena frekuensi yang tersedia terbatas. Dengan sel yang kecil, frekuensi yang sama dapat digunakan kembali di tempat lain yang cukup jauh, sehingga lebih banyak orang dapat dilayani.</p>
    <p>Ukuran sel berbeda-beda. Di desa yang penduduknya sedikit, satu menara dapat melayani wilayah yang luas. Di pusat kota, jarak antarmenara jauh lebih dekat karena jumlah penggunanya lebih banyak.</p>
  </>,
  jalur: <>
    <p>Gelombang radio hanya digunakan antara HP dan menara. Dari menara, data dikirim melalui kabel serat optik atau sambungan radio khusus ke jaringan inti milik operator. Jaringan inti memeriksa pengguna, mengatur sambungan, dan menghubungkannya dengan internet.</p>
    <p>Jadi, saat dua HP yang berdekatan saling mengirim pesan, datanya tidak berpindah langsung dari satu HP ke HP lain. Data tersebut dikirim ke menara, diteruskan ke jaringan operator dan server aplikasi, lalu dikirim kembali ke HP penerima.</p>
  </>,
  pindah: <>
    <p>Saat kamu bepergian, HP terus bergerak dari satu sel ke sel lain. Agar sambungan tidak terputus, HP secara teratur mengukur kekuatan sinyal menara di sekitarnya. Jika menara lain memberikan sinyal yang lebih baik, sambungan dipindahkan ke menara itu. Perpindahan ini disebut <i>handover</i>.<Citation id="handover" /></p>
    <Moving />
    <p>Handover biasanya berlangsung begitu cepat sehingga tidak terasa. Namun, gangguan masih dapat terjadi, misalnya ketika menara tujuan sudah penuh atau ketika ada bagian jalan yang tidak terjangkau oleh menara mana pun.</p>
  </>,
  sim: <>
    <p>Berbeda dengan Wi-Fi di rumah, jaringan seluler tidak meminta kata sandi. Operator mengenali pelanggan melalui kartu SIM. Di dalam kartu ini tersimpan nomor pengenal pelanggan dan kunci rahasia yang juga diketahui oleh operator.</p>
    <p>Ketika HP dinyalakan, jaringan mengirim sebuah angka acak. SIM mengolah angka itu dengan kunci rahasianya, lalu HP mengirimkan hasilnya. Operator melakukan perhitungan yang sama dan membandingkan hasilnya. Jika cocok, HP diizinkan menggunakan jaringan. Dengan cara ini, kunci rahasia tidak pernah dikirim melalui udara.</p>
    <p>eSIM bekerja dengan prinsip yang sama. Perbedaannya, data pelanggan disimpan di dalam chip yang sudah terpasang di HP, sehingga tidak diperlukan kartu terpisah.</p>
  </>,
  generasi: <>
    <p>Huruf G pada 4G dan 5G berarti generasi. Setiap generasi menggunakan cara pengiriman data yang lebih baik daripada generasi sebelumnya. Sasaran kemampuan 4G dan 5G ditetapkan secara internasional oleh ITU dan dapat dilihat di Gambar 14.2.</p>
    <Figure number="14.2" caption="Sasaran kemampuan menurut ITU. Nilai ini dicapai dalam kondisi terbaik.">
      <table className={css.table}>
        <thead><tr><th scope="col"></th><th scope="col">4G</th><th scope="col">5G</th></tr></thead>
        <tbody>
          <tr><th scope="row">Kecepatan puncak</th><td>1 Gbps</td><td>20 Gbps</td></tr>
          <tr><th scope="row">Latensi antara HP dan menara</th><td>10 milidetik</td><td>1 milidetik</td></tr>
          <tr><th scope="row">Perangkat per kilometer persegi</th><td>100.000</td><td>1.000.000</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Kecepatan puncak bukan kecepatan yang diperoleh setiap orang. Kapasitas menara dibagi oleh semua pengguna di dalam sel, dan sinyal melemah karena jarak. Untuk wilayah yang luas, sasaran 5G bagi setiap pengguna adalah 100 Mbps, jauh di bawah kecepatan puncaknya.<Citation id="imt" /></p>
    <p>Sebagian jaringan 5G menggunakan frekuensi yang lebih tinggi agar kapasitasnya lebih besar. Akibatnya, jangkauannya lebih pendek dan dibutuhkan lebih banyak menara. Karena itu, 5G umumnya tersedia lebih dulu di kota besar.</p>
  </>,
  ramai: <>
    <p>Di konser atau stadion, tanda sinyal di HP dapat terlihat penuh, tetapi pesan sulit terkirim. Hal ini terjadi karena ribuan orang menggunakan menara yang sama. Tanda sinyal hanya menunjukkan kekuatan gelombang, bukan sisa kapasitasnya.</p>
    <p>Untuk acara besar, operator sering menambahkan menara sementara yang dapat dipindahkan. Tambahan menara ini membagi wilayah menjadi sel yang lebih kecil, sehingga setiap menara melayani lebih sedikit orang.</p>
  </>,
  kira: <>
    <Myth thought="5G menggunakan jenis radiasi baru yang berbahaya.">5G menggunakan gelombang radio, sama seperti generasi sebelumnya dan Wi-Fi. Energi gelombang radio dari HP terlalu rendah untuk merusak DNA.<Citation id="health" /></Myth>
    <Myth thought="5G selalu lebih cepat daripada 4G.">Kecepatannya bergantung pada jarak ke menara, frekuensi yang digunakan, dan jumlah pengguna. 4G di tempat yang sepi dapat lebih cepat daripada 5G di tempat yang ramai.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat membandingkan kecepatan jaringan seluler pada waktu yang berbeda.</p>
    <ol className={css.steps}>
      <li>Matikan Wi-Fi, lalu catat tanda jaringan yang muncul, misalnya 4G atau 5G.</li>
      <li>Jalankan tes kecepatan internet pada pagi hari dan catat hasilnya. Tes ini menggunakan kuota, jadi satu kali saja sudah cukup.</li>
      <li>Ulangi di tempat yang sama pada malam hari, ketika lebih banyak orang menggunakan internet.</li>
    </ol>
    <Reveal ask="Jika hasilnya berbeda padahal tempatnya sama, apa kemungkinan penyebabnya?">Jumlah pengguna di sel yang sama mungkin berbeda. Ketika lebih banyak orang aktif, kapasitas menara dibagi kepada lebih banyak pengguna.</Reveal>
  </>,
  cek: <>
    <Question ask="Mengapa jarak antarmenara di pusat kota lebih dekat daripada di desa?" options={[
      { say: "Agar lebih banyak pengguna dapat dilayani", right: true, why: "Sel yang lebih kecil memungkinkan frekuensi yang sama digunakan kembali, dan setiap menara melayani lebih sedikit orang." },
      { say: "Karena gelombang radio lebih lambat di kota", why: "Kecepatan gelombang radio tidak berbeda. Pikirkan jumlah orang yang menggunakan setiap menara." },
    ]} />
    <Question ask="Tanda sinyal di HP penuh, tetapi video tidak dapat diputar di tengah konser. Apa penyebab yang paling mungkin?" options={[
      { say: "Kapasitas menara sedang penuh", right: true, why: "Sinyalnya memang kuat, tetapi harus dibagi dengan ribuan pengguna lain." },
      { say: "HP terlalu jauh dari menara", why: "Jika terlalu jauh, tanda sinyalnya akan melemah. Pada kasus ini, tanda sinyalnya penuh." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Jaringan seluler membagi wilayah menjadi sel yang dilayani oleh menara.</li>
      <li>Handover memindahkan sambungan HP dari satu menara ke menara lain.</li>
      <li>Kartu SIM digunakan untuk mengenali pelanggan tanpa mengirim kunci rahasianya.</li>
      <li>Kapasitas satu menara dibagi oleh semua pengguna di dalam selnya.</li>
    </ul>
    <p>Baik melalui router di rumah maupun menara seluler, data akhirnya sampai di jaringan penyedia internet. Bab berikutnya membahas apa yang dilakukan oleh penyedia tersebut.</p>
  </>,
  sumber: <>
    <p>Persentase sinyal pada Gambar 14.1 hanya contoh untuk menunjukkan perubahannya. HP yang sebenarnya menggunakan satuan lain.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["handover", "imt", "health"] };
