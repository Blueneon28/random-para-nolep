import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const KNOWN: [name: string, address: string, port: number][] = [["Laptop", "00-00-5E-00-53-01", 1], ["TV", "00-00-5E-00-53-02", 2]];
const Learning = () => <Figure number="12.1" caption="Switch mencatat letak setiap perangkat dari data yang diterimanya. Laptop, TV, dan printer terhubung ke port 1, 2, dan 3.">
  <Stages steps={[
    { next: "Laptop mengirim ke TV", say: "Switch baru dinyalakan dan belum mengetahui letak perangkat mana pun." },
    { next: "TV menjawab", say: "Data datang dari port 1, sehingga switch mencatat letak laptop. Letak TV belum diketahui, jadi data dikirim ke port 2 dan 3." },
    { next: "Laptop mengirim lagi", say: "Switch mencatat letak TV. Jawabannya langsung dikirim ke port 1 karena letak laptop sudah diketahui." },
    { next: "Ulangi dari awal", say: "Letak TV sudah diketahui. Data hanya dikirim ke port 2, dan printer tidak menerimanya lagi." },
  ]} show={(at) => <table className={css.table}>
    <thead><tr><th scope="col">Perangkat</th><th scope="col">Alamat MAC</th><th scope="col">Port</th></tr></thead>
    <tbody>{KNOWN.map(([name, address, port], i) => <tr key={name}><td>{i < at ? name : "Belum tercatat"}</td><td>{i < at && address}</td><td>{i < at && port}</td></tr>)}</tbody>
  </table>} />
</Figure>;

const body: Text["body"] = {
  switch: <>
    <p>Jaringan di rumah biasanya terdiri dari beberapa perangkat, misalnya laptop, TV, printer, dan HP. Ketika laptop mengirim data ke printer, data itu tidak perlu sampai ke TV. Perangkat yang mengatur agar data sampai ke tujuan yang tepat di dalam satu jaringan disebut <b>switch</b>.</p>
    <p>Switch memiliki beberapa lubang untuk memasang kabel jaringan. Lubang ini disebut port. Kebanyakan router rumah sudah memiliki switch di dalamnya, yaitu deretan port di bagian belakang. Kantor dan sekolah biasanya menggunakan switch terpisah dengan puluhan port.</p>
  </>,
  mac: <>
    <p>Untuk membedakan perangkat di dalam jaringan, switch menggunakan alamat MAC. Setiap kartu jaringan, baik untuk kabel maupun Wi-Fi, memiliki alamat MAC. Kata MAC adalah singkatan dari <i>Media Access Control</i>.</p>
    <p>Alamat MAC terdiri dari 48 bit dan biasanya ditulis sebagai enam pasang angka dan huruf, misalnya 00-00-5E-00-53-01.<Citation id="mac" /> Huruf A sampai F muncul karena alamat ini ditulis dalam bilangan heksadesimal, yaitu bilangan yang menggunakan 16 lambang: 0 sampai 9 dan A sampai F. Dengan cara ini, satu byte dapat ditulis dengan dua lambang saja.</p>
  </>,
  beda: <>
    <p>Sebuah HP memiliki alamat MAC dan alamat IP sekaligus karena keduanya digunakan untuk keperluan yang berbeda. Alamat MAC digunakan untuk mengirim data ke perangkat berikutnya di jaringan yang sama. Alamat IP digunakan untuk mengirim data sampai ke tujuan akhir, meskipun berada di jaringan lain.</p>
    <Figure number="12.2" caption="Perbandingan alamat MAC dan alamat IP.">
      <table className={css.table}>
        <thead><tr><th scope="col"></th><th scope="col">Alamat MAC</th><th scope="col">Alamat IP</th></tr></thead>
        <tbody>
          <tr><th scope="row">Digunakan</th><td>Di dalam satu jaringan</td><td>Antarjaringan</td></tr>
          <tr><th scope="row">Diberikan oleh</th><td>Pembuat perangkat atau sistem operasi</td><td>Jaringan yang sedang digunakan</td></tr>
          <tr><th scope="row">Saat pindah jaringan</th><td>Dapat tetap sama</td><td>Berganti</td></tr>
          <tr><th scope="row">Lapisan</th><td>Link</td><td>Internet</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Perbedaan ini sesuai dengan pembagian lapisan di Bab 5. Ketika foto Moci dikirim ke server, alamat IP tujuannya tidak berubah sepanjang perjalanan. Sebaliknya, alamat MAC diganti di setiap router, karena perangkat berikutnya selalu berbeda.</p>
  </>,
  belajar: <>
    <p>Saat pertama kali dinyalakan, switch tidak mengetahui perangkat apa yang terhubung ke setiap port. Switch mempelajarinya dari data yang lewat. Setiap data memuat alamat MAC pengirim, sehingga switch dapat mencatat alamat itu bersama nomor port tempat data tersebut masuk. Prosesnya ditunjukkan di Gambar 12.1.</p>
    <Learning />
    <p>Jika alamat tujuan belum ada di dalam catatan, switch mengirim data ke semua port lain. Perangkat yang bukan tujuannya mengabaikan data itu. Cara ini hanya diperlukan pada awalnya. Setelah catatannya lengkap, data langsung dikirim ke port yang tepat.</p>
  </>,
  arp: <>
    <p>Aplikasi menggunakan alamat IP, sedangkan pengiriman di dalam jaringan membutuhkan alamat MAC. Karena itu, perangkat perlu mencari alamat MAC dari sebuah alamat IP. Pada jaringan IPv4, pencarian ini dilakukan dengan protokol bernama ARP.</p>
    <p>Misalnya, laptop ingin mengirim data ke printer dengan alamat IP 192.168.1.8. Laptop mengirim pertanyaan ke semua perangkat di jaringan: “Siapa yang memiliki alamat 192.168.1.8?” Printer menjawab dengan alamat MAC-nya.<Citation id="arp" /> Laptop menyimpan jawaban itu untuk sementara agar tidak perlu bertanya setiap kali mengirim data.</p>
    <p>Pesan yang ditujukan kepada semua perangkat di satu jaringan disebut <i>broadcast</i>. Router tidak meneruskan pesan seperti ini ke jaringan lain. Jika diteruskan, setiap pertanyaan dari satu rumah akan sampai ke seluruh internet.</p>
  </>,
  acak: <>
    <p>Alamat MAC yang tidak pernah berubah dapat digunakan untuk mengenali sebuah HP. Misalnya, sebuah toko dapat mengetahui bahwa HP yang sama datang kembali minggu ini, meskipun nama pemiliknya tidak diketahui.</p>
    <p>Untuk mengurangi pelacakan, HP sekarang dapat menggunakan alamat MAC acak saat terhubung ke Wi-Fi. Android menyediakannya sejak versi 10 dan iOS sejak versi 14.<Citation id="randomMac" /> Biasanya, HP menggunakan alamat acak yang berbeda untuk setiap jaringan Wi-Fi.</p>
  </>,
  kira: <>
    <Myth thought="Alamat MAC hanya dimiliki oleh komputer Mac.">Kesamaan namanya hanya kebetulan. Semua perangkat yang terhubung ke jaringan Ethernet atau Wi-Fi memiliki alamat MAC.</Myth>
    <Myth thought="Situs web dapat melihat alamat MAC HP-mu.">Alamat MAC hanya digunakan di dalam jaringan setempat dan diganti saat data melewati router. Situs web tidak menerima alamat MAC HP-mu dari pengiriman data biasa.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat alamat MAC yang digunakan HP-mu.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu buka keterangan jaringan yang sedang digunakan.</li>
      <li>Cari “Alamat MAC” atau “Alamat Wi-Fi”. Sebagian HP juga menampilkan apakah alamat itu acak atau asli.</li>
      <li>Jika kamu dapat terhubung ke Wi-Fi lain, bandingkan alamatnya.</li>
    </ol>
    <Reveal ask="Mengapa alamat MAC dapat berbeda pada dua jaringan Wi-Fi?">HP mungkin menggunakan alamat MAC acak. Setiap jaringan mendapat alamat yang berbeda agar HP lebih sulit dikenali saat berpindah tempat.</Reveal>
  </>,
  cek: <>
    <Question ask="Foto dikirim dari Jakarta ke Makassar melalui banyak router. Alamat mana yang tetap sama selama perjalanan?" options={[
      { say: "Alamat MAC tujuan", why: "Alamat MAC menunjukkan perangkat berikutnya, sehingga selalu diganti di setiap router." },
      { say: "Alamat IP tujuan", right: true, why: "Alamat IP menunjukkan tujuan akhir, sehingga dibutuhkan oleh setiap router di sepanjang perjalanan." },
    ]} />
    <Question ask="Switch menerima data untuk alamat MAC yang belum ada di dalam catatannya. Apa yang dilakukannya?" options={[
      { say: "Mengirim data ke semua port lain", right: true, why: "Dengan cara ini data tetap sampai ke tujuan, dan jawabannya membuat switch mengetahui letak perangkat itu." },
      { say: "Membuang data itu", why: "Jika data dibuang, perangkat baru tidak akan pernah dapat dihubungi. Perhatikan langkah kedua di Gambar 12.1." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Switch mengirim data ke perangkat yang tepat di dalam satu jaringan.</li>
      <li>Alamat MAC digunakan di dalam satu jaringan, sedangkan alamat IP digunakan antarjaringan.</li>
      <li>Switch mempelajari letak perangkat dari alamat MAC pengirim.</li>
      <li>ARP digunakan untuk menemukan alamat MAC dari sebuah alamat IPv4.</li>
    </ul>
    <p>Switch hanya bekerja di dalam satu jaringan. Untuk mengirim data ke luar rumah, dibutuhkan router dan modem, yang dibahas di bab berikutnya.</p>
  </>,
  sumber: <>
    <p>Alamat MAC di bab ini berasal dari kelompok alamat yang memang disediakan untuk contoh dan tidak digunakan oleh perangkat sebenarnya.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["mac", "arp", "randomMac"] };
