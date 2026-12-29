import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages, Years } from "./Kit";
import css from "./Kit.module.css";

const HEARD: [who: string, path: string][] = [["AS 64501, milik kampus", "Pemilik alamat"], ["AS 64502, ISP kampus", "64501"], ["AS 64503, ISP Moci", "64502, 64501"]];

const body: Text["body"] = {
  as: <>
    <p>Internet terdiri dari jaringan yang dimiliki oleh banyak pihak, misalnya ISP, kampus, bank, dan perusahaan aplikasi. Setiap jaringan besar mengatur jalurnya sendiri. Jaringan seperti ini disebut <i>autonomous system</i> atau AS. Seluruh alamat IP di dalamnya dikelola dengan satu kebijakan routing, yaitu aturan untuk memilih dan mengumumkan jalur.<Citation id="asWhat" /></p>
    <p>Setiap AS memiliki nomor yang berbeda. Nomor ini dibagikan oleh lembaga yang juga membagikan alamat IP, seperti dijelaskan di Bab 15. Pada akhir 2026, terdapat sekitar 80.000 AS di internet. Bersama-sama, AS tersebut mengumumkan lebih dari satu juta kelompok alamat IPv4.<Citation id="tableSize" /></p>
    <p>OSPF di Bab 23 tidak cocok untuk menghubungkan semua AS. OSPF mengharuskan setiap router memiliki peta yang sama, padahal setiap perusahaan tidak ingin membuka seluruh susunan jaringannya. Selain itu, tidak ada satu pihak yang dapat menentukan biaya untuk semua sambungan di dunia.</p>
  </>,
  umumkan: <>
    <p>Protokol yang menghubungkan AS disebut BGP, singkatan dari <i>Border Gateway Protocol</i>. Dengan BGP, sebuah AS memberi tahu AS lain yang terhubung langsung dengannya tentang kelompok alamat yang dapat dicapai melalui jaringannya. Keterangan ini disebut pengumuman dan memuat daftar AS yang dilewati.<Citation id="bgpDoes" /></p>
    <Figure number="24.1" caption="Pengumuman untuk kelompok alamat 203.0.113.0/24. Setiap AS menambahkan nomornya sebelum meneruskan pengumuman.">
      <Stages steps={[
        { next: "Umumkan ke ISP kampus", say: "Kampus memiliki kelompok alamat ini, tetapi jaringan lain belum mengetahuinya." },
        { next: "Teruskan ke ISP Moci", say: "ISP kampus sekarang mengetahui bahwa alamat itu dapat dicapai melalui AS 64501." },
        { next: "Ulangi dari awal", say: "ISP Moci mengetahui jalurnya: melalui AS 64502, kemudian AS 64501. Paket Moci dapat dikirim." },
      ]} show={(at) => <table className={css.table}>
        <thead><tr><th scope="col">Jaringan</th><th scope="col">Jalur yang diketahui</th></tr></thead>
        <tbody>{HEARD.map(([who, path], i) => <tr key={who}><td>{who}</td><td>{i <= at ? path : "Belum ada"}</td></tr>)}</tbody>
      </table>} />
    </Figure>
    <p>Daftar AS juga mencegah paket berputar. Jika sebuah AS menemukan nomornya sendiri di dalam daftar, berarti pengumuman itu pernah melewati jaringannya. Jalur tersebut tidak digunakan.<Citation id="asLoop" /></p>
  </>,
  pilih: <>
    <p>Sebuah AS sering menerima beberapa jalur untuk tujuan yang sama. Pilihannya tidak hanya bergantung pada panjang jalur, tetapi juga pada kebijakan perusahaan. Kebijakan ini biasanya berkaitan dengan biaya.</p>
    <p>Misalnya, ISP dapat mencapai sebuah tujuan melalui tiga jalur: melalui pelanggannya, melalui peering, atau melalui penyedia transit yang harus dibayar. Peering dan transit sudah dijelaskan di Bab 15. ISP umumnya memilih jalur pertama atau kedua, meskipun jalur ketiga melewati lebih sedikit AS.</p>
    <p>Akibatnya, jalur di internet kadang terlihat aneh jika digambar di peta. Data antara dua kota yang berdekatan dapat melewati kota lain yang jauh karena kedua ISP-nya hanya terhubung di sana.</p>
  </>,
  keliru: <>
    <p>BGP dibuat ketika pengelola jaringan masih sedikit dan saling percaya. Sebuah AS dapat mengumumkan alamat yang bukan miliknya, dan jaringan lain mungkin menerimanya. Kesalahan seperti ini pernah membuat YouTube tidak dapat dibuka di banyak negara.</p>
    <p>Pada Februari 2008, Pakistan Telecom mengumumkan kelompok 208.65.153.0/24, yaitu sebagian dari alamat YouTube. Pengumuman itu menyebar ke seluruh dunia melalui penyedia transitnya. YouTube sendiri mengumumkan kelompok yang lebih besar, yaitu /22. Seperti dijelaskan di Bab 23, router memilih baris yang paling khusus. Akibatnya, data untuk YouTube dikirim ke Pakistan.<Citation id="youtube" /></p>
    <Figure number="24.2" caption="Urutan kejadian pada 25 Februari 2008, dalam Waktu Indonesia Barat.">
      <Years rows={[
        ["01.47", "Pakistan Telecom mengumumkan alamat /24 milik YouTube."],
        ["03.07", "YouTube mengumumkan kelompok /24 yang sama."],
        ["03.18", "YouTube mengumumkan dua kelompok /25 yang lebih khusus."],
        ["04.01", "Penyedia transit menarik pengumuman yang keliru."],
      ]} />
    </Figure>
    <p>YouTube memulihkan layanannya dengan aturan yang sama. Kelompok /25 lebih khusus daripada /24, sehingga router kembali memilih jalur menuju YouTube. Masalahnya baru benar-benar selesai setelah pengumuman yang keliru ditarik.</p>
  </>,
  hilang: <>
    <p>Sebuah jaringan juga dapat menghilang dari internet jika pengumumannya ditarik. Pada 4 Oktober 2021, Facebook, Instagram, dan WhatsApp tidak dapat digunakan di seluruh dunia. Pada saat pemeliharaan, sebuah perintah tanpa sengaja memutuskan semua sambungan di jaringan utama perusahaan itu.<Citation id="fbOutage" /></p>
    <p>Server DNS milik Facebook dirancang untuk menarik pengumuman BGP jika tidak dapat menghubungi pusat datanya. Ketika jaringan utama terputus, pengumuman tersebut ditarik. Server DNS masih menyala, tetapi tidak ada jaringan lain yang mengetahui jalurnya. Akibatnya, nama facebook.com tidak dapat diubah menjadi alamat.</p>
    <p>Teknisi harus datang langsung ke pusat data untuk memperbaikinya. Menurut pengamatan Cloudflare, facebook.com tidak dapat ditemukan selama sekitar lima setengah jam.<Citation id="fbTimes" /></p>
  </>,
  aman: <>
    <p>Untuk mengurangi kesalahan, pemilik alamat sekarang dapat membuat catatan yang ditandatangani secara digital. Catatan ini menyatakan AS mana yang berhak mengumumkan kelompok alamatnya. Sistem ini disebut RPKI, singkatan dari <i>Resource Public Key Infrastructure</i>.<Citation id="rpki" /></p>
    <p>Router yang menerima pengumuman dapat membandingkannya dengan catatan itu. Jika nomor AS-nya tidak sesuai, pengumuman dapat ditolak. Semakin banyak jaringan yang memeriksanya, semakin kecil kemungkinan pengumuman yang keliru menyebar. Namun, RPKI hanya memeriksa AS yang pertama kali mengumumkan alamat. AS lain di sepanjang jalur tidak diperiksa.</p>
  </>,
  kira: <>
    <Myth thought="Ada satu pusat yang mengatur semua jalur internet.">Setiap AS menentukan jalurnya sendiri. Internet tetap terhubung karena semua AS menggunakan protokol yang sama, yaitu BGP.</Myth>
    <Myth thought="Jika situs besar tidak dapat dibuka, situs itu pasti diserang.">Kesalahan pengaturan juga dapat menjadi penyebabnya. Contohnya adalah gangguan Facebook pada 2021.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat mengetahui nomor AS dari jaringan yang sedang kamu gunakan.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu buka situs bgp.he.net di browser.</li>
      <li>Temukan alamat IP dan nomor AS yang ditampilkan untuk pengunjung.</li>
      <li>Tekan nomor AS itu untuk melihat nama pemiliknya dan jumlah kelompok alamat yang diumumkan.</li>
      <li>Ulangi dengan data seluler.</li>
    </ol>
    <Reveal ask="Apa arti daftar “peers” pada halaman itu?">Daftar tersebut memuat AS lain yang terhubung langsung dengan jaringanmu, menurut pengamatan situs itu. Semakin banyak sambungannya, semakin banyak pilihan jalur yang tersedia ketika salah satu sambungan terganggu.</Reveal>
  </>,
  cek: <>
    <Question ask="AS 64510 menerima pengumuman dengan daftar 64502, 64510, 64501. Apa yang harus dilakukan?" options={[
      { say: "Menggunakannya, karena daftarnya lengkap", why: "Periksa kembali nomor di dalam daftar. Salah satunya adalah nomor AS itu sendiri." },
      { say: "Mengabaikannya", right: true, why: "Nomornya sendiri terdapat di dalam daftar. Jika jalur ini digunakan, paket akan kembali ke jaringannya." },
    ]} />
    <Question ask="Mengapa pengumuman /24 dari Pakistan Telecom mengalahkan pengumuman /22 dari YouTube?" options={[
      { say: "Kelompok /24 lebih khusus", right: true, why: "Router memilih baris dengan bagian jaringan yang paling panjang, siapa pun yang mengumumkannya." },
      { say: "Pakistan lebih dekat dengan sebagian besar pengguna", why: "Jarak tidak diperiksa lebih dahulu. Bandingkan angka setelah garis miring pada kedua kelompok." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>AS adalah jaringan dengan satu kebijakan routing dan memiliki nomor sendiri.</li>
      <li>Dengan BGP, AS saling memberi tahu kelompok alamat yang dapat dicapai.</li>
      <li>Pemilihan jalur mengikuti kebijakan dan biaya, tidak hanya jumlah AS yang dilewati.</li>
      <li>Pengumuman yang keliru dapat mengganggu layanan di seluruh dunia, dan RPKI membantu mencegahnya.</li>
    </ul>
    <p>AS dapat bertukar data hanya jika jaringannya terhubung secara fisik. Bab berikutnya membahas tempat pertemuan jaringan-jaringan itu.</p>
  </>,
  sumber: <>
    <p>Nomor AS 64501 sampai 64510 disediakan untuk contoh. Waktu pada Gambar 24.2 diubah dari UTC dengan menambahkan tujuh jam.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["asWhat", "tableSize", "bgpDoes", "asLoop", "youtube", "fbOutage", "fbTimes", "rpki"] };
