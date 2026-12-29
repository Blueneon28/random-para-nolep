import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const REPAIR: [what: string, how: string][] = [
  ["Menemukan letak kerusakan", "Sinyal uji dikirim dari darat. Waktu pantulannya menunjukkan jarak ke titik yang rusak."],
  ["Mengirim kapal", "Kapal khusus membawa kabel cadangan dan teknisi ke lokasi."],
  ["Mengangkat kabel", "Kait diseret di dasar laut untuk memotong dan mengangkat kedua ujung kabel."],
  ["Menyambung", "Bagian yang rusak diganti dengan kabel baru."],
  ["Menurunkan kabel", "Kabel diuji, lalu diletakkan kembali di dasar laut."],
];

const body: Text["body"] = {
  peran: <>
    <p>Di Bab 1, foto Moci menyeberangi laut dari Jawa ke Sulawesi. Perjalanan seperti ini hampir selalu menggunakan kabel di dasar laut. Menurut ITU, kabel laut membawa sekitar 99% lalu lintas internet dunia.<Citation id="cables" /></p>
    <p>Pada awal 2026, panjang seluruh kabel laut yang digunakan lebih dari 1,5 juta kilometer.<Citation id="seaLength" /> Jika disambung, panjangnya cukup untuk mengelilingi bumi lebih dari 37 kali. Sebagian kabel hanya menghubungkan dua pulau, sedangkan sebagian lain menghubungkan beberapa negara sekaligus.</p>
    <p>Bagi Indonesia, kabel laut sangat penting karena wilayahnya terdiri dari ribuan pulau. Kabel dibutuhkan untuk mencapai negara lain dan untuk menghubungkan provinsi yang dipisahkan oleh laut.</p>
  </>,
  susunan: <>
    <p>Kabel laut membawa data dalam bentuk cahaya melalui serat optik, sama seperti kabel yang dibahas di Bab 9. Seratnya setipis rambut dan hanya mengisi sebagian kecil kabel. Bagian lainnya melindungi serat dari air, tekanan, dan tarikan.</p>
    <p>Ukuran kabel bergantung pada kedalaman lautnya. Kabel di laut dalam justru lebih tipis daripada kabel di dekat pantai.<Citation id="seaSize" /></p>
    <Figure number="26.1" caption="Garis tengah kabel laut menurut kedalaman air.">
      <table className={css.table}>
        <thead><tr><th scope="col">Letak</th><th scope="col">Garis tengah</th><th scope="col">Pelindung</th></tr></thead>
        <tbody>
          <tr><td>Laut dalam</td><td>17 sampai 21 mm</td><td>Lapisan plastik dan kawat penguat</td></tr>
          <tr><td>Kurang dari sekitar 1.500 meter</td><td>40 sampai 50 mm</td><td>Ditambah lapisan kawat baja</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Kabel di dekat pantai dibuat lebih tebal karena adanya kegiatan manusia. Di laut yang dangkal, kabel dapat terkena jangkar dan alat penangkap ikan. Di laut yang dalam, gangguan seperti itu jarang terjadi, sehingga kabel yang tipis sudah cukup. Kabel yang tipis juga lebih ringan, sehingga kapal dapat membawa lebih banyak kabel dalam satu perjalanan.</p>
  </>,
  kuat: <>
    <p>Cahaya melemah selama perjalanan di dalam serat. Karena itu, alat penguat dipasang di sepanjang kabel. Jarak yang umum adalah sekitar 70 kilometer.<Citation id="repeater" /> Kabel sepanjang 7.000 kilometer memerlukan sekitar 100 penguat.</p>
    <p>Penguat memerlukan listrik, padahal tidak ada sumber listrik di dasar laut. Listrik dikirim dari stasiun di darat melalui lapisan logam di dalam kabel. Alat ini harus dapat bekerja selama puluhan tahun tanpa perawatan, karena mengangkatnya dari dasar laut memerlukan biaya yang besar.</p>
  </>,
  pasang: <>
    <p>Sebelum kabel dipasang, dasar laut disurvei lebih dahulu. Jalurnya dipilih agar menghindari lereng yang curam, gunung api, daerah penangkapan ikan, dan tempat kapal membuang jangkar.</p>
    <p>Kabel kemudian digulung di dalam kapal khusus dan diturunkan perlahan sambil kapal berjalan. Di laut yang kedalamannya kurang dari sekitar 1.000 sampai 1.500 meter, kabel biasanya ditanam. Sebuah bajak yang ditarik kapal membuat alur di dasar laut dan meletakkan kabel di dalamnya.<Citation id="seaBury" /> Di laut yang lebih dalam, kabel cukup diletakkan di dasar.</p>
    <p>Di pantai, kabel masuk ke sebuah bangunan yang disebut stasiun pendaratan. Dari sana, data diteruskan ke jaringan di darat.</p>
  </>,
  putus: <>
    <p>Di seluruh dunia, terjadi sekitar 200 gangguan kabel laut setiap tahun. Sekitar dua pertiganya disebabkan oleh kapal penangkap ikan dan jangkar yang terseret.<Citation id="seaFaults" /> Penyebab lainnya adalah gempa bumi, longsor di dasar laut, dan kerusakan alat.</p>
    <p>Perbaikannya memerlukan kapal khusus. Urutannya dapat dilihat di Gambar 26.2.</p>
    <Figure number="26.2" caption="Langkah memperbaiki kabel laut yang putus.">
      <Stages steps={REPAIR.map(([, how], i) => ({ next: i === REPAIR.length - 1 ? "Ulangi dari awal" : "Langkah berikutnya", say: how }))}
        show={(at) => <ol className={css.progress}>{REPAIR.map(([what], i) => <li key={what} data-done={i <= at}>{what}</li>)}</ol>} />
    </Figure>
    <p>Setiap serat harus disambung dengan sangat tepat, karena ukurannya setipis rambut. Satu sambungan dapat memerlukan waktu 10 sampai 24 jam.<Citation id="seaJoint" /> Cuaca buruk, jarak kapal, dan izin berlayar dapat membuat seluruh perbaikan berlangsung beberapa minggu.</p>
  </>,
  papua: <>
    <p>Salah satu gangguan yang berlangsung beberapa minggu terjadi di Papua pada 2025. Kabel laut yang menghubungkan Sorong dan Merauke mengalami gangguan di dua titik. Akibatnya, kualitas layanan internet di sebagian wilayah Papua menurun.<Citation id="papuaCut" /></p>
    <Figure number="26.3" caption="Gangguan kabel laut Sorong ke Merauke pada 2025.">
      <table className={css.table}>
        <thead><tr><th scope="col">Tanggal</th><th scope="col">Kejadian</th></tr></thead>
        <tbody>
          <tr><td>16 Agustus</td><td>Kabel terputus.</td></tr>
          <tr><td>25 Agustus</td><td>Kapal perbaikan masih berlayar menuju lokasi.</td></tr>
          <tr><td>12 September</td><td>Pemulihan kabel selesai, hampir empat minggu setelah terputus.</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Telkom, pemilik kabel tersebut, mengumumkan pemulihannya.<Citation id="papuaDone" /> Peristiwa ini menunjukkan mengapa jalur cadangan diperlukan. Jika sebuah daerah hanya memiliki satu kabel, satu kerusakan sudah cukup untuk mengganggu seluruh wilayahnya. Dengan dua kabel di jalur yang berbeda, router dapat mengalihkan data ke kabel yang masih berfungsi, seperti contoh di Gambar 23.3.</p>
    <p>Palapa Ring di Bab 4 dibangun dengan pertimbangan yang sama. Jaringan berbentuk cincin menyediakan dua arah untuk mencapai setiap tempat. Jika satu sisi terputus, data dapat dikirim melalui sisi lainnya.</p>
  </>,
  kira: <>
    <Myth thought="Hiu sering memutuskan kabel laut.">Hiu memang pernah menggigit kabel, tetapi hampir tidak pernah menjadi penyebab gangguan. Jangkar dan alat penangkap ikan jauh lebih sering merusak kabel.</Myth>
    <Myth thought="Jika satu kabel laut putus, internet sebuah negara langsung mati.">Negara yang memiliki banyak kabel dapat mengalihkan datanya. Internet mungkin menjadi lebih lambat, tetapi tetap dapat digunakan. Dampaknya paling berat di daerah yang hanya memiliki satu kabel.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat menemukan kabel laut yang paling dekat dengan tempat tinggalmu.</p>
    <ol className={css.steps}>
      <li>Buka situs submarinecablemap.com di browser.</li>
      <li>Perbesar peta Indonesia, lalu temukan titik pendaratan yang paling dekat.</li>
      <li>Tekan titik itu untuk melihat nama kabel yang mendarat di sana.</li>
      <li>Pilih salah satu kabel dan perhatikan kota lain yang dihubungkannya.</li>
    </ol>
    <Reveal ask="Bagaimana cara menilai apakah sebuah daerah memiliki jalur cadangan?">Hitung jumlah kabel yang mendarat di daerah itu dan perhatikan arahnya. Dua kabel yang menuju kota berbeda memberikan cadangan yang lebih baik daripada dua kabel yang jalurnya berdampingan. Peta ini tidak menampilkan kabel di darat, jadi penilaiannya belum lengkap.</Reveal>
  </>,
  cek: <>
    <Question ask="Mengapa kabel di laut dangkal dibuat lebih tebal?" options={[
      { say: "Karena tekanan air di laut dangkal lebih besar", why: "Tekanan air justru lebih besar di laut dalam. Pikirkan kegiatan manusia di dekat pantai." },
      { say: "Karena lebih sering terkena jangkar dan alat penangkap ikan", right: true, why: "Lapisan kawat baja ditambahkan untuk melindungi kabel dari kegiatan manusia." },
    ]} />
    <Question ask="Sebuah pulau memiliki dua kabel laut, tetapi keduanya mendarat di pantai yang sama dan melewati jalur yang berdampingan. Apa kelemahannya?" options={[
      { say: "Satu jangkar dapat memutuskan keduanya", right: true, why: "Cadangan hanya berguna jika kedua jalur tidak mudah rusak pada saat yang bersamaan." },
      { say: "Kedua kabel saling mengganggu sinyalnya", why: "Cahaya tetap berada di dalam serat masing-masing, sehingga tidak saling mengganggu." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Kabel laut membawa sebagian besar data internet antarnegara dan antarpulau.</li>
      <li>Kabel di laut dangkal lebih tebal karena lebih sering terkena jangkar dan alat penangkap ikan.</li>
      <li>Penguat dipasang di sepanjang kabel dan memperoleh listrik dari darat.</li>
      <li>Perbaikan kabel dapat memerlukan waktu beberapa minggu, sehingga jalur cadangan sangat penting.</li>
    </ul>
    <p>Tidak semua tempat dapat dijangkau dengan kabel. Bab berikutnya membahas satelit, yang dapat digunakan di tempat seperti itu.</p>
  </>,
  sumber: <>
    <p>Jumlah keliling bumi dihitung dengan keliling sekitar 40.000 kilometer. Jumlah penguat dihitung dengan membagi panjang kabel dengan 70 kilometer.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["cables", "seaLength", "seaSize", "repeater", "seaBury", "seaFaults", "seaJoint", "papuaCut", "papuaDone"] };
