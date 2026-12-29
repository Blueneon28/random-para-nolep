import type { CSSProperties } from "react";
import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const PLACES = ["HP Moci", "Router di rumah", "Router ISP", "Router di kota tujuan"];
const Links = ({ sizes, say }: { sizes: number[]; say: string }) => <>
  <dl className={css.bars}>{sizes.map((size, i) => <div key={i}><dt>Jaringan {i + 1}</dt><dd style={{ "--part": size / 1500 } as CSSProperties}>{size.toLocaleString("id")} byte</dd></div>)}</dl><p>{say}</p>
</>;

const body: Text["body"] = {
  alasan: <>
    <p>Bab 1 menunjukkan bahwa foto Moci dibagi menjadi banyak <Lookup word="paket" /> sebelum dikirim. Bab ini menjelaskan mengapa pembagian itu diperlukan dan apa yang terjadi pada setiap paket selama perjalanan.</p>
    <p>Alasan pertama adalah agar satu jalur dapat digunakan oleh banyak orang. Bayangkan sebuah file besar yang membutuhkan waktu satu menit untuk dikirim. Jika file itu dikirim sekaligus, semua pengguna lain harus menunggu satu menit. Dengan paket yang kecil, jalur dapat digunakan bergantian. Paket milik satu pengguna dikirim di antara paket milik pengguna lain.</p>
    <p>Alasan kedua adalah agar kesalahan mudah diperbaiki. Jika sebagian data rusak atau hilang, hanya paket itu yang perlu dikirim ulang, bukan seluruh file.</p>
    <p>Alasan ketiga adalah agar pengiriman dapat menyesuaikan diri dengan keadaan jaringan. IP mengirim setiap paket secara terpisah.<Citation id="alone" /> Jika satu jalur terputus di tengah pengiriman, paket berikutnya dapat dikirim melalui jalur lain.</p>
  </>,
  isi: <>
    <p>Setiap paket terdiri dari dua bagian. Bagian depan disebut <i>header</i> dan berisi keterangan untuk pengiriman. Bagian berikutnya adalah data yang dibawa. Keterangan terpenting di dalam header IPv4 dapat dilihat di Gambar 22.1.</p>
    <Figure number="22.1" caption="Sebagian keterangan di dalam header paket IPv4 dari HP Moci.">
      <table className={css.table}>
        <thead><tr><th scope="col">Keterangan</th><th scope="col">Contoh</th></tr></thead>
        <tbody>
          <tr><td>Versi</td><td>4</td></tr>
          <tr><td>Panjang paket</td><td>1.500 byte</td></tr>
          <tr><td>Sisa jumlah router</td><td>64</td></tr>
          <tr><td>Isi paket</td><td>TCP</td></tr>
          <tr><td>Alamat asal</td><td>192.168.1.5</td></tr>
          <tr><td>Alamat tujuan</td><td>203.0.113.25</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Router hanya memerlukan header untuk meneruskan paket. Router tidak perlu mengetahui apakah isinya foto, suara, atau tulisan. Karena itu, jaringan yang sama dapat membawa semua jenis data.</p>
    <p>Header IPv4 juga memuat angka untuk memeriksa kesalahan. Angka ini dihitung dari isi header. Jika hasil perhitungan router tidak sama dengan angka yang tertulis, header tersebut rusak dan paketnya dibuang.</p>
  </>,
  batas: <>
    <p>Setiap jenis jaringan memiliki batas ukuran paket. Batas ini disebut <i>maximum transmission unit</i> atau MTU. Pada jaringan Ethernet biasa, batasnya adalah 1.500 byte. Jaringan lain dapat memiliki batas yang lebih kecil, misalnya karena menambahkan keterangan sendiri pada setiap paket.</p>
    <p>Satu perjalanan dapat melewati beberapa jaringan dengan batas yang berbeda. Paket hanya dapat melewati seluruh jalur jika ukurannya tidak lebih dari batas yang paling kecil.<Citation id="pathMtu" /></p>
    <Figure number="22.2" caption="Batas ukuran paket pada tiga jaringan yang dilewati.">
      <Pick label="Jalur" options={[
        { name: "Jalur pertama", show: <Links sizes={[1500, 1500, 1500]} say="Paket berukuran 1.500 byte dapat melewati seluruh jalur." /> },
        { name: "Jalur kedua", show: <Links sizes={[1500, 1400, 1500]} say="Paket terbesar yang dapat digunakan adalah 1.400 byte, sesuai dengan batas jaringan kedua." /> },
      ]} />
    </Figure>
    <p>Pada IPv6, router tidak memotong paket yang terlalu besar. Router membuang paket itu dan memberi tahu pengirim batas ukurannya. Pengirim kemudian menggunakan paket yang lebih kecil. Setiap jaringan yang menggunakan IPv6 harus dapat membawa paket sampai 1.280 byte.<Citation id="mtu6" /></p>
  </>,
  hop: <>
    <p>Kesalahan pengaturan dapat membuat paket berputar di antara beberapa router tanpa pernah sampai. Tanpa batas, paket seperti ini akan terus memenuhi jaringan. Untuk mencegahnya, setiap paket membawa sebuah angka. Setiap router mengurangi angka itu dengan satu. Ketika angkanya menjadi nol, paket dibuang.<Citation id="hopLimit" /></p>
    <p>Pada IPv4, angka ini disebut TTL atau <i>time to live</i>. Namanya sama dengan TTL pada DNS di Bab 20, tetapi artinya berbeda. TTL pada DNS menghitung waktu, sedangkan TTL pada paket menghitung jumlah router. IPv6 menggunakan nama yang lebih jelas, yaitu <i>hop limit</i>.</p>
    <Figure number="22.3" caption="Paket yang dikirim dengan nilai TTL 3.">
      <Stages steps={[
        { next: "Kirim ke router pertama", say: "HP mengirim paket dengan TTL 3." },
        { next: "Kirim ke router kedua", say: "Router di rumah mengurangi TTL menjadi 2, lalu meneruskan paket." },
        { next: "Kirim ke router ketiga", say: "Router ISP mengurangi TTL menjadi 1, lalu meneruskan paket." },
        { next: "Ulangi dari awal", say: "TTL menjadi 0. Router ini membuang paket dan mengirim pemberitahuan kepada HP." },
      ]} show={(at) => <ol className={css.progress}>{PLACES.map((place, i) => <li key={place} data-done={i <= at}><b>{place}.</b> {i <= at && `TTL ${3 - i}`}</li>)}</ol>} />
    </Figure>
    <p>Router yang membuang paket biasanya mengirim pemberitahuan kepada pengirimnya.<Citation id="expired" /> Pemberitahuan ini memuat alamat router tersebut. Percobaan di akhir bab ini menggunakannya untuk menemukan router yang dilewati sebuah paket.</p>
  </>,
  nasib: <>
    <p>IP tidak menjamin bahwa semua paket akan sampai. Paket dapat hilang, tiba dengan urutan yang berbeda, atau diterima lebih dari satu kali.<Citation id="careless" /> Penyebab kehilangan yang umum adalah router yang terlalu sibuk. Setiap router memiliki tempat antrean. Jika antreannya penuh, paket yang baru datang dibuang.</p>
    <p>IP memang dirancang demikian. Karena tugasnya sederhana, router dapat meneruskan jutaan paket setiap detik. Pemeriksaan kelengkapan dikerjakan oleh perangkat pengirim dan penerima, seperti dijelaskan di Bab 2. Caranya dibahas di Bab 29.</p>
  </>,
  kira: <>
    <Myth thought="Semua paket dari satu file melewati jalur yang sama.">Jalurnya sering sama, tetapi tidak selalu. Jalur dapat berubah di tengah pengiriman, dan file tetap dapat disusun kembali dengan benar.</Myth>
    <Myth thought="Paket yang hilang berarti jaringannya rusak.">Sebagian kecil paket dapat hilang pada jaringan yang normal, terutama ketika jaringan sedang ramai. Hal ini baru menjadi masalah jika jumlahnya banyak.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat router yang dilewati paketmu. Kamu memerlukan laptop atau komputer.</p>
    <ol className={css.steps}>
      <li>Buka Command Prompt di Windows, atau Terminal di macOS dan Linux.</li>
      <li>Di Windows, ketik <b>tracert id.wikipedia.org</b>. Di macOS dan Linux, ketik <b>traceroute id.wikipedia.org</b>.</li>
      <li>Tunggu sampai daftarnya selesai. Setiap baris mewakili satu router.</li>
      <li>Perhatikan baris pertama dan jumlah seluruh barisnya.</li>
    </ol>
    <Reveal ask="Bagaimana program ini mengetahui setiap router di jalur itu?">Program mengirim paket dengan TTL 1, sehingga router pertama membuangnya dan mengirim pemberitahuan. Setelah itu, program mengirim paket dengan TTL 2, 3, dan seterusnya. Baris pertama biasanya adalah router di rumahmu. Tanda bintang berarti router tersebut tidak mengirim pemberitahuan, bukan berarti router itu rusak.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah file dikirim dalam 1.000 paket, dan 3 paket hilang. Apa yang perlu dikirim ulang?" options={[
      { say: "Seluruh file", why: "Paket yang sudah diterima masih dapat digunakan. Pikirkan alasan kedua mengapa data dibagi." },
      { say: "Tiga paket yang hilang", right: true, why: "Setiap paket berdiri sendiri, sehingga hanya bagian yang hilang yang perlu dikirim lagi." },
    ]} />
    <Question ask="Apa yang terjadi jika TTL dihilangkan dari semua paket?" options={[
      { say: "Paket yang tersesat dapat berputar terus", right: true, why: "Tanpa batas jumlah router, tidak ada yang menghentikan paket yang berputar di antara router." },
      { say: "Paket sampai lebih cepat karena tidak dihitung", why: "Pengurangan satu angka hampir tidak memerlukan waktu. Fungsi TTL adalah menghentikan paket yang tidak kunjung sampai." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Data dibagi menjadi paket agar jalur dapat digunakan bersama dan kesalahan mudah diperbaiki.</li>
      <li>Header paket memuat alamat asal, alamat tujuan, dan keterangan pengiriman lain.</li>
      <li>Ukuran paket dibatasi oleh jaringan dengan batas terkecil di sepanjang jalur.</li>
      <li>TTL membatasi jumlah router yang dapat dilewati sebuah paket.</li>
    </ul>
    <p>Setiap router harus menentukan ke mana paket diteruskan. Bab berikutnya menjelaskan bagaimana keputusan itu dibuat.</p>
  </>,
  sumber: <>
    <p>Nilai TTL awal ditentukan oleh sistem operasi. Nilai 64 dan ukuran 1.400 byte di bab ini hanya contoh.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["alone", "pathMtu", "mtu6", "hopLimit", "expired", "careless"] };
