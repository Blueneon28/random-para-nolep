import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const KINDS: [name: string, who: string][] = [
  [".id", "Perorangan dan badan hukum, termasuk warga negara asing"],
  [".co.id", "Badan usaha yang beroperasi di Indonesia"],
  [".ac.id", "Perguruan tinggi"],
  [".sch.id", "Sekolah dasar dan menengah"],
  [".or.id", "Organisasi dan komunitas"],
  [".go.id", "Pemerintah"],
  [".web.id", "Masyarakat umum"],
  [".my.id", "Perorangan, organisasi, dan pihak lain"],
];

const body: Text["body"] = {
  baca: <>
    <p><Lookup word="Domain" /> adalah nama yang terdaftar di DNS. Sebuah domain dapat memiliki nama lain di bawahnya, yang disebut subdomain. Situs belajar ini menggunakan alamat learn.randomparanolep.org. Bagian-bagiannya dapat dilihat di Gambar 21.1.</p>
    <Figure number="21.1" caption="Bagian dari nama learn.randomparanolep.org.">
      <Pick label="Bagian nama" options={[
        { name: "learn", show: <><p><b>Subdomain</b></p><p>Dibuat sendiri oleh pemilik domain. Pemilik dapat membuat banyak subdomain tanpa mendaftar lagi.</p></> },
        { name: <>random<wbr />paranolep</>, show: <><p><b>Nama yang didaftarkan</b></p><p>Dipilih oleh pemilik pada saat mendaftar. Tidak boleh sama dengan nama yang sudah terdaftar di bawah .org.</p></> },
        { name: "org", show: <><p><b>Top-level domain</b></p><p>Dikelola oleh satu lembaga yang mencatat semua nama di bawahnya.</p></> },
      ]} />
    </Figure>
    <p>Sebagian TLD terdiri dari dua huruf dan mewakili sebuah negara atau wilayah, misalnya .id untuk Indonesia dan .jp untuk Jepang. TLD lain bersifat umum, misalnya .com dan .org.</p>
  </>,
  pihak: <>
    <p>Ada tiga pihak yang terlibat dalam pendaftaran domain. Namanya mirip, tetapi tugasnya berbeda.<Citation id="domainRoles" /></p>
    <Figure number="21.2" caption="Tiga pihak dalam pendaftaran domain.">
      <table className={css.table}>
        <thead><tr><th scope="col">Pihak</th><th scope="col">Tugas</th></tr></thead>
        <tbody>
          <tr><td>Registri</td><td>Mengelola satu TLD dan mencatat semua nama di bawahnya</td></tr>
          <tr><td>Registrar</td><td>Menjual pendaftaran dan meneruskannya kepada registri</td></tr>
          <tr><td>Registran</td><td>Mendaftarkan nama dan berhak menggunakannya</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Registri untuk .id adalah PANDI.<Citation id="registry" /> Masyarakat biasanya tidak mendaftar langsung kepada PANDI, tetapi melalui registrar. Banyak registrar juga menjual layanan server. Meskipun dibeli di tempat yang sama, domain dan server adalah dua hal yang berbeda. Domain hanya berupa nama, sedangkan isi situs disimpan di server.</p>
  </>,
  jenis: <>
    <p>Di bawah .id terdapat beberapa pilihan dengan peruntukan yang berbeda. Sebagian hanya dapat digunakan oleh lembaga tertentu dan memerlukan dokumen, seperti yang ditunjukkan di Gambar 21.3.<Citation id="idKinds" /></p>
    <Figure number="21.3" caption="Beberapa jenis domain Indonesia dan peruntukannya.">
      <table className={css.table}>
        <thead><tr><th scope="col">Domain</th><th scope="col">Peruntukan</th></tr></thead>
        <tbody>{KINDS.map(([name, who]) => <tr key={name}><td>{name}</td><td>{who}</td></tr>)}</tbody>
      </table>
    </Figure>
    <p>Aturan ini dapat membantu pengguna menilai sebuah situs. Domain .go.id tidak dapat didaftarkan oleh masyarakat umum. Karena itu, situs yang mengaku milik kementerian tetapi menggunakan .com atau .my.id perlu dicurigai. Namun, domain yang benar tidak menjamin bahwa seluruh isinya aman, karena situs resmi pun dapat diretas.</p>
  </>,
  masa: <>
    <p>Domain tidak dibeli untuk selamanya. Pemiliknya memperoleh hak untuk menggunakan nama selama jangka waktu tertentu. Untuk .id, jangka waktunya antara 1 dan 10 tahun, dan dapat diperpanjang.<Citation id="idCycle" /></p>
    <p>Jika domain dihapus karena tidak diperpanjang, nama itu tidak langsung dapat didaftarkan oleh orang lain. Pada domain .id, tersedia masa penebusan selama 30 hari. Selama masa itu, pemilik masih dapat mengambil kembali namanya, tetapi biayanya empat kali biaya perpanjangan. Setelah itu, terdapat masa tunggu 7 hari sebelum nama dapat didaftarkan kembali oleh siapa saja.</p>
    <p>Kehilangan domain dapat menimbulkan akibat yang besar. Situs dan email yang menggunakan nama itu berhenti berfungsi. Pemilik baru bahkan dapat menerima email yang ditujukan kepada pemilik lama. Karena itu, aktifkan perpanjangan otomatis dan pastikan alamat email yang terdaftar di registrar masih digunakan.</p>
  </>,
  mirip: <>
    <p>Penipu sering menggunakan domain yang terlihat seperti domain resmi. Cara memeriksanya adalah dengan membaca nama dari kanan. Temukan TLD-nya, lalu lihat nama yang tepat berada di sebelah kirinya. Nama itulah yang menunjukkan pemilik domain. Apa pun yang tertulis di sebelah kirinya lagi dapat dibuat dengan bebas oleh pemilik tersebut.</p>
    <Figure number="21.4" caption="Dua alamat yang memuat nama bankmoci. Domain resminya adalah bankmoci.contoh.">
      <Pick label="Alamat yang diperiksa" options={[
        { name: <>masuk.<wbr />bankmoci.<wbr />contoh</>, show: <><p><b>Milik Bank Moci</b></p><p>Nama di sebelah kiri .contoh adalah bankmoci. Bagian “masuk” adalah subdomain yang dibuat oleh bank.</p></> },
        { name: <>bankmoci.<wbr />hadiah.<wbr />contoh</>, show: <><p><b>Bukan milik Bank Moci</b></p><p>Nama di sebelah kiri .contoh adalah hadiah. Pemilik hadiah.contoh dapat membuat subdomain dengan nama apa pun, termasuk bankmoci.</p></> },
      ]} />
    </Figure>
    <p>Untuk domain seperti .co.id dan .go.id, nama pemiliknya berada di sebelah kiri kedua bagian itu. Pada contoh toko.co.id, nama yang didaftarkan adalah toko, bukan co.</p>
    <p>Huruf yang mirip juga dapat digunakan untuk menipu, misalnya angka 1 sebagai pengganti huruf l. Jika ragu, jangan menekan tautan di pesan. Buka aplikasi resminya atau ketik sendiri alamat yang sudah kamu ketahui.</p>
  </>,
  kira: <>
    <Myth thought="Membeli domain berarti sudah memiliki situs.">Domain hanya sebuah nama. Situs juga memerlukan server yang menyimpan isinya dan catatan DNS yang menghubungkan nama itu dengan server.</Myth>
    <Myth thought="Tanda gembok di browser berarti situsnya milik pihak yang benar.">Tanda gembok menunjukkan bahwa sambungannya terenkripsi. Situs penipuan juga dapat memilikinya. Yang perlu diperiksa adalah nama domainnya.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat catatan pendaftaran sebuah domain.</p>
    <ol className={css.steps}>
      <li>Buka situs lookup.icann.org di browser.</li>
      <li>Cari domain wikipedia.org.</li>
      <li>Temukan nama registrar, tanggal pendaftaran, dan tanggal berakhirnya.</li>
    </ol>
    <Reveal ask="Bagaimana tanggal pendaftaran dapat membantu mengenali situs palsu?">Situs palsu sering menggunakan domain yang baru didaftarkan. Jika sebuah situs mengaku sebagai bank yang sudah lama berdiri, tetapi domainnya baru berumur beberapa hari, situs itu patut dicurigai. Tanggal ini hanya petunjuk, bukan bukti.</Reveal>
  </>,
  cek: <>
    <Question ask="Siapa pemilik alamat pajak.go.id.bayar.contoh?" options={[
      { say: "Pemerintah, karena memuat go.id", why: "Bagian go.id berada di tengah nama, sehingga hanya merupakan subdomain. Baca alamatnya dari kanan." },
      { say: "Pemilik domain bayar.contoh", right: true, why: "Nama di sebelah kiri .contoh adalah bayar. Semua bagian di sebelah kirinya dibuat oleh pemilik domain itu." },
    ]} />
    <Question ask="Sebuah sekolah lupa memperpanjang domain .sch.id miliknya. Domain itu dihapus 10 hari yang lalu. Apa yang masih dapat dilakukan?" options={[
      { say: "Menebus domain itu melalui registrar", right: true, why: "Masa penebusan berlangsung selama 30 hari. Biayanya lebih mahal daripada perpanjangan biasa." },
      { say: "Tidak ada, karena nama itu langsung menjadi milik orang lain", why: "Nama yang dihapus tidak langsung dapat didaftarkan kembali. Lihat penjelasan tentang masa penebusan." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Registri mengelola TLD, registrar melayani pendaftaran, dan registran menggunakan namanya.</li>
      <li>PANDI adalah registri untuk domain .id.</li>
      <li>Hak menggunakan domain memiliki batas waktu dan harus diperpanjang.</li>
      <li>Pemilik sebuah alamat situs diketahui dengan membaca namanya dari kanan.</li>
    </ul>
    <p>Bagian keempat buku ini telah menjelaskan bagaimana perangkat memperoleh alamat dan bagaimana alamat itu ditemukan dari sebuah nama. Bagian berikutnya mengikuti perjalanan data menuju alamat tersebut, dimulai dari paket.</p>
  </>,
  sumber: <>
    <p>Bank Moci dan semua nama yang berakhir dengan .contoh hanya contoh. Peruntukan domain di Gambar 21.3 diringkas dari kebijakan PANDI versi 9.0. Syarat lengkapnya dapat berubah.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["domainRoles", "registry", "idKinds", "idCycle"] };
