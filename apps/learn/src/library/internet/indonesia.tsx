import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Years } from "./Kit";
import css from "./Kit.module.css";

const Speeds = () => <Figure number="4.1" caption="Waktu untuk mengirim foto berukuran 3 MB dengan tiga kecepatan sambungan yang berbeda.">
  <Pick label="Jenis sambungan" options={[
    { name: <>Modem telepon</>, show: <><p className={css.big}>11 menit 54 detik</p><p>Kecepatan paling tinggi 33.600 bit per detik.</p></> },
    { name: <>IPTEKNET, 1994</>, show: <><p className={css.big}>6 menit 15 detik</p><p>Kecepatan 64.000 bit per detik, dan sambungannya digunakan bersama.</p></> },
    { name: <>Contoh saat ini</>, show: <><p className={css.big}>1,2 detik</p><p>Kecepatan 20 juta bit per detik. Kecepatan di tempatmu mungkin berbeda.</p></> },
  ]} />
</Figure>;

const body: Text["body"] = {
  pulau: <>
    <p>Pada 2024, tercatat ada 17.380 pulau di Indonesia yang sudah memiliki nama dan koordinat.<Citation id="islands" /> Kondisi ini membuat pembangunan jaringan komunikasi lebih sulit dibandingkan di negara yang seluruh wilayahnya berada di satu daratan. Kabel tidak cukup dipasang di sepanjang jalan, tetapi juga harus melewati laut.</p>
    <p>Ada dua cara utama untuk menghubungkan pulau-pulau yang berjauhan, yaitu menggunakan satelit dan menggunakan kabel laut. Indonesia menggunakan keduanya. Bab ini membahas perkembangan tersebut, mulai dari masa sebelum internet hadir.</p>
  </>,
  langit: <>
    <p>Pada 8 Juli 1976, satelit Palapa milik Indonesia diluncurkan dari Amerika Serikat. Satelit ini dapat membawa 4.000 sambungan telepon atau 12 saluran televisi.<Citation id="palapa" /></p>
    <p>Satelit menerima sinyal dari sebuah stasiun di darat, lalu memancarkannya ke stasiun lain. Dengan cara ini, dua pulau yang berjauhan dapat saling terhubung tanpa kabel di antara keduanya. Saat itu Palapa belum digunakan untuk internet, tetapi satelit tersebut menunjukkan bahwa wilayah Indonesia yang luas dapat dihubungkan dalam satu jaringan komunikasi.</p>
  </>,
  kampus: <>
    <p>Internet di Indonesia mula-mula digunakan di kampus dan lembaga penelitian. Pada 1980-an, komputer di Universitas Indonesia sudah dapat bertukar email dengan luar negeri. Namun, sambungannya tidak aktif sepanjang waktu. Email dikumpulkan terlebih dahulu, kemudian dikirim sekaligus melalui saluran telepon.</p>
    <p>Sekitar 1992, beberapa kampus dan lembaga di Jakarta, Depok, Bogor, dan Bandung mulai terhubung melalui radio. Pada 1993, sebuah jaringan bernama IPTEKNET melakukan uji coba sambungan ke Jerman. Pada tahun yang sama, nama domain dengan akhiran <b>.id</b> mulai digunakan.<Citation id="campus" /></p>
    <p>Pada 7 Juni 1994, sambungan internet IPTEKNET diuji dari Amerika Serikat dan berhasil memberikan jawaban dalam waktu sekitar 750 milidetik. Kecepatan sambungannya adalah 64 kilobit per detik.<Citation id="ping" /></p>
  </>,
  kapan: <>
    <p>Beberapa sumber menyebutkan tahun yang berbeda untuk awal masuknya internet ke Indonesia, misalnya 1983, 1993, dan 1994. Perbedaan ini terjadi karena setiap sumber menggunakan peristiwa yang berbeda sebagai patokan.</p>
    <p>Pertukaran email dengan luar negeri sudah dilakukan pada 1980-an. Sebuah catatan sejarah internet memasukkan Indonesia ke dalam daftar negara yang terhubung pada 1993.<Citation id="arrived" /> Sementara itu, layanan internet untuk masyarakat umum baru tersedia setelah ada perusahaan yang menjualnya. Jadi, sebelum membandingkan tahun dari dua sumber, periksa terlebih dahulu peristiwa apa yang dimaksud oleh masing-masing sumber.</p>
  </>,
  warnet: <>
    <p>Indonet didirikan pada 1994 dan menyatakan diri sebagai <Lookup word="ISP" /> komersial pertama di Indonesia.<Citation id="indonet" /> Setelah itu muncul perusahaan lain, seperti RADnet dan CBN. Dengan adanya ISP, masyarakat umum dapat berlangganan internet.</p>
    <p>Pada masa itu, sambungan internet di rumah menggunakan kabel telepon dan sebuah alat bernama modem. Modem mengubah data menjadi sinyal suara agar dapat dikirim melalui saluran telepon. Modem dengan standar akhir 1990-an memiliki kecepatan pengiriman paling tinggi 33.600 bit per detik.<Citation id="modem" /> Selama modem digunakan, telepon rumah tidak dapat dipakai untuk menelepon.</p>
    <p>Harga komputer dan biaya internet saat itu masih mahal bagi banyak orang. Karena itu, banyak orang menggunakan internet di warung internet, atau warnet, dengan membayar berdasarkan lama pemakaian.</p>
    <Speeds />
    <p>Gambar 4.1 menunjukkan perbedaan kecepatan pada masa itu dan contoh kecepatan saat ini. Karena sambungannya lambat, halaman web pada 1990-an lebih banyak berisi tulisan dan gambar berukuran kecil.</p>
  </>,
  laut: <>
    <p>Satelit dapat menjangkau daerah yang jauh, tetapi kapasitasnya terbatas jika digunakan oleh banyak orang sekaligus. Untuk mengirim data dalam jumlah besar, diperlukan kabel serat optik. Di negara kepulauan, sebagian kabel itu harus dipasang di dasar laut.</p>
    <p>Salah satu proyek pembangunan jaringan serat optik di Indonesia adalah Palapa Ring, yang terdiri dari bagian barat, tengah, dan timur. Proyek ini diresmikan pada 14 Oktober 2019. Saat peresmian, pemerintah menyatakan bahwa 514 kabupaten dan kota sudah terhubung.<Citation id="ring" /></p>
    <p>Jaringan utama yang sudah sampai di sebuah kabupaten belum tentu menjangkau semua desa dan rumah di dalamnya. Masih diperlukan menara seluler, kabel tambahan, dan ISP yang menyediakan layanan di daerah tersebut.</p>
    <Figure number="4.2" caption="Peristiwa penting dalam perkembangan internet di Indonesia yang dibahas di bab ini.">
      <Years rows={[
        ["1976", "Satelit Palapa diluncurkan."],
        ["1993", "IPTEKNET melakukan uji coba, dan domain .id mulai digunakan."],
        ["1994", "Sambungan IPTEKNET diuji dari Amerika Serikat, dan ISP komersial mulai muncul."],
        ["2019", "Palapa Ring diresmikan."],
        ["2026", "Pengguna internet diperkirakan mencapai 235 juta orang."],
      ]} />
    </Figure>
  </>,
  sekarang: <>
    <p>Berdasarkan survei pada 2026, sekitar 235 juta orang di Indonesia menggunakan internet, atau 81,7% dari jumlah penduduk.<Citation id="users" /> Artinya, masih ada sekitar 52 juta orang yang belum menggunakan internet, atau lebih dari satu di antara setiap enam orang.</p>
    <p>Kualitas sambungan juga belum merata. Pengguna di kota besar umumnya memiliki lebih banyak pilihan layanan daripada pengguna di daerah terpencil. Karena itu, pembangunan jaringan di Indonesia masih terus berlanjut.</p>
  </>,
  kira: <>
    <Myth thought="Situs dengan akhiran .id pasti berada di Indonesia.">Akhiran .id adalah bagian dari nama domain dan dikelola oleh lembaga bernama PANDI.<Citation id="registry" /> Server situs tersebut dapat berada di negara mana pun.</Myth>
    <Myth thought="Internet di Indonesia terutama menggunakan satelit.">Satelit penting untuk daerah yang sulit dijangkau kabel. Namun, seperti dijelaskan di Bab 1, hampir semua data antarnegara dikirim melalui kabel laut.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat menghitung waktu yang dibutuhkan HP-mu untuk mengirim foto berukuran 3 MB, atau 24 juta bit.</p>
    <ol className={css.steps}>
      <li>Cari “tes kecepatan internet” di browser, lalu jalankan salah satu tes yang tersedia. Sebaiknya gunakan Wi-Fi karena tes ini dapat menghabiskan kuota.</li>
      <li>Catat angka <i>upload</i> yang muncul. Satuannya biasanya Mbps, dan 1 Mbps berarti satu juta bit per detik.</li>
      <li>Bagi angka 24 dengan hasil upload tersebut. Hasilnya adalah waktu pengiriman dalam detik.</li>
    </ol>
    <Reveal ask="Mengapa perhitungan ini menggunakan angka upload, bukan download?">Upload adalah kecepatan mengirim data dari HP ke internet, sedangkan download adalah kecepatan menerima data. Mengirim foto termasuk upload.</Reveal>
  </>,
  cek: <>
    <Question ask="Satu buku menyebutkan bahwa internet masuk ke Indonesia pada 1993, sedangkan buku lain menyebutkan 1994. Apa yang sebaiknya diperiksa terlebih dahulu?" options={[
      { say: "Tahun terbit kedua buku", why: "Buku yang lebih baru belum tentu lebih tepat. Perbedaannya dapat berasal dari peristiwa yang dijadikan patokan." },
      { say: "Peristiwa yang dijadikan patokan", right: true, why: "Uji coba sambungan dan berdirinya ISP adalah dua peristiwa yang berbeda, sehingga kedua tahun itu dapat sama-sama benar." },
    ]} />
    <Question ask="Alamat situs sebuah toko berakhiran .id. Apakah server situs itu pasti berada di Indonesia?" options={[
      { say: "Belum tentu", right: true, why: "Akhiran .id menunjukkan nama domain, bukan lokasi server." },
      { say: "Pasti", why: "Perhatikan kembali bagian “Kesalahpahaman yang umum”. Apa yang ditunjukkan oleh akhiran .id?" },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Wilayah Indonesia yang terdiri dari banyak pulau dihubungkan dengan satelit dan kabel laut.</li>
      <li>Internet mula-mula digunakan di kampus dan lembaga penelitian, lalu tersedia untuk umum melalui ISP sejak 1994.</li>
      <li>Tahun awal internet di Indonesia berbeda-beda karena setiap sumber menggunakan patokan yang berbeda.</li>
      <li>Palapa Ring memperluas jaringan serat optik sampai ke tingkat kabupaten dan kota.</li>
      <li>Akhiran .id adalah bagian dari nama domain dan tidak menunjukkan lokasi server.</li>
    </ul>
    <p>Dari kabel telepon sampai serat optik, teknologi jaringan terus berubah, tetapi layanan seperti web dan email tetap dapat digunakan. Bab berikutnya menjelaskan bagaimana hal itu dimungkinkan.</p>
  </>,
  sumber: <>
    <p>Sebagian sejarah awal internet di Indonesia berasal dari catatan pelakunya, dan tanggal dalam beberapa sumber tidak selalu sama. Waktu pada Gambar 4.1 dihitung berdasarkan kecepatan tertinggi, sehingga waktu yang sebenarnya dapat lebih lama.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["islands", "palapa", "campus", "ping", "arrived", "indonet", "modem", "ring", "users", "registry"] };
