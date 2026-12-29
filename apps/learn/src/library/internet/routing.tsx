import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Stages } from "./Kit";
import { Roads } from "./Drawings";
import css from "./Kit.module.css";

const ROWS: [to: string, via: string][] = [["203.0.113.0/24", "Surabaya"], ["203.0.113.128/25", "Makassar"], ["198.51.100.0/24", "Bandung"], ["0.0.0.0/0", "ISP lain"]];
const Found = ({ fits, say }: { fits: number[]; say: string }) => <>
  <table className={css.table}><thead><tr><th scope="col">Tujuan</th><th scope="col">Cocok</th></tr></thead>
    <tbody>{ROWS.map(([to], i) => <tr key={to}><td>{to}</td><td>{!fits.includes(i) ? "Tidak" : i === fits[0] ? <b>Ya, digunakan</b> : "Ya"}</td></tr>)}</tbody></table>
  <p>{say}</p>
</>;

const body: Text["body"] = {
  tabel: <>
    <p>Sebuah <Lookup word="router" /> dapat terhubung dengan banyak router lain. Setiap kali menerima paket, router harus memilih salah satunya. Proses menentukan jalur ini disebut <i>routing</i>.</p>
    <p>Pilihan itu didasarkan pada sebuah daftar yang disebut tabel routing. Setiap baris berisi sekelompok alamat tujuan dan arah pengirimannya. Contohnya dapat dilihat di Gambar 23.1. Cara menulis kelompok alamat dengan garis miring sudah dijelaskan di Bab 16.</p>
    <Figure number="23.1" caption="Tabel routing di sebuah router ISP di Jakarta.">
      <table className={css.table}>
        <thead><tr><th scope="col">Alamat tujuan</th><th scope="col">Diteruskan ke router</th></tr></thead>
        <tbody>{ROWS.map(([to, via]) => <tr key={to}><td>{to}</td><td>{via}</td></tr>)}</tbody>
      </table>
    </Figure>
    <p>Router tidak menyimpan alamat setiap perangkat. Satu baris dapat mewakili ribuan perangkat sekaligus. Dengan cara ini, tabel tetap cukup kecil untuk diperiksa dalam waktu yang sangat singkat.</p>
  </>,
  cocok: <>
    <p>Satu alamat dapat cocok dengan beberapa baris. Dalam keadaan seperti ini, router memilih baris dengan bagian jaringan yang paling panjang.<Citation id="mostExact" /> Baris tersebut menunjuk kelompok alamat yang paling kecil, sehingga petunjuknya paling khusus.</p>
    <Figure number="23.2" caption="Baris yang cocok untuk tiga alamat tujuan, menurut tabel di Gambar 23.1.">
      <Pick label="Alamat tujuan" options={[
        { name: <>203.0.<wbr />113.200</>, show: <Found fits={[1, 0, 3]} say="Alamat ini cocok dengan tiga baris. Router memilih /25 dan mengirim paket ke Makassar." /> },
        { name: <>203.0.<wbr />113.20</>, show: <Found fits={[0, 3]} say="Kelompok /25 hanya berisi alamat dengan angka terakhir 128 sampai 255. Router memilih /24 dan mengirim paket ke Surabaya." /> },
        { name: <>192.0.<wbr />2.9</>, show: <Found fits={[3]} say="Tidak ada baris khusus untuk alamat ini. Router menggunakan jalur bawaan." /> },
      ]} />
    </Figure>
    <p>Baris 0.0.0.0/0 cocok dengan semua alamat, karena tidak ada bit yang harus sama. Baris ini disebut jalur bawaan atau <i>default route</i>. Router menggunakannya jika tidak ada petunjuk lain yang lebih khusus. Router di rumah biasanya hanya memerlukan jalur bawaan menuju ISP.</p>
  </>,
  isi: <>
    <p>Tabel routing dapat diisi dengan dua cara. Pertama, pengelola jaringan mengisinya sendiri. Cara ini cocok untuk jaringan kecil yang jarang berubah. Kekurangannya, pengelola harus mengubah tabel itu lagi setiap kali ada kabel yang terputus.</p>
    <p>Kedua, router mengisinya secara otomatis dengan protokol routing. Router saling mengirim keterangan tentang sambungan yang dimilikinya, lalu menyusun tabelnya sendiri. Jika ada perubahan, keterangan yang baru dikirim ke router lain dan tabelnya diperbarui.</p>
  </>,
  biaya: <>
    <p>Salah satu protokol yang banyak digunakan di dalam jaringan sebuah perusahaan atau ISP adalah OSPF.<Citation id="ospf" /> Setiap router mengumumkan sambungannya beserta biayanya. Biaya di sini bukan uang, melainkan angka yang ditentukan oleh pengelola. Sambungan yang cepat biasanya diberi angka yang kecil.</p>
    <p>Dari keterangan itu, setiap router memiliki peta jaringan yang sama. Router kemudian menghitung jalur dengan jumlah biaya paling kecil ke setiap tujuan.<Citation id="spf" /></p>
    <Figure number="23.3" caption="Jalur dari Jakarta ke Makassar. Angka menunjukkan biaya setiap sambungan.">
      <Stages steps={[
        { next: "Putuskan Surabaya ke Makassar", say: "Jalur melalui Surabaya dipilih. Biayanya 4 + 5 = 9, lebih kecil daripada 8 + 3 = 11." },
        { next: "Hitung ulang jalurnya", say: "Sambungan terputus. Router di Surabaya mengumumkannya kepada router lain." },
        { next: "Perbaiki sambungan", say: "Semua router menghitung ulang. Paket sekarang dikirim melalui Balikpapan dengan biaya 11." },
      ]} show={(at) => <Roads by={at === 0 ? "Surabaya" : at === 2 ? "Balikpapan" : undefined} broken={at > 0} />} />
    </Figure>
    <p>Selama perhitungan ulang, sebagian paket dapat hilang. Waktu yang diperlukan biasanya singkat, sehingga pengguna mungkin hanya merasakan video yang berhenti sebentar.</p>
  </>,
  putar: <>
    <p>Kesalahan dapat terjadi jika tabel di beberapa router tidak sesuai satu sama lain. Misalnya, tabel di router A menunjuk ke router B, sedangkan tabel di router B menunjuk kembali ke router A. Paket kemudian dikirim bolak-balik di antara keduanya. Keadaan ini disebut <i>routing loop</i>.</p>
    <p>TTL yang dibahas di Bab 22 mencegah paket seperti itu berputar selamanya. Protokol routing juga dirancang agar semua router segera memiliki keterangan yang sama, sehingga perbedaan tabel tidak berlangsung lama.</p>
  </>,
  kira: <>
    <Myth thought="Router selalu memilih jalur dengan jarak terpendek.">Router memilih jalur dengan biaya terkecil menurut aturan pengelolanya. Jalur itu dapat lebih panjang tetapi lebih cepat atau lebih murah.</Myth>
    <Myth thought="Paket dan jawabannya selalu melewati jalur yang sama.">Setiap router memilih jalur berdasarkan tabelnya sendiri. Jalur menuju server dan jalur kembali dapat berbeda, terutama jika melewati beberapa perusahaan.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat tabel routing di laptopmu. Laptop juga memiliki tabel, meskipun isinya sedikit.</p>
    <ol className={css.steps}>
      <li>Buka Command Prompt di Windows, atau Terminal di macOS dan Linux.</li>
      <li>Di Windows, ketik <b>route print -4</b>. Di macOS, ketik <b>netstat -rn</b>. Di Linux, ketik <b>ip route</b>.</li>
      <li>Cari baris dengan tujuan 0.0.0.0 atau <b>default</b>.</li>
      <li>Bandingkan alamat di baris itu dengan alamat gateway di keterangan Wi-Fi.</li>
    </ol>
    <Reveal ask="Mengapa kedua alamat itu sama?">Baris tersebut adalah jalur bawaan. Semua paket untuk tujuan di luar jaringan rumah dikirim ke gateway, yaitu router. Laptop tidak perlu mengetahui jalur setelah itu.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah tabel memiliki baris 10.0.0.0/8 menuju router A dan 10.1.0.0/16 menuju router B. Ke mana paket untuk 10.1.2.3 dikirim?" options={[
      { say: "Router A", why: "Baris ini memang cocok, tetapi ada baris lain yang lebih khusus. Bandingkan angka setelah garis miring." },
      { say: "Router B", right: true, why: "Kedua baris cocok, tetapi /16 lebih panjang daripada /8, sehingga petunjuknya lebih khusus." },
    ]} />
    <Question ask="Pada Gambar 23.3, biaya Jakarta ke Balikpapan diubah dari 8 menjadi 5. Semua sambungan berfungsi. Jalur mana yang dipilih?" options={[
      { say: "Melalui Balikpapan", right: true, why: "Biayanya menjadi 5 + 3 = 8, lebih kecil daripada 9 melalui Surabaya." },
      { say: "Melalui Surabaya", why: "Jumlahkan biaya kedua jalur sekali lagi. Jalur melalui Surabaya tetap berbiaya 9." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Tabel routing berisi kelompok alamat tujuan dan arah pengirimannya.</li>
      <li>Jika beberapa baris cocok, router memilih baris yang paling khusus.</li>
      <li>Jalur bawaan digunakan ketika tidak ada baris lain yang cocok.</li>
      <li>Dengan protokol routing, router dapat memperbarui tabelnya ketika sambungan berubah.</li>
    </ul>
    <p>OSPF digunakan di dalam satu jaringan. Untuk menghubungkan jaringan milik perusahaan yang berbeda, internet menggunakan protokol lain yang dibahas di bab berikutnya.</p>
  </>,
  sumber: <>
    <p>Tabel, nama kota, dan biaya di bab ini hanya contoh. Tabel di router yang sebenarnya memuat lebih banyak keterangan.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["mostExact", "ospf", "spf"] };
