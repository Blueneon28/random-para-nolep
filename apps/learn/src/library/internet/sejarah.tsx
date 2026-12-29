import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Years } from "./Kit";
import css from "./Kit.module.css";

const body: Text["body"] = {
  lo: <>
    <p>Sejarah internet dapat ditelusuri dari sebuah jaringan bernama ARPANET. Pada 29 Oktober 1969 pukul 22.30, Charley Kline, seorang mahasiswa di kampus UCLA di Los Angeles, mencoba menghubungkan komputer di kampusnya dengan komputer di Stanford Research Institute (SRI), yang berjarak ratusan kilometer.</p>
    <p>Untuk masuk ke komputer di SRI, ia harus mengetik kata <i>login</i>. Huruf L dan O berhasil dikirim, tetapi setelah itu sistemnya berhenti bekerja.<Citation id="login" /> Karena itu, pesan pertama yang terkirim melalui ARPANET hanya terdiri dari dua huruf, yaitu “lo”.</p>
    <p>Gangguan tersebut segera diperbaiki. Dalam waktu kurang dari satu jam, kedua komputer sudah dapat saling mengirim pesan.<Citation id="hour" /></p>
  </>,
  kenapa: <>
    <p>Pada masa itu, komputer berukuran sangat besar, mahal, dan jumlahnya sedikit. Seorang peneliti kadang membutuhkan komputer yang hanya tersedia di kota lain. Tanpa jaringan, ia harus datang langsung ke tempat komputer itu berada.</p>
    <p>ARPA, lembaga penelitian di bawah Departemen Pertahanan Amerika Serikat, membiayai pembuatan jaringan agar komputer di berbagai tempat dapat digunakan bersama. Pada akhir 1969, ada empat komputer yang terhubung ke ARPANET.<Citation id="four" /></p>
  </>,
  potong: <>
    <p>Sebelum ARPANET, jaringan komunikasi yang banyak digunakan adalah jaringan telepon. Pada jaringan telepon saat itu, setiap percakapan menggunakan satu jalur khusus. Jalur tersebut tidak dapat dipakai orang lain sampai percakapan selesai, meskipun kedua orang sedang tidak berbicara.</p>
    <p>Cara itu kurang cocok untuk komputer. Komputer biasanya mengirim data dalam waktu singkat, lalu tidak mengirim apa pun untuk beberapa saat. Jika setiap komputer mendapat jalur khusus, sebagian besar waktu jalur itu tidak terpakai. Oleh karena itu, data dibagi menjadi <Lookup word="paket" after="," /> dan paket dari banyak komputer dikirim secara bergantian melalui jalur yang sama.</p>
    <p>Gagasan membagi data menjadi paket dikembangkan oleh tiga kelompok peneliti secara terpisah, dua di Amerika Serikat dan satu di Inggris.<Citation id="parallel" /> Cara ini masih digunakan sampai sekarang, termasuk saat Moci mengirim foto di Bab 1.</p>
  </>,
  satu: <>
    <p>Pada 1970-an, mulai muncul jaringan lain selain ARPANET. Ada jaringan yang menggunakan radio dan ada yang menggunakan satelit. Setiap jaringan memiliki aturan pengiriman data yang berbeda, sehingga tidak dapat langsung saling terhubung.</p>
    <p>Untuk mengatasi masalah itu, Vint Cerf dan Robert Kahn merancang aturan yang dapat dipakai oleh semua jaringan. Rancangan tersebut berkembang menjadi dua protokol, yaitu TCP dan IP. Pada 1 Januari 1983, semua komputer di ARPANET beralih ke TCP/IP secara serentak. Komputer yang tidak beralih akan sulit berkomunikasi dengan komputer lain.<Citation id="flag" /></p>
    <p>Peralihan serentak masih mungkin dilakukan karena jumlah komputernya baru ratusan. Dengan miliaran perangkat seperti sekarang, perubahan harus dilakukan secara bertahap. Contohnya adalah peralihan dari IPv4 ke IPv6 yang dibahas di Bab 17.</p>
  </>,
  tumbuh: <>
    <p>Pada masa awal, setiap komputer menyimpan daftar nama dan alamat semua komputer lain di jaringan. Daftar ini mudah dikelola saat komputernya masih sedikit. Ketika jumlahnya bertambah, daftar tersebut semakin sulit diperbarui. Karena itu dibuatlah <Lookup word="DNS" after="," /> yang menyimpan data nama dan alamat secara tersebar di banyak tempat.<Citation id="table" /></p>
    <Figure number="3.1" caption="Perkiraan jumlah komputer yang terhubung. Pilih tahun untuk melihat jumlahnya.">
      <Pick label="Tahun" options={[
        { name: "1969", show: <><p className={css.big}>4</p><p>ARPANET baru mulai digunakan.</p></> },
        { name: "1983", show: <><p className={css.big}>562</p><p>ARPANET beralih ke TCP/IP.</p></> },
        { name: "1990", show: <><p className={css.big}>313.000</p><p>Web sudah diciptakan, tetapi belum dirilis untuk umum.</p></> },
        { name: "1997", show: <><p className={css.big}>19.540.000</p><p>Jumlahnya lebih dari 60 kali lipat dibandingkan tahun 1990.</p></> },
      ]} />
    </Figure>
    <p>Gambar 3.1 menunjukkan bahwa jumlah komputer yang terhubung meningkat pesat pada 1990-an.<Citation id="hosts" /> Salah satu layanan yang mendorong pertumbuhan itu adalah web, yang dirilis untuk umum pada 1991.<Citation id="released" /> Sebelumnya, banyak layanan internet harus digunakan dengan mengetik perintah. Dengan web, pengguna cukup memilih tautan untuk berpindah dari satu halaman ke halaman lain.</p>
  </>,
  miliar: <>
    <p>Pada 2025, sekitar 6 miliar orang menggunakan internet, atau kira-kira tiga dari setiap empat penduduk dunia.<Citation id="billions" /> Perangkat yang digunakan juga berubah, dari komputer berukuran besar menjadi laptop dan HP.</p>
    <Figure number="3.2" caption="Peristiwa penting dalam sejarah internet yang dibahas di bab ini.">
      <Years rows={[
        ["1969", "Pesan pertama dikirim melalui ARPANET."],
        ["1972", "Program email pertama dibuat di ARPANET."],
        ["1983", "ARPANET beralih ke TCP/IP."],
        ["1989", "Tim Berners-Lee menciptakan web."],
        ["1991", "Web dirilis untuk umum."],
        ["2025", "Pengguna internet mencapai sekitar 6 miliar orang."],
      ]} />
    </Figure>
    <p>Meskipun jumlah pengguna dan perangkatnya berubah, dasar kerjanya tetap sama. Data masih dibagi menjadi paket, dan paket masih dikirim menggunakan IP.</p>
  </>,
  kira: <>
    <Myth thought="ARPANET dibuat agar tahan terhadap serangan nuklir.">Anggapan ini berasal dari penelitian lain di lembaga RAND mengenai komunikasi suara. ARPANET dibuat agar para peneliti dapat menggunakan komputer secara bersama-sama.</Myth>
    <Myth thought="Internet ditemukan oleh satu orang.">Internet dikembangkan oleh banyak orang dalam waktu yang panjang. Gagasan paket, TCP/IP, DNS, dan web dikerjakan oleh orang dan kelompok yang berbeda.</Myth>
  </>,
  coba: <>
    <p>Banyak orang di sekitarmu mengalami masa ketika internet baru mulai digunakan di Indonesia. Kamu bisa mempelajari sejarahnya dari pengalaman mereka.</p>
    <ol className={css.steps}>
      <li>Pilih seseorang yang sudah dewasa pada 1990-an atau awal 2000-an, misalnya orang tua atau guru.</li>
      <li>Tanyakan kapan dan di mana ia pertama kali menggunakan internet.</li>
      <li>Tanyakan berapa lama waktu yang dibutuhkan untuk menampilkan sebuah gambar.</li>
    </ol>
    <Reveal ask="Dahulu, gambar di halaman web sering muncul sedikit demi sedikit dari atas ke bawah. Berdasarkan penjelasan di Bab 1, mengapa hal itu terjadi?">Data gambar diterima dalam banyak paket. Karena sambungannya lambat, browser menampilkan bagian yang sudah diterima sambil menunggu paket berikutnya.</Reveal>
  </>,
  cek: <>
    <Question ask="Apa keuntungan membagi data menjadi paket dibandingkan menggunakan satu jalur khusus untuk setiap komputer?" options={[
      { say: "Satu jalur dapat digunakan bersama", right: true, why: "Saat satu komputer tidak mengirim data, jalur tersebut dapat digunakan untuk paket dari komputer lain." },
      { say: "Ukuran datanya menjadi lebih kecil", why: "Pembagian menjadi paket tidak mengurangi ukuran data. Setiap paket justru membutuhkan keterangan tambahan." },
    ]} />
    <Question ask="Mengapa semua komputer di ARPANET beralih ke TCP/IP pada hari yang sama?" options={[
      { say: "Agar komputernya bekerja lebih cepat", why: "Yang diganti adalah aturan komunikasinya, bukan kemampuan komputernya." },
      { say: "Agar tetap dapat berkomunikasi", right: true, why: "Komputer yang menggunakan aturan lama akan sulit berkomunikasi dengan komputer yang sudah menggunakan TCP/IP." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>ARPANET dibuat agar komputer di berbagai tempat dapat digunakan bersama.</li>
      <li>Pembagian data menjadi paket memungkinkan satu jalur dipakai oleh banyak komputer.</li>
      <li>TCP/IP memungkinkan jaringan yang berbeda saling terhubung.</li>
      <li>DNS dibuat karena satu daftar nama tidak lagi memadai.</li>
      <li>Web dirilis untuk umum pada 1991 dan mendorong pertumbuhan jumlah pengguna internet.</li>
    </ul>
    <p>Bab berikutnya membahas perkembangan internet di Indonesia.</p>
  </>,
  sumber: <>
    <p>Jumlah komputer pada Gambar 3.1 adalah perkiraan. Data 1983 diambil pada bulan Agustus, data 1990 pada bulan Oktober, dan data 1997 pada bulan Juli.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["login", "hour", "four", "parallel", "flag", "table", "hosts", "released", "billions"] };
