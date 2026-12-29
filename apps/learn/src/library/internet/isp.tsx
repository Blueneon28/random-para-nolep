import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const WAY: [name: string, does: string][] = [
  ["Rumah pelanggan", "ONT dan router mengirim data ke kabel di depan rumah."],
  ["Kotak pembagi", "Menggabungkan kabel dari beberapa rumah menjadi satu kabel."],
  ["Kantor ISP di daerah", "Mengumpulkan data dari ribuan pelanggan."],
  ["Jaringan utama ISP", "Menghubungkan kota-kota dengan kabel berkapasitas besar."],
  ["Jaringan lain", "Menerima data untuk tujuan di luar jaringan ISP."],
];
const Homes = ({ active, share, say }: { active: number; share: string; say: string }) => <>
  <div className={css.homes} aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} data-own={i < active} />)}</div>
  <p className={css.big}>{share} Mbps</p><p>{say}</p>
</>;

const body: Text["body"] = {
  peran: <>
    <p><Lookup word="ISP" /> adalah perusahaan yang menghubungkan rumah, kantor, dan sekolah dengan internet. ISP adalah singkatan dari <i>Internet Service Provider</i>, atau penyelenggara jasa internet. Operator seluler juga menjalankan tugas ini untuk pelanggan HP.</p>
    <p>ISP menyediakan tiga hal utama. Pertama, sambungan dari rumah pelanggan ke jaringannya, misalnya melalui kabel serat optik. Kedua, alamat IP yang digunakan pelanggan di internet. Ketiga, sambungan dari jaringan ISP ke jaringan lain di seluruh dunia.</p>
  </>,
  jalur: <>
    <p>Data dari rumah tidak langsung menuju internet. Data itu melewati beberapa bagian jaringan ISP, dari kabel kecil di depan rumah sampai kabel berkapasitas besar antarkota. Urutannya ditunjukkan di Gambar 15.1.</p>
    <Figure number="15.1" caption="Jalur data dari rumah pelanggan sampai ke jaringan lain.">
      <ol className={css.route}>{WAY.map(([name, does]) => <li key={name}><b>{name}</b><span>{does}</span></li>)}</ol>
    </Figure>
    <p>Bagian yang paling dekat dengan pelanggan sering menjadi bagian yang paling mahal dibangun, karena kabel harus dipasang sampai ke setiap rumah. Hal ini menjelaskan mengapa pilihan ISP di daerah yang jarang penduduknya lebih sedikit.</p>
  </>,
  hubungan: <>
    <p>Tidak ada ISP yang memiliki kabel ke semua tempat di dunia. Untuk mencapai jaringan lain, ISP menggunakan dua cara. Cara pertama adalah membayar jaringan yang lebih besar untuk mengantarkan datanya. Layanan ini disebut transit.</p>
    <p>Cara kedua adalah bertukar data secara langsung dengan jaringan lain yang setara. Cara ini disebut <i>peering</i>. Pertukaran biasanya dilakukan di lokasi yang menjadi titik temu banyak jaringan. Biayanya lebih murah dan jalurnya lebih pendek.<Citation id="peering" /></p>
    <p>Di Indonesia, salah satu tempat pertukaran itu adalah IIX, yang dikelola oleh asosiasi penyelenggara jasa internet, APJII. Dengan adanya IIX, data dari pelanggan satu ISP ke pelanggan ISP lain di Indonesia tidak perlu dikirim ke luar negeri terlebih dahulu.<Citation id="iix" /> Cara kerjanya dibahas lebih lanjut di Bab 25.</p>
  </>,
  alamat: <>
    <p>ISP tidak dapat membuat alamat IP sendiri, karena setiap alamat di internet harus berbeda. Pembagiannya diatur secara bertingkat.<Citation id="registries" /> Lembaga dunia bernama IANA membagikan kelompok alamat kepada lembaga di setiap wilayah. Untuk Asia Pasifik, lembaganya adalah APNIC.<Citation id="apnic" /> Di Indonesia, pembagian alamat dilakukan oleh IDNIC, kemudian ISP membagikannya kepada pelanggan.</p>
    <p>Kebanyakan pelanggan rumah mendapat alamat yang dapat berubah sewaktu-waktu. Perubahan ini tidak menjadi masalah untuk membuka situs atau menonton video. Pelanggan yang menjalankan server biasanya meminta alamat yang tetap agar selalu dapat ditemukan.</p>
  </>,
  paket: <>
    <p>Kecepatan pada iklan ISP biasanya ditulis dengan kata “sampai dengan”. Artinya, angka itu adalah kecepatan tertinggi, bukan kecepatan yang dijamin setiap saat. Salah satu penyebabnya adalah penggunaan kabel secara bersama-sama.</p>
    <Figure number="15.2" caption="Pembagian satu kabel serat optik berkapasitas sekitar 2.488 Mbps untuk 32 rumah. Pilih jumlah rumah yang mengunduh dengan kecepatan penuh pada saat yang sama.">
      <Pick label="Rumah yang aktif" options={[
        { name: "4 rumah", show: <Homes active={4} share="622" say="Setiap rumah dapat menggunakan jauh lebih banyak daripada kecepatan paket pada umumnya." /> },
        { name: "16 rumah", show: <Homes active={16} share="155" say="Kapasitas untuk setiap rumah masih cukup besar." /> },
        { name: "32 rumah", show: <Homes active={32} share="78" say="Pelanggan dengan paket 100 Mbps tidak akan mendapat kecepatan penuh." /> },
      ]} />
    </Figure>
    <p>Pada kenyataannya, jarang sekali semua rumah mengunduh dengan kecepatan penuh pada saat yang sama. Karena itu, ISP dapat menjual kecepatan yang jumlahnya lebih besar daripada kapasitas kabelnya. Cara ini wajar selama jumlah pelanggannya tidak berlebihan. Jika terlalu banyak, internet menjadi lambat pada malam hari, ketika sebagian besar pelanggan sedang aktif.</p>
    <p>Sebagian paket juga memiliki batas pemakaian wajar, atau FUP. Setelah pemakaian mencapai jumlah tertentu, kecepatannya diturunkan. Batas ini biasanya tertulis di bagian ketentuan, sehingga perlu dibaca sebelum berlangganan.</p>
  </>,
  lihat: <>
    <p>Karena semua data melewati jaringannya, ISP dapat mengetahui sebagian kegiatan pelanggan. ISP dapat melihat alamat IP yang dihubungi, waktunya, dan jumlah datanya. Nama situs yang dibuka juga sering terlihat, misalnya jika pertanyaan DNS dikirim tanpa enkripsi.<Citation id="dnsSeen" /></p>
    <p>Namun, isi halaman yang menggunakan HTTPS tidak dapat dibaca oleh ISP. ISP dapat mengetahui bahwa seorang pelanggan menghubungi situs bank, tetapi tidak dapat melihat saldo atau kata sandinya.</p>
  </>,
  kira: <>
    <Myth thought="ISP dapat membaca semua pesan yang dikirim pelanggannya.">Pesan yang dienkripsi tidak dapat dibaca oleh ISP. Yang dapat dilihat adalah alamat tujuan, waktu, dan jumlah datanya.</Myth>
    <Myth thought="Paket yang lebih cepat selalu membuat situs lebih cepat terbuka.">Setelah kecepatannya cukup, waktu membuka situs lebih banyak ditentukan oleh latensi dan kecepatan server. Paket yang lebih cepat terutama terasa saat mengunduh file besar atau ketika banyak orang menggunakannya bersamaan.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat jaringan yang sedang kamu gunakan dari sudut pandang sebuah situs.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu cari “alamat IP saya” di browser dan buka salah satu situs yang menampilkannya.</li>
      <li>Catat nama ISP dan alamat IP yang muncul. Jangan membagikan alamat itu kepada orang lain.</li>
      <li>Matikan Wi-Fi, gunakan data seluler, lalu muat ulang halaman itu.</li>
    </ol>
    <Reveal ask="Mengapa nama ISP dan alamatnya berubah, dan mengapa alamatnya berbeda dengan alamat di pengaturan HP?">Data sekarang keluar melalui jaringan perusahaan yang berbeda, sehingga alamatnya juga berbeda. Alamat di pengaturan HP hanya berlaku di dalam jaringan setempat, sedangkan situs melihat alamat yang digunakan router atau operator di internet. Penjelasannya ada di Bab 19.</Reveal>
  </>,
  cek: <>
    <Question ask="Dua orang di Jakarta menggunakan ISP yang berbeda. Kedua ISP bertukar data di IIX. Apa keuntungannya bagi mereka?" options={[
      { say: "Datanya tidak perlu melalui luar negeri", right: true, why: "Kedua jaringan terhubung di dalam negeri, sehingga jalurnya lebih pendek dan biayanya lebih rendah." },
      { say: "Keduanya menjadi pelanggan ISP yang sama", why: "Pertukaran data tidak menggabungkan kedua perusahaan. Jaringannya tetap terpisah, tetapi saling terhubung." },
    ]} />
    <Question ask="Internet di rumah selalu lambat pada malam hari, tetapi cepat pada pagi hari. Router dan jumlah penggunanya tidak berubah. Apa penyebab yang paling mungkin?" options={[
      { say: "Kabel di dalam rumah rusak", why: "Kabel yang rusak akan mengganggu sepanjang hari, tidak hanya pada malam hari." },
      { say: "Banyak pelanggan lain sedang aktif", right: true, why: "Kapasitas jaringan ISP dibagi, dan pemakaian biasanya paling tinggi pada malam hari." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>ISP menghubungkan pelanggan dengan internet dan memberikan alamat IP.</li>
      <li>ISP mencapai jaringan lain melalui transit dan peering.</li>
      <li>Alamat IP dibagikan secara bertingkat, dari IANA sampai ke pelanggan.</li>
      <li>Kecepatan paket adalah kecepatan tertinggi, karena kapasitas jaringan digunakan bersama.</li>
      <li>ISP dapat melihat alamat yang dihubungi, tetapi tidak dapat membaca isi data yang dienkripsi.</li>
    </ul>
    <p>Bagian ketiga buku ini telah mengikuti data Moci dari HP sampai ke jaringan ISP. Bagian berikutnya membahas cara data menemukan tujuannya, dimulai dari alamat IP.</p>
  </>,
  sumber: <>
    <p>Pembagian pada Gambar 15.2 dihitung dengan membagi rata kapasitas kabel. Jaringan ISP yang sebenarnya dapat memiliki jumlah rumah dan kapasitas yang berbeda.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["peering", "iix", "registries", "apnic", "dnsSeen"] };
