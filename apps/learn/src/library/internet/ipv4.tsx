import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const Eight = ({ value, sum }: { value: number; sum: string }) => <>
  <p className={css.big}>{value.toString(2).padStart(8, "0")}</p><p>{sum}</p>
</>;
const Split = ({ net, own, many, say }: { net: string; own: string; many: string; say: string }) => <>
  <table className={css.table}><tbody>
    <tr><th scope="row">Bagian jaringan</th><td>{net}</td></tr>
    <tr><th scope="row">Bagian perangkat</th><td>{own}</td></tr>
  </tbody></table>
  <p><b>{many} alamat.</b> {say}</p>
</>;

const body: Text["body"] = {
  angka: <>
    <p>Bab 13 menunjukkan bahwa HP Moci memiliki alamat 192.168.1.5. Alamat seperti ini disebut alamat IPv4, yaitu alamat dari Internet Protocol versi 4. Versi ini sudah digunakan sejak awal 1980-an dan masih dipakai sampai sekarang.</p>
    <p>Bagi komputer, alamat IPv4 adalah satu bilangan sepanjang 32 bit atau 4 byte.<Citation id="ipv4Bits" /> Agar mudah dibaca manusia, setiap byte ditulis sebagai satu bilangan biasa dan dipisahkan dengan titik. Seperti dijelaskan di Bab 6, satu byte dapat menyimpan nilai dari 0 sampai 255. Karena itu, tidak ada bagian alamat yang nilainya lebih dari 255.</p>
    <Figure number="16.1" caption="Empat byte dari alamat 192.168.1.5. Pilih salah satu untuk melihat bitnya.">
      <Pick label="Bagian alamat" options={[
        { name: "192", show: <Eight value={192} sum="128 + 64 = 192" /> },
        { name: "168", show: <Eight value={168} sum="128 + 32 + 8 = 168" /> },
        { name: "1", show: <Eight value={1} sum="Hanya bit terakhir yang bernilai 1." /> },
        { name: "5", show: <Eight value={5} sum="4 + 1 = 5" /> },
      ]} />
    </Figure>
    <p>Dengan 32 bit, tersedia sekitar 4,3 miliar kombinasi alamat. Jumlah ini terlihat besar, tetapi lebih sedikit daripada jumlah penduduk dunia.</p>
  </>,
  bagian: <>
    <p>Alamat IPv4 terdiri dari dua bagian. Bagian depan menunjukkan jaringannya, sedangkan bagian belakang menunjukkan perangkat di dalam jaringan itu. Semua perangkat di satu jaringan memiliki bagian depan yang sama.</p>
    <p>Panjang bagian jaringan tidak selalu sama. Panjangnya ditulis setelah garis miring, misalnya 192.168.1.0/24. Angka 24 berarti 24 bit pertama adalah bagian jaringan, sehingga tersisa 8 bit untuk perangkat.<Citation id="cidr" /> Semakin kecil angka setelah garis miring, semakin banyak alamat yang tersedia di dalam jaringan tersebut.</p>
    <Figure number="16.2" caption="Pembagian alamat 192.168.1.5 untuk dua ukuran jaringan.">
      <Pick label="Panjang bagian jaringan" start={1} options={[
        { name: "/16", show: <Split net="192.168" own="1.5" many="65.536" say="Ukuran ini cocok untuk jaringan yang besar, misalnya kampus." /> },
        { name: "/24", show: <Split net="192.168.1" own="5" many="256" say="Ukuran ini umum digunakan di rumah." /> },
      ]} />
    </Figure>
    <p>Pada jaringan rumah, dua alamat tidak diberikan kepada perangkat. Alamat pertama digunakan untuk menyebut jaringannya, dan alamat terakhir digunakan untuk mengirim data ke semua perangkat sekaligus. Jadi, jaringan /24 dapat menampung 254 perangkat, termasuk router.</p>
    <p>Pembagian ini membuat pekerjaan router lebih ringan. Router di internet tidak perlu mencatat letak setiap perangkat. Router cukup mengetahui ke mana data untuk sebuah kelompok alamat harus dikirim.</p>
  </>,
  mask: <>
    <p>Di pengaturan HP atau laptop, panjang bagian jaringan kadang ditulis dengan cara lain, yaitu <i>subnet mask</i>. Jaringan /24 ditulis sebagai 255.255.255.0. Nilai 255 berarti semua bit pada byte itu termasuk bagian jaringan, sedangkan nilai 0 berarti semuanya termasuk bagian perangkat.</p>
    <p>Keterangan inilah yang digunakan HP untuk memeriksa apakah sebuah tujuan berada di jaringan yang sama. HP membandingkan bagian jaringan dari alamatnya sendiri dengan bagian jaringan dari alamat tujuan. Jika sama, data dikirim langsung. Jika berbeda, data dikirim ke gateway, seperti yang ditunjukkan di Gambar 13.2.</p>
  </>,
  khusus: <>
    <p>Tidak semua alamat IPv4 dapat digunakan di internet. Beberapa kelompok disediakan untuk keperluan khusus. Contohnya dapat dilihat di Gambar 16.3.</p>
    <Figure number="16.3" caption="Beberapa kelompok alamat IPv4 untuk keperluan khusus.">
      <table className={css.table}>
        <thead><tr><th scope="col">Alamat</th><th scope="col">Kegunaan</th></tr></thead>
        <tbody>
          <tr><td>10.0.0.0/8<br />172.16.0.0/12<br />192.168.0.0/16</td><td>Jaringan pribadi, misalnya di rumah dan kantor</td></tr>
          <tr><td>127.0.0.0/8</td><td>Perangkat itu sendiri</td></tr>
          <tr><td>203.0.113.0/24</td><td>Contoh di dalam buku dan dokumen</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Tiga kelompok pertama dapat digunakan oleh siapa saja di jaringan pribadinya.<Citation id="private" /> Karena itu, alamat 192.168.1.5 dapat ditemukan di jutaan rumah. Alamat ini tidak menunjuk satu perangkat tertentu di internet.</p>
    <p>Alamat yang dimulai dengan 127 tidak pernah keluar dari perangkat.<Citation id="loopback" /> Pembuat program menggunakannya untuk mencoba server di komputernya sendiri. Kelompok 203.0.113.0/24 disediakan untuk contoh, sehingga alamat situs di buku ini tidak menunjuk server milik siapa pun.<Citation id="exampleNet" /></p>
  </>,
  habis: <>
    <p>Ketika IPv4 dirancang, internet terutama digunakan oleh lembaga penelitian. Jumlah komputernya masih sedikit, sehingga 4,3 miliar alamat terlihat lebih dari cukup. Pada masa awal, sebagian lembaga bahkan menerima jutaan alamat sekaligus.</p>
    <p>Pada 3 Februari 2011, IANA membagikan kelompok alamat IPv4 terakhir yang dimilikinya kepada lembaga di setiap wilayah.<Citation id="poolEmpty" /> Sejak itu, alamat baru sangat terbatas. Di wilayah Asia Pasifik, satu anggota APNIC paling banyak dapat menerima 512 alamat.<Citation id="apnicLast" /> Jumlah ini jauh dari cukup untuk ISP yang memiliki ribuan pelanggan.</p>
    <p>Habisnya persediaan tidak membuat internet berhenti. Alamat yang sudah dibagikan tetap dapat digunakan. Perusahaan yang membutuhkan tambahan dapat membelinya dari pihak yang memiliki alamat berlebih. Selain itu, ada dua cara lain yang dibahas di bab berikutnya: menggunakan IPv6 yang alamatnya jauh lebih banyak, dan menggunakan NAT agar banyak perangkat dapat berbagi satu alamat.</p>
  </>,
  kira: <>
    <Myth thought="Alamat IP menunjukkan alamat rumah seseorang.">Alamat IP hanya menunjukkan jaringan yang digunakan. Orang lain biasanya hanya dapat memperkirakan ISP dan kotanya, dan perkiraan kotanya pun dapat salah. Data pelanggan disimpan oleh ISP.</Myth>
    <Myth thought="Setiap perangkat memiliki alamat IPv4 yang tetap.">Alamat berubah ketika perangkat pindah jaringan. Di jaringan yang sama pun, alamat dapat berganti.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat menghitung jumlah alamat di jaringan rumahmu.</p>
    <ol className={css.steps}>
      <li>Hubungkan laptop ke Wi-Fi, lalu buka keterangan jaringan yang sedang digunakan.</li>
      <li>Catat alamat IPv4 dan subnet mask. Pada beberapa perangkat, keduanya ditulis bersama, misalnya 192.168.1.8/24.</li>
      <li>Hitung jumlah bit untuk perangkat, yaitu 32 dikurangi panjang bagian jaringan.</li>
      <li>Kalikan angka 2 dengan dirinya sendiri sebanyak jumlah bit itu.</li>
    </ol>
    <Reveal ask="Berapa hasilnya jika subnet mask-nya 255.255.255.0?">Subnet mask itu sama dengan /24. Tersisa 8 bit untuk perangkat, sehingga ada 2 pangkat 8 atau 256 alamat. Setelah dikurangi alamat pertama dan terakhir, tersisa 254 alamat yang dapat digunakan.</Reveal>
  </>,
  cek: <>
    <Question ask="Manakah yang bukan alamat IPv4 yang benar?" options={[
      { say: "10.0.0.255", why: "Setiap bagian bernilai antara 0 dan 255, sehingga penulisan ini benar." },
      { say: "192.168.300.1", right: true, why: "Satu byte tidak dapat menyimpan nilai 300. Nilai terbesarnya adalah 255." },
    ]} />
    <Question ask="HP memiliki alamat 192.168.1.5/24. Perangkat mana yang berada di jaringan yang sama?" options={[
      { say: "192.168.1.77", right: true, why: "Tiga angka pertamanya sama, dan pada jaringan /24 ketiganya adalah bagian jaringan." },
      { say: "192.168.2.5", why: "Angka ketiganya berbeda. Pada jaringan /24, angka ketiga masih termasuk bagian jaringan." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Alamat IPv4 terdiri dari 32 bit dan ditulis sebagai empat bilangan dari 0 sampai 255.</li>
      <li>Bagian depan alamat menunjukkan jaringan, dan bagian belakang menunjukkan perangkat.</li>
      <li>Alamat untuk jaringan pribadi dapat digunakan berulang di banyak tempat.</li>
      <li>Persediaan alamat IPv4 yang baru hampir tidak ada lagi.</li>
    </ul>
    <p>Kekurangan alamat adalah alasan utama dibuatnya versi baru dari Internet Protocol. Versi tersebut dibahas di bab berikutnya.</p>
  </>,
  sumber: <>
    <p>Jumlah alamat di Gambar 16.2 dihitung dari jumlah bit yang tersisa untuk perangkat.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["ipv4Bits", "cidr", "private", "loopback", "exampleNet", "poolEmpty", "apnicLast"] };
