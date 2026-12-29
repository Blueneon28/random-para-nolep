import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const Networks = () => <Figure number="2.1" caption="Menghubungkan dua jaringan rumah melalui ISP. Tekan tombol untuk melihat langkah berikutnya.">
  <Stages steps={[
    { next: "Tambah rumah Raka", say: "Perangkat di rumah Moci membentuk satu jaringan dan dapat saling mengirim data." },
    { next: "Hubungkan melalui ISP", say: "Rumah Raka memiliki jaringan sendiri. Kedua jaringan belum terhubung." },
    { next: "Ulangi", say: "Kedua jaringan terhubung melalui jaringan ISP, sehingga perangkatnya dapat bertukar data." },
  ]} show={(at) => <div className={css.nets}>
    <div className={css.net}><b>Rumah Moci</b><i>HP</i><i>Laptop</i><i>TV</i></div>
    <div className={css.net} data-on={at > 0}><b>Rumah Raka</b><i>HP</i><i>Laptop</i></div>
    <div className={`${css.net} ${css.wide}`} data-on={at > 1}><b>Jaringan ISP</b><i>Router</i><i>Router</i></div>
  </div>} />
</Figure>;

const body: Text["body"] = {
  kotak: <>
    <p>Setelah fotonya terkirim, Moci ingin tahu di mana sebenarnya internet berada. Ia memeriksa beberapa benda yang mungkin disebut sebagai internet.</p>
    <p>Benda pertama adalah router di ruang tamu. Jika router itu dimatikan, hanya rumah Moci yang kehilangan sambungan. Tetangganya, Raka, masih bisa menonton video. Hal yang sama berlaku untuk ISP. Jika jaringan ISP yang dipakai Moci mengalami gangguan, pelanggan ISP lain tetap terhubung. Begitu juga dengan server: jika satu server mati, layanan lain masih bisa digunakan.</p>
    <p>Dari contoh itu terlihat bahwa internet bukan satu benda yang berada di satu tempat. Untuk memahami bentuknya, kita mulai dari bagian yang paling kecil, yaitu jaringan.</p>
  </>,
  bangun: <>
    <p>Jaringan adalah dua perangkat atau lebih yang dihubungkan agar dapat saling bertukar data. HP dan laptop Moci yang terhubung ke Wi-Fi yang sama sudah membentuk sebuah jaringan.</p>
    <p>Raka juga memiliki jaringan di rumahnya. Selama kedua jaringan itu belum dihubungkan, Moci bisa mengirim data dari HP ke laptopnya sendiri, tetapi tidak bisa mengirimnya ke HP Raka. Gambar 2.1 menunjukkan cara menghubungkan keduanya.</p>
    <Networks />
    <p>Pada langkah terakhir, jaringan di rumah Moci dan rumah Raka tidak digabung menjadi satu jaringan besar. Keduanya tetap terpisah, tetapi dihubungkan oleh <Lookup word="router" after="." /><Citation id="joined" /></p>
    <p>Dengan cara yang sama, jaringan rumah, sekolah, kantor, dan perusahaan seluler di seluruh dunia dihubungkan satu sama lain. Kumpulan jaringan yang saling terhubung itulah yang disebut internet. Nama ini sesuai dengan artinya: <i>inter</i> berarti antar dan <i>net</i> berarti jaringan.</p>
  </>,
  aturan: <>
    <p>Jaringan-jaringan di internet menggunakan teknologi yang berbeda. Jaringan di rumah Moci menggunakan Wi-Fi, kabel laut menggunakan serat optik, dan HP Nala menggunakan jaringan seluler. Meskipun berbeda, semuanya harus dapat membawa data yang sama.</p>
    <p>Hal ini dimungkinkan karena ada aturan yang dipakai bersama. Aturan untuk bertukar data disebut <b>protokol</b>. Protokol utama di internet adalah Internet Protocol, atau IP.<Citation id="one" /> IP menentukan bentuk <Lookup word="paket" /> dan cara penulisan alamatnya. Setiap jaringan boleh menggunakan teknologi sendiri untuk membawa paket tersebut.</p>
    <p>Jadi, sebuah perangkat dapat menggunakan internet jika memenuhi dua syarat: terhubung ke jaringan yang menjadi bagian dari internet, dan menggunakan IP.</p>
  </>,
  ujung: <>
    <p>Tugas utama jaringan adalah mengantarkan paket ke alamat tujuan. Pekerjaan lain, seperti menyusun kembali foto atau memeriksa kata sandi, dilakukan oleh perangkat yang mengirim dan menerima data, misalnya HP dan server.<Citation id="ends" /></p>
    <p>Pembagian tugas ini memudahkan pembuatan aplikasi baru. Misalnya, Moci membuat sebuah aplikasi obrolan. Ia cukup menyiapkan program untuk HP dan server. Pemilik kabel dan router tidak perlu mengubah apa pun karena data dari aplikasi baru itu tetap dikirim dalam bentuk paket seperti data lainnya.</p>
    <p>Internet memang dirancang untuk berbagai keperluan, bukan untuk satu aplikasi tertentu.<Citation id="general" /> Karena itu, layanan seperti web, panggilan video, dan game online dapat ditambahkan tanpa membangun ulang jaringannya.</p>
  </>,
  web: <>
    <p>Istilah internet dan web sering dianggap sama, padahal keduanya berbeda. Internet adalah jaringan yang mengantarkan data. Web adalah kumpulan halaman yang saling terhubung melalui tautan dan dibuka dengan <Lookup word="browser" after="." /> Web merupakan salah satu layanan yang menggunakan internet.</p>
    <p>Web juga muncul lebih belakangan. Tim Berners-Lee menciptakan web pada 1989.<Citation id="web" /> Sementara itu, email sudah digunakan sejak 1972 di ARPANET, jaringan yang kemudian berkembang menjadi internet.<Citation id="mail" /> Sejarahnya dibahas di Bab 3.</p>
    <Figure number="2.2" caption="Contoh kegiatan yang menggunakan internet. Hanya satu di antaranya yang menggunakan web.">
      <table className={css.table}>
        <thead><tr><th scope="col">Kegiatan</th><th scope="col">Internet</th><th scope="col">Web</th></tr></thead>
        <tbody>
          <tr><td>Membaca berita di browser</td><td>Ya</td><td>Ya</td></tr>
          <tr><td>Mengirim email dari aplikasi</td><td>Ya</td><td>Tidak</td></tr>
          <tr><td>Melakukan panggilan video</td><td>Ya</td><td>Tidak</td></tr>
          <tr><td>Bermain game online</td><td>Ya</td><td>Tidak</td></tr>
          <tr><td>Memperbarui aplikasi</td><td>Ya</td><td>Tidak</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Pembagian pada Gambar 2.2 tidak selalu tegas. Email, misalnya, juga dapat dibuka melalui halaman web, dan banyak aplikasi menggunakan protokol yang sama dengan web. Namun, prinsipnya tetap: web membutuhkan internet, sedangkan internet dapat digunakan tanpa web.</p>
    <p>Dengan penjelasan ini, pertanyaan di awal bab dapat dijawab. Jika semua situs web ditutup, internet tidak ikut hilang. Email, panggilan video, dan pengiriman foto masih dapat berjalan.</p>
  </>,
  kira: <>
    <Myth thought="Google sama dengan internet.">Google adalah perusahaan yang menyediakan layanan melalui internet. Jika layanan Google tidak bisa dibuka, cobalah membuka situs lain untuk mengetahui apakah internetmu benar-benar bermasalah.</Myth>
    <Myth thought="Seluruh internet bisa dimatikan dari satu tempat.">Internet tidak memiliki satu pusat, sehingga tidak ada satu tempat untuk mematikan semuanya. Namun, sebagian internet dapat terputus, misalnya di satu rumah, satu ISP, atau satu negara. Contohnya dibahas di Bab 46.</Myth>
  </>,
  coba: <>
    <p>Percobaan ini menunjukkan bahwa situs yang sama dapat dibuka melalui jaringan yang berbeda.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu buka sebuah situs di browser.</li>
      <li>Matikan Wi-Fi sehingga HP menggunakan data seluler.</li>
      <li>Muat ulang situs yang sama.</li>
    </ol>
    <Reveal ask="Mengapa situs tersebut tetap bisa dibuka setelah HP berganti jaringan?">Jaringan Wi-Fi di rumah dan jaringan seluler sama-sama terhubung ke internet dan menggunakan IP. Karena itu, keduanya dapat mengantarkan data dari situs yang sama.</Reveal>
  </>,
  cek: <>
    <Question ask="Kantor Raka memiliki lima komputer yang saling terhubung, tetapi tidak terhubung ke jaringan lain. Apakah kelima komputer itu membentuk jaringan?" options={[
      { say: "Ya, tetapi bukan bagian dari internet", right: true, why: "Kelima komputer dapat bertukar data sehingga membentuk jaringan. Namun, jaringan itu belum terhubung ke jaringan lain." },
      { say: "Tidak, karena tidak ada internet", why: "Jaringan tidak harus terhubung ke internet. Perhatikan langkah pertama di Gambar 2.1." },
    ]} />
    <Question ask="Sebuah situs berita tidak dapat dibuka, tetapi panggilan video di HP yang sama berjalan lancar. Apa penyebab yang paling mungkin?" options={[
      { say: "Internet di HP terputus", why: "Panggilan video juga menggunakan internet. Jika internet terputus, panggilan itu ikut terhenti." },
      { say: "Situs berita sedang bermasalah", right: true, why: "Panggilan video yang lancar menunjukkan bahwa internet masih berfungsi, sehingga masalahnya kemungkinan ada pada situs tersebut." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Jaringan adalah perangkat-perangkat yang dihubungkan agar dapat bertukar data.</li>
      <li>Internet adalah kumpulan jaringan yang dihubungkan oleh router.</li>
      <li>Semua jaringan di internet menggunakan protokol yang sama, yaitu IP.</li>
      <li>Jaringan bertugas mengantarkan paket, sedangkan pengolahan data dilakukan oleh perangkat pengirim dan penerima.</li>
      <li>Web adalah salah satu layanan yang menggunakan internet.</li>
    </ul>
    <p>Bab berikutnya membahas sejarah internet, mulai dari jaringan yang hanya terdiri dari empat komputer.</p>
  </>,
  sumber: <>
    <p>Rumah Moci dan rumah Raka hanya contoh. Jaringan ISP pada Gambar 2.1 disederhanakan menjadi satu kotak.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["joined", "one", "ends", "general", "web", "mail"] };
