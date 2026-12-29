import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const body: Text["body"] = {
  kotak: <>
    <p>Saat memasang internet di rumah, petugas ISP biasanya hanya membawa satu kotak kecil dengan beberapa lampu. Banyak orang menyebutnya modem, router, atau cukup “Wi-Fi”. Ketiga sebutan itu tidak sepenuhnya salah, karena satu kotak tersebut mengerjakan beberapa tugas sekaligus.</p>
    <Figure number="13.1" caption="Empat tugas yang biasanya digabungkan dalam satu kotak.">
      <table className={css.table}>
        <thead><tr><th scope="col">Bagian</th><th scope="col">Tugas</th><th scope="col">Dibahas di</th></tr></thead>
        <tbody>
          <tr><td>Modem atau ONT</td><td>Mengubah sinyal dari kabel ISP agar dapat digunakan di jaringan rumah</td><td>Bab ini</td></tr>
          <tr><td>Router</td><td>Meneruskan data antara jaringan rumah dan jaringan ISP</td><td>Bab ini</td></tr>
          <tr><td>Switch</td><td>Menghubungkan perangkat yang menggunakan kabel</td><td>Bab 12</td></tr>
          <tr><td>Titik akses</td><td>Menghubungkan perangkat yang menggunakan Wi-Fi</td><td>Bab 11</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Di kantor atau sekolah yang besar, keempat tugas ini sering dikerjakan oleh perangkat yang terpisah. Dengan begitu, setiap bagian dapat ditambah atau diganti sesuai kebutuhan.</p>
  </>,
  modem: <>
    <p>Modem adalah penghubung antara kabel dari ISP dan jaringan di rumah. Kata modem berasal dari <i>modulator-demodulator</i>. Seperti dijelaskan di Bab 10, modulasi adalah proses mengubah gelombang agar dapat membawa data. Demodulasi adalah kebalikannya, yaitu mengambil kembali data dari gelombang.</p>
    <p>Pada sambungan serat optik, alat yang mengerjakan tugas ini disebut ONT. ONT mengubah cahaya dari kabel serat optik menjadi sinyal listrik, dan sebaliknya. Karena fungsinya serupa, ONT dalam percakapan sehari-hari sering tetap disebut modem.</p>
    <p>Satu serat optik dari ISP biasanya digunakan bersama oleh beberapa rumah. Cahaya dari satu kabel dibagi oleh alat pembagi, dan satu kabel dapat melayani sampai 32 rumah.<Citation id="pon" /> ONT di setiap rumah hanya mengambil data yang ditujukan untuknya. Data itu dienkripsi agar tidak dapat dibaca oleh rumah lain.</p>
  </>,
  router: <>
    <p><Lookup word="Router" /> menghubungkan dua jaringan yang berbeda, yaitu jaringan rumah dan jaringan ISP. Karena itu, router memiliki dua alamat IP. Satu alamat digunakan di dalam rumah, dan satu alamat lagi digunakan untuk berhubungan dengan ISP.</p>
    <p>Alamat di dalam rumah berasal dari kelompok alamat yang disediakan khusus untuk jaringan pribadi, misalnya alamat yang dimulai dengan 192.168.<Citation id="private" /> Alamat ini hanya berlaku di dalam rumah. Rumah lain boleh menggunakan alamat yang sama tanpa saling mengganggu. Cara router menghubungkan alamat pribadi dengan internet dibahas di Bab 19.</p>
    <p>Router juga membagikan alamat IP kepada setiap perangkat yang baru terhubung. Layanan pembagian alamat ini disebut DHCP dan dibahas di Bab 18.</p>
  </>,
  tujuan: <>
    <p>Setiap kali akan mengirim data, HP memeriksa apakah tujuannya berada di jaringan yang sama. Jika berada di jaringan yang sama, data dikirim langsung ke perangkat tersebut. Jika tidak, data dikirim ke router.<Citation id="local" /> Router yang menjadi jalan keluar dari sebuah jaringan disebut <i>gateway</i>.</p>
    <Figure number="13.2" caption="HP Moci memiliki alamat 192.168.1.5. Pilih tujuan untuk melihat jalur datanya.">
      <Pick label="Tujuan data" options={[
        { name: "TV di rumah", show: <><p>Alamat tujuan: <b>192.168.1.20</b></p><p>Alamat ini berada di jaringan yang sama. Data dikirim langsung ke TV melalui Wi-Fi atau switch, tanpa keluar dari rumah.</p></> },
        { name: "Situs web", show: <><p>Alamat tujuan: <b>203.0.113.25</b></p><p>Alamat ini berada di jaringan lain. Data dikirim ke router dengan alamat 192.168.1.1, kemudian diteruskan ke jaringan ISP.</p></> },
      ]} />
    </Figure>
    <p>Karena pengiriman di dalam rumah tidak melalui ISP, sebagian kegiatan tetap dapat dilakukan ketika internet terputus. Misalnya, kamu masih dapat mencetak dokumen melalui Wi-Fi atau menampilkan foto dari HP ke TV, selama kedua perangkat mendukung sambungan langsung.</p>
  </>,
  aman: <>
    <p>Semua data dari rumah melewati router. Jika router dikuasai oleh orang lain, orang itu dapat mengarahkan pengguna ke situs palsu atau menggunakan jaringan rumah untuk menyerang pihak lain. Karena itu, keamanan router perlu diperhatikan.</p>
    <p>Dua langkah yang disarankan adalah mengganti kata sandi bawaan dan memasang pembaruan.<Citation id="homeSafe" /> Kata sandi bawaan sering sama untuk satu jenis router dan mudah ditemukan di internet. Perlu diingat bahwa router memiliki dua kata sandi yang berbeda: satu untuk terhubung ke Wi-Fi, dan satu lagi untuk membuka pengaturannya. Keduanya sebaiknya diganti.</p>
  </>,
  ulang: <>
    <p>Ketika internet bermasalah, petugas sering menyarankan untuk mematikan router lalu menyalakannya kembali. Saran ini memiliki alasan yang jelas. Router adalah komputer kecil yang bekerja terus-menerus, sehingga programnya dapat mengalami kesalahan atau kehabisan memori.</p>
    <p>Setelah dinyalakan ulang, programnya dimulai dari awal, dan sambungan ke ISP dibuat kembali. Router mungkin juga memilih saluran Wi-Fi yang lebih kosong. Tunggu sekitar satu menit sebelum menyalakannya lagi, lalu beri waktu beberapa menit sampai semua lampunya kembali normal. Jika masalahnya sering berulang, penyebabnya perlu dicari, misalnya kabel yang rusak atau router yang terlalu panas.</p>
  </>,
  kira: <>
    <Myth thought="Mengganti router selalu membuat internet lebih cepat.">Router baru dapat memperbaiki Wi-Fi di dalam rumah, tetapi tidak dapat melebihi kecepatan yang disediakan oleh ISP.</Myth>
    <Myth thought="Kata sandi Wi-Fi sama dengan kata sandi router.">Kata sandi Wi-Fi digunakan untuk terhubung ke jaringan. Kata sandi router digunakan untuk membuka dan mengubah pengaturannya.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat menemukan alamat router yang digunakan HP-mu. Kamu tidak perlu mengubah pengaturan apa pun.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi rumah, lalu buka keterangan jaringan tersebut.</li>
      <li>Catat alamat IP HP dan alamat yang diberi nama “Gateway” atau “Router”.</li>
      <li>Bandingkan kedua alamat itu dan perhatikan bagian depannya.</li>
    </ol>
    <Reveal ask="Apa yang sama dari kedua alamat itu, dan apa artinya?">Bagian depannya biasanya sama, misalnya 192.168.1. Ini menunjukkan bahwa HP dan router berada di jaringan yang sama. Hanya bagian belakangnya yang berbeda karena setiap perangkat harus memiliki alamat sendiri.</Reveal>
  </>,
  cek: <>
    <Question ask="Kabel dari ISP terputus, tetapi router masih menyala. Apakah laptop masih dapat mengirim dokumen ke printer di jaringan yang sama?" options={[
      { say: "Masih dapat", right: true, why: "Printer berada di jaringan yang sama, sehingga data dikirim langsung tanpa melalui ISP." },
      { say: "Tidak dapat", why: "Perhatikan pilihan pertama di Gambar 13.2. Apakah data ke perangkat di rumah harus keluar melalui ISP?" },
    ]} />
    <Question ask="Bagian mana yang mengubah cahaya dari kabel serat optik menjadi sinyal listrik?" options={[
      { say: "Switch", why: "Switch mengatur pengiriman data di dalam jaringan rumah dan tidak mengolah cahaya." },
      { say: "ONT", right: true, why: "ONT mengerjakan tugas modem pada sambungan serat optik." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Kotak internet di rumah biasanya menggabungkan modem, router, switch, dan titik akses.</li>
      <li>Modem atau ONT menyesuaikan sinyal dari kabel ISP dengan jaringan rumah.</li>
      <li>Router menghubungkan jaringan rumah dengan jaringan ISP.</li>
      <li>Data untuk perangkat di jaringan yang sama dikirim langsung, sedangkan data untuk jaringan lain dikirim melalui gateway.</li>
    </ul>
    <p>Router digunakan ketika HP berada di rumah. Bab berikutnya menjelaskan jaringan yang digunakan HP saat berada di luar.</p>
  </>,
  sumber: <>
    <p>Alamat pada Gambar 13.2 hanya contoh. Router di rumahmu mungkin menggunakan alamat lain.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["pon", "private", "local", "homeSafe"] };
