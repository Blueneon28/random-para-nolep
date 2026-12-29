import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const TALK: [who: string, what: string][] = [
  ["HP bertanya", "Apakah ada yang dapat memberikan alamat?"],
  ["Router menawarkan", "Kamu dapat menggunakan 192.168.1.5."],
  ["HP meminta", "Saya ingin menggunakan 192.168.1.5."],
  ["Router menyetujui", "Alamat itu dapat digunakan selama 24 jam."],
];

const body: Text["body"] = {
  perlu: <>
    <p>Ketika kamu terhubung ke Wi-Fi di rumah teman, kamu hanya perlu memasukkan kata sandi. Kamu tidak diminta untuk mengisi alamat IP. Alamat itu diberikan secara otomatis melalui protokol yang bernama DHCP, singkatan dari <i>Dynamic Host Configuration Protocol</i>.</p>
    <p>DHCP tidak hanya memberikan alamat IP. Untuk menggunakan internet, perangkat memerlukan setidaknya empat keterangan. Isinya dapat dilihat di Gambar 18.1.</p>
    <Figure number="18.1" caption="Keterangan yang diterima HP Moci melalui DHCP.">
      <table className={css.table}>
        <thead><tr><th scope="col">Keterangan</th><th scope="col">Contoh</th><th scope="col">Kegunaan</th></tr></thead>
        <tbody>
          <tr><td>Alamat IP</td><td>192.168.1.5</td><td>Alamat HP di jaringan ini</td></tr>
          <tr><td>Subnet mask</td><td>255.255.255.0</td><td>Menentukan bagian jaringan</td></tr>
          <tr><td>Gateway</td><td>192.168.1.1</td><td>Tujuan data yang keluar dari jaringan</td></tr>
          <tr><td>Server DNS</td><td>192.168.1.1</td><td>Tempat bertanya alamat sebuah nama</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Sebelum ada cara otomatis, pengelola jaringan harus mengisi keterangan ini di setiap komputer. Pekerjaan itu memakan waktu dan mudah salah. Satu angka yang keliru sudah cukup untuk membuat komputer tidak dapat terhubung.</p>
  </>,
  minta: <>
    <p>Layanan yang memberikan alamat disebut server DHCP. Di rumah, tugas ini biasanya dikerjakan oleh router. Di kantor yang besar, tugas ini dapat dikerjakan oleh komputer tersendiri.</p>
    <p>Pada awalnya, HP belum memiliki alamat dan belum mengetahui alamat router. Karena itu, pesan pertamanya dikirim ke semua perangkat di jaringan. Hanya server DHCP yang menjawab. Setelah itu, HP dan router bertukar pesan sampai alamatnya disepakati.<Citation id="dhcpAsk" /></p>
    <Figure number="18.2" caption="Empat pesan DHCP saat HP terhubung ke jaringan.">
      <Stages steps={[
        { next: "Kirim pertanyaan", say: "HP sudah terhubung ke Wi-Fi, tetapi belum memiliki alamat IP." },
        { next: "Tunggu tawaran", say: "Pesan ini disebut DHCPDISCOVER." },
        { next: "Pilih tawaran", say: "Pesan ini disebut DHCPOFFER." },
        { next: "Tunggu persetujuan", say: "Pesan ini disebut DHCPREQUEST." },
        { next: "Ulangi dari awal", say: "Pesan ini disebut DHCPACK. HP sekarang dapat menggunakan internet." },
      ]} show={(at) => <ol className={css.progress}>{TALK.map(([who, what], i) => <li key={who} data-done={i < at}><b>{who}.</b> {what}</li>)}</ol>} />
    </Figure>
    <p>HP tetap harus meminta meskipun sudah menerima tawaran. Hal ini diperlukan karena sebuah jaringan dapat memiliki lebih dari satu server DHCP. Dengan mengirim permintaan, HP memberi tahu semua server tawaran mana yang dipilih, sehingga alamat dari server lain dapat diberikan kepada perangkat lain.</p>
  </>,
  sewa: <>
    <p>Alamat dari DHCP hanya dipinjamkan untuk jangka waktu tertentu. Jangka waktu ini disebut <i>lease</i> atau masa sewa.<Citation id="lease" /> Tanpa batas waktu, alamat milik tamu yang sudah pulang akan terus dianggap terpakai, dan persediaan alamat akan habis.</p>
    <p>Selama masih terhubung, perangkat memperpanjang masa sewanya sebelum habis. Biasanya permintaan pertama dikirim setelah separuh masa sewa berlalu.<Citation id="renew" /> Contohnya dapat dilihat di Gambar 18.3.</p>
    <Figure number="18.3" caption="Perpanjangan alamat dengan masa sewa 24 jam.">
      <table className={css.table}>
        <thead><tr><th scope="col">Setelah</th><th scope="col">Yang dilakukan perangkat</th></tr></thead>
        <tbody>
          <tr><td>0 jam</td><td>Menerima alamat dari server DHCP</td></tr>
          <tr><td>12 jam</td><td>Meminta perpanjangan kepada server yang sama</td></tr>
          <tr><td>21 jam</td><td>Jika belum berhasil, meminta kepada server DHCP mana pun</td></tr>
          <tr><td>24 jam</td><td>Jika tetap tidak berhasil, berhenti menggunakan alamat itu</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Lama masa sewa ditentukan oleh pengelola jaringan. Kafe yang pengunjungnya sering berganti sebaiknya menggunakan masa sewa yang pendek. Kantor yang komputernya selalu sama dapat menggunakan masa sewa yang lebih panjang.</p>
  </>,
  tetap: <>
    <p>Sebagian perangkat lebih mudah digunakan jika alamatnya tidak pernah berubah. Contohnya adalah printer. Jika alamat printer berganti, laptop mungkin tidak dapat menemukannya lagi.</p>
    <p>Untuk kebutuhan ini, banyak router menyediakan pengaturan yang sering disebut <i>DHCP reservation</i>. Router mencatat alamat MAC printer dan selalu memberikan alamat IP yang sama kepadanya. Cara ini lebih aman daripada mengisi alamat langsung di printer, karena router mengetahui bahwa alamat tersebut tidak boleh diberikan kepada perangkat lain.</p>
    <p>Jika dua perangkat menggunakan alamat yang sama, data untuk salah satunya dapat diterima oleh perangkat yang lain. Akibatnya, sambungan keduanya sering terputus. Masalah ini disebut konflik alamat IP.</p>
  </>,
  gagal: <>
    <p>Jika tidak ada server DHCP yang menjawab, perangkat tidak memperoleh alamat. Sebagian perangkat kemudian memilih sendiri alamat yang dimulai dengan 169.254. Alamat ini hanya dapat digunakan untuk menghubungi perangkat lain di jaringan yang sama, bukan untuk membuka internet.<Citation id="linkLocal" /></p>
    <p>Jadi, alamat yang dimulai dengan 169.254 merupakan petunjuk yang berguna. Alamat itu menunjukkan bahwa perangkat sudah terhubung ke jaringan, tetapi permintaan DHCP-nya tidak dijawab. Langkah pertama yang dapat dicoba adalah memutuskan Wi-Fi lalu menghubungkannya kembali. Jika semua perangkat mengalami hal yang sama, router perlu diperiksa.</p>
  </>,
  kira: <>
    <Myth thought="Alamat IP yang diberikan router berlaku selamanya.">Alamat itu memiliki masa sewa. Perangkat sering memperoleh alamat yang sama karena masa sewanya diperpanjang, bukan karena alamatnya tetap.</Myth>
    <Myth thought="Mengisi alamat IP sendiri membuat internet lebih cepat.">Cara memperoleh alamat tidak memengaruhi kecepatan. Mengisinya sendiri justru dapat menimbulkan konflik jika alamat itu sudah digunakan.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat apakah HP memperoleh alamat yang sama setelah terhubung kembali.</p>
    <ol className={css.steps}>
      <li>Buka keterangan jaringan Wi-Fi di HP dan catat alamat IP-nya.</li>
      <li>Matikan Wi-Fi selama satu menit, lalu nyalakan kembali.</li>
      <li>Periksa alamat IP-nya sekali lagi.</li>
    </ol>
    <Reveal ask="Mengapa alamatnya kemungkinan besar tetap sama?">Masa sewanya belum habis, sehingga router masih menyimpan catatan alamat untuk HP-mu. Router mengenali HP dari alamat MAC-nya. Jika HP menggunakan alamat MAC acak yang baru, router mencatatnya sebagai perangkat lain dan dapat memberikan alamat yang berbeda.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah kafe memiliki 250 alamat dengan masa sewa tujuh hari. Setiap hari ada 100 pengunjung baru. Apa yang akan terjadi?" options={[
      { say: "Persediaan alamat habis dalam beberapa hari", right: true, why: "Alamat pengunjung yang sudah pulang masih dianggap terpakai selama tujuh hari. Masa sewa yang lebih pendek dapat mengatasi masalah ini." },
      { say: "Tidak ada masalah karena pengunjungnya bergantian", why: "Alamat baru dapat digunakan kembali setelah masa sewanya habis atau setelah dikembalikan oleh perangkat." },
    ]} />
    <Question ask="Laptop terhubung ke Wi-Fi, tetapi alamatnya 169.254.10.3 dan tidak ada situs yang terbuka. Apa artinya?" options={[
      { say: "Laptop tidak memperoleh alamat dari DHCP", right: true, why: "Laptop memilih sendiri alamat itu karena permintaannya tidak dijawab." },
      { say: "Semua situs sedang mengalami gangguan", why: "Alamat yang dimulai dengan 169.254 menunjukkan masalah di jaringan sendiri, bukan di situs yang dibuka." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>DHCP memberikan alamat IP, subnet mask, gateway, dan alamat server DNS secara otomatis.</li>
      <li>Perangkat dan server DHCP menyepakati alamat melalui empat pesan.</li>
      <li>Alamat dipinjamkan selama masa sewa dan dapat diperpanjang.</li>
      <li>Alamat yang dimulai dengan 169.254 menunjukkan bahwa DHCP tidak menjawab.</li>
    </ul>
    <p>Alamat dari router hanya berlaku di dalam rumah. Bab berikutnya menjelaskan bagaimana perangkat dengan alamat tersebut dapat berkomunikasi dengan internet.</p>
  </>,
  sumber: <>
    <p>Pesan pada Gambar 18.2 ditulis dengan bahasa sehari-hari. Pesan yang sebenarnya berisi data dengan susunan yang sudah ditentukan. Waktu pada Gambar 18.3 dihitung dari nilai bawaan, yaitu 50% dan 87,5% dari masa sewa.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["dhcpAsk", "lease", "renew", "linkLocal"] };
