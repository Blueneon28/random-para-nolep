import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const Way = ({ stops, say }: { stops: [place: string, does: string][]; say: string }) => <>
  <ol className={css.route}>{stops.map(([place, does]) => <li key={place}><b>{place}</b><span>{does}</span></li>)}</ol><p>{say}</p>
</>;
const Joined = ({ many }: { many: number }) => (
  <table className={css.table}><tbody>
    <tr><th scope="row">Terhubung satu per satu</th><td>{(many * (many - 1) / 2).toLocaleString("id")} sambungan</td></tr>
    <tr><th scope="row">Melalui internet exchange</th><td>{many} sambungan</td></tr>
  </tbody></table>
);

const body: Text["body"] = {
  tanpa: <>
    <p>Moci dan Raka tinggal di kota yang sama, tetapi menggunakan <Lookup word="ISP" /> yang berbeda. Ketika Moci mengirim file langsung ke laptop Raka, datanya harus berpindah dari jaringan ISP Moci ke jaringan ISP Raka. Perpindahan itu hanya mungkin jika kedua jaringan terhubung.</p>
    <p>Jika keduanya tidak terhubung di dalam negeri, data dikirim melalui penyedia transit. Penyedia ini mungkin menghubungkan kedua ISP di Singapura. Akibatnya, data yang tujuannya hanya berjarak beberapa kilometer menyeberangi laut dua kali.</p>
    <Figure number="25.1" caption="Jalur data dari Moci ke Raka yang tinggal di kota yang sama.">
      <Pick label="Tempat kedua ISP terhubung" options={[
        { name: "Di luar negeri", show: <Way stops={[["ISP Moci", "Jakarta"], ["Penyedia transit", "Singapura"], ["ISP Raka", "Jakarta"]]} say="Data melewati kabel laut dua kali. Latensinya bertambah, dan kedua ISP membayar transit." /> },
        { name: "Di kota yang sama", show: <Way stops={[["ISP Moci", "Jakarta"], ["Internet exchange", "Jakarta"], ["ISP Raka", "Jakarta"]]} say="Data tetap berada di dalam kota." /> },
      ]} />
    </Figure>
  </>,
  apa: <>
    <p><i>Internet exchange point</i> atau IX adalah tempat banyak jaringan terhubung dan bertukar data.<Citation id="ixpWhat" /> Wujudnya biasanya berupa satu atau beberapa switch besar di dalam sebuah gedung. Cara kerja switch ini pada dasarnya sama dengan switch yang dibahas di Bab 12, tetapi kapasitasnya jauh lebih besar.</p>
    <p>Setiap anggota memasang kabel dari routernya ke switch tersebut. Setelah itu, anggota menggunakan BGP untuk saling mengumumkan alamat di jaringannya. IX hanya menyediakan tempat dan peralatannya. Anggota tetap menentukan sendiri dengan siapa mereka bertukar data.</p>
    <p>IX berbeda dengan penyedia transit. Penyedia transit mengantarkan data ke seluruh internet dan menerima bayaran untuk itu. IX hanya menghubungkan anggotanya. Karena itu, ISP yang bergabung dengan IX tetap memerlukan transit untuk mencapai jaringan lain.</p>
  </>,
  satu: <>
    <p>Keuntungan IX semakin terlihat ketika jumlah jaringannya bertambah. Tanpa IX, setiap pasangan jaringan memerlukan kabel sendiri. Dengan IX, setiap jaringan hanya memerlukan satu sambungan ke switch.</p>
    <Figure number="25.2" caption="Jumlah sambungan yang diperlukan agar semua jaringan saling terhubung.">
      <Pick label="Jumlah jaringan" options={[5, 20, 100].map((many) => ({ name: `${many} jaringan`, show: <Joined many={many} /> }))} />
    </Figure>
    <p>Pengaturan BGP juga dapat disederhanakan. Banyak IX menyediakan <i>route server</i>, yaitu server yang mengumpulkan pengumuman dari anggota dan meneruskannya kepada anggota lain.<Citation id="routeServer" /> Anggota cukup membuat satu sambungan BGP dengan route server, bukan dengan setiap anggota. Data pengguna tidak melewati server ini. Data tetap dikirim langsung antaranggota melalui switch.</p>
  </>,
  indonesia: <>
    <p>Salah satu IX di Indonesia adalah IIX, yang dikelola oleh APJII dan sudah disebut di Bab 15. Tujuannya adalah agar data antar-ISP di Indonesia tidak perlu melewati luar negeri.<Citation id="iix" /> Selain IIX, terdapat banyak IX lain, baik yang dikelola oleh asosiasi maupun perusahaan.</p>
    <p>Menurut Internet Society, pada Desember 2026 terdapat 63 IX yang aktif di Indonesia. Jumlah keanggotaannya 1.414, dan satu jaringan dapat menjadi anggota beberapa IX. Namun, letak IX belum merata. Dari 48 daerah dengan penduduk lebih dari 300.000 orang, baru 17 yang memiliki IX.<Citation id="ixpId" /></p>
    <p>Di kota yang belum memiliki IX, data antar-ISP mungkin harus dikirim ke Jakarta atau Surabaya terlebih dahulu. Karena itu, penambahan IX di daerah dapat mengurangi latensi bagi pengguna di sana dan menghemat kapasitas kabel antarpulau.</p>
  </>,
  konten: <>
    <p>IX tidak hanya digunakan oleh ISP. Perusahaan video, media sosial, dan permainan juga bergabung. Sebagian besar data yang diterima pengguna berasal dari perusahaan seperti ini, sehingga sambungan langsung menguntungkan kedua pihak. ISP menghemat biaya transit, dan pengguna memperoleh video dengan lebih lancar.</p>
    <p>Perusahaan besar bahkan menempatkan servernya di dekat IX atau di dalam jaringan ISP. Dengan demikian, video yang sering ditonton tidak perlu diambil dari negara lain. Cara ini dibahas di Bab 41.</p>
    <p>Menghubungkan banyak jaringan di satu tempat juga memiliki risiko. Jika gedung IX mengalami gangguan listrik, banyak jaringan terkena dampaknya sekaligus. Karena itu, IX yang besar biasanya menggunakan beberapa gedung, dan ISP yang besar bergabung dengan lebih dari satu IX.</p>
  </>,
  kira: <>
    <Myth thought="Data antara dua orang di Indonesia tidak pernah keluar negeri.">Hal itu bergantung pada sambungan antara kedua jaringan. Jika keduanya tidak terhubung di dalam negeri, data dapat melewati negara lain.</Myth>
    <Myth thought="Internet exchange menyimpan isi pesan yang lewat.">Switch di IX meneruskan data seperti switch di rumah. Isi yang terenkripsi juga tidak dapat dibaca di sana.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat memperkirakan apakah sebuah situs dihubungi melalui jalur yang dekat. Kamu memerlukan laptop atau komputer.</p>
    <ol className={css.steps}>
      <li>Buka Command Prompt di Windows, atau Terminal di macOS dan Linux.</li>
      <li>Ketik <b>ping -n 5</b> di Windows, atau <b>ping -c 5</b> di macOS dan Linux, diikuti dengan nama situs berita Indonesia.</li>
      <li>Catat waktunya dalam milidetik.</li>
      <li>Ulangi dengan nama situs universitas di Eropa, lalu bandingkan.</li>
    </ol>
    <Reveal ask="Apa arti waktu yang sangat singkat, misalnya 5 milidetik?">Server yang menjawab berada dekat denganmu, kemungkinan di kota atau pulau yang sama. Situs milik perusahaan luar negeri pun dapat menunjukkan waktu yang singkat jika perusahaan itu menempatkan server di Indonesia. Beberapa situs tidak menjawab ping, dan hal itu bukan tanda gangguan.</Reveal>
  </>,
  cek: <>
    <Question ask="Sepuluh ISP di satu kota ingin saling terhubung tanpa IX. Berapa sambungan yang diperlukan?" options={[
      { say: "10", why: "Jumlah ini berlaku jika mereka menggunakan IX. Tanpa IX, setiap pasangan ISP memerlukan sambungan sendiri." },
      { say: "45", right: true, why: "Setiap ISP terhubung dengan 9 ISP lain. Karena satu sambungan digunakan oleh dua ISP, jumlahnya 10 × 9 ÷ 2 = 45." },
    ]} />
    <Question ask="Sebuah ISP sudah bergabung dengan IX di Jakarta. Apakah ISP itu masih memerlukan penyedia transit?" options={[
      { say: "Ya", right: true, why: "IX hanya menghubungkan ISP dengan anggota lain. Jaringan yang bukan anggota harus dicapai melalui transit." },
      { say: "Tidak", why: "Tidak semua jaringan di dunia menjadi anggota IX di Jakarta. Pikirkan bagaimana data menuju jaringan lain dikirim." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>IX adalah tempat banyak jaringan terhubung dan bertukar data.</li>
      <li>Dengan IX, setiap jaringan cukup memiliki satu sambungan untuk mencapai banyak anggota.</li>
      <li>IX di dekat pengguna membuat jalur lebih pendek dan mengurangi biaya transit.</li>
      <li>IX tidak menggantikan transit, karena hanya menghubungkan anggotanya.</li>
    </ul>
    <p>IX menghubungkan jaringan di darat. Untuk menghubungkan pulau dan benua, diperlukan kabel yang dipasang di dasar laut. Kabel itu dibahas di bab berikutnya.</p>
  </>,
  sumber: <>
    <p>Jalur di Gambar 25.1 hanya contoh. Jumlah sambungan di Gambar 25.2 dihitung dengan menganggap setiap pasangan jaringan memerlukan satu kabel.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["ixpWhat", "routeServer", "iix", "ixpId"] };
