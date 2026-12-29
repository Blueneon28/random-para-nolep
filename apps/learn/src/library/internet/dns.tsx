import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const ASKED: [who: string, answer: string][] = [
  ["Resolver", "Belum mengetahui alamat foto.contoh."],
  ["Server akar", "Tanyakan kepada server untuk .contoh."],
  ["Server .contoh", "Tanyakan kepada server untuk foto.contoh."],
  ["Server foto.contoh", "Alamatnya 203.0.113.25."],
];

const body: Text["body"] = {
  nama: <>
    <p>Di Bab 1, HP Moci mengirim foto ke server bernama foto.contoh. Router tidak dapat menggunakan nama ini, karena paket hanya memuat alamat IP. Nama tersebut harus diubah menjadi alamat terlebih dahulu. Tugas ini dikerjakan oleh <Lookup word="DNS" after="," /> singkatan dari <i>Domain Name System</i>.</p>
    <p>Nama digunakan karena dua alasan. Pertama, nama lebih mudah diingat daripada deretan angka. Kedua, alamat dapat berubah tanpa memengaruhi pengguna. Jika pemilik situs memindahkan servernya, ia cukup mengubah alamat di DNS. Pengguna tetap memakai nama yang sama.</p>
  </>,
  pohon: <>
    <p>Tidak ada satu komputer yang menyimpan semua nama di internet. Jumlahnya terlalu banyak dan selalu berubah. Karena itu, nama disusun secara bertingkat, dan setiap tingkat dikelola oleh pihak yang berbeda.</p>
    <p>Susunan ini dibaca dari kanan ke kiri.<Citation id="dnsTree" /> Contohnya adalah id.wikipedia.org. Bagian paling kanan, yaitu org, disebut <i>top-level domain</i> atau TLD. Di sebelah kirinya terdapat wikipedia, yaitu nama yang didaftarkan oleh pemiliknya. Bagian paling kiri, id, dibuat sendiri oleh pemilik tersebut untuk Wikipedia berbahasa Indonesia.</p>
    <p>Di atas semua TLD terdapat satu tingkat lagi yang disebut akar atau <i>root</i>. Tingkat ini tidak terlihat di alamat situs. Tugasnya adalah menunjukkan server yang mengelola setiap TLD.</p>
  </>,
  tanya: <>
    <p>HP tidak menelusuri susunan nama itu sendiri. HP bertanya kepada sebuah server yang disebut <i>resolver</i>. Resolver mencari jawabannya, lalu memberikan hasil akhirnya kepada HP.<Citation id="resolver" /> Resolver biasanya disediakan oleh ISP, tetapi pengguna juga dapat memilih resolver lain.</p>
    <p>Jika belum mengetahui jawabannya, resolver bertanya kepada beberapa server secara berurutan. Setiap server menunjukkan server berikutnya yang lebih mengetahui nama itu. Urutannya ditunjukkan di Gambar 20.1.</p>
    <Figure number="20.1" caption="Pencarian alamat foto.contoh oleh resolver.">
      <Stages steps={[
        { next: "Tanya server akar", say: "HP bertanya kepada resolver: berapa alamat foto.contoh?" },
        { next: "Tanya server .contoh", say: "Server akar tidak mengetahui alamatnya, tetapi mengetahui pengelola .contoh." },
        { next: "Tanya server foto.contoh", say: "Server .contoh mengetahui server yang menyimpan data foto.contoh." },
        { next: "Ulangi dari awal", say: "Server terakhir memiliki jawabannya. Resolver mengirimkan alamat itu kepada HP." },
      ]} show={(at) => <ol className={css.progress}>{ASKED.map(([who, answer], i) => <li key={who} data-done={i <= at}><b>{who}.</b> {i <= at && answer}</li>)}</ol>} />
    </Figure>
    <p>Server terakhir disebut server otoritatif, karena menyimpan data asli dari nama tersebut. Data di server inilah yang diubah oleh pemilik situs ketika alamatnya berganti.</p>
  </>,
  simpan: <>
    <p>Pencarian lengkap tidak dilakukan setiap kali. Resolver menyimpan jawaban yang sudah diperoleh. Jika pengguna lain menanyakan nama yang sama, resolver dapat langsung menjawab. HP dan browser juga menyimpan jawaban untuk sementara.</p>
    <p>Lama penyimpanannya ditentukan oleh pemilik nama melalui nilai yang disebut TTL, singkatan dari <i>time to live</i>. Nilai ini ditulis dalam detik.<Citation id="ttl" /> Misalnya, TTL 3600 berarti jawaban boleh disimpan selama satu jam.</p>
    <p>TTL menjelaskan mengapa perubahan alamat tidak langsung berlaku untuk semua orang. Selama satu jam setelah perubahan, sebagian resolver masih menggunakan alamat lama. Karena itu, pengelola situs biasanya menurunkan nilai TTL sebelum memindahkan server, dan membiarkan server lama tetap menyala selama beberapa waktu.</p>
  </>,
  catatan: <>
    <p>DNS tidak hanya menyimpan alamat situs. Satu nama dapat memiliki beberapa catatan dengan jenis yang berbeda.<Citation id="records" /> Jenis yang sering digunakan dapat dilihat di Gambar 20.2.</p>
    <Figure number="20.2" caption="Beberapa jenis catatan DNS.">
      <table className={css.table}>
        <thead><tr><th scope="col">Jenis</th><th scope="col">Isi</th></tr></thead>
        <tbody>
          <tr><td>A</td><td>Alamat IPv4</td></tr>
          <tr><td>AAAA</td><td>Alamat IPv6</td></tr>
          <tr><td>CNAME</td><td>Nama lain yang harus dicari sebagai gantinya</td></tr>
          <tr><td>MX</td><td>Server yang menerima email untuk nama ini</td></tr>
          <tr><td>NS</td><td>Server yang menyimpan data nama ini</td></tr>
          <tr><td>TXT</td><td>Teks, misalnya untuk membuktikan kepemilikan nama</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Dengan catatan yang terpisah, situs dan email dapat dikelola oleh perusahaan yang berbeda meskipun menggunakan nama yang sama. HP dengan dual stack biasanya menanyakan catatan A dan AAAA sekaligus.</p>
  </>,
  akar: <>
    <p>Semua pencarian yang belum tersimpan dimulai dari server akar. Server akar memiliki 13 nama, dari huruf a sampai m, yang dikelola oleh beberapa lembaga.<Citation id="rootNames" /> Angka ini sering disalahartikan sebagai 13 komputer.</p>
    <p>Sebenarnya, setiap nama digunakan oleh banyak server di berbagai negara. Pada Desember 2026, jumlah seluruhnya sekitar 2.060.<Citation id="rootSites" /> Beberapa server dapat menggunakan alamat yang sama, dan jaringan mengirim pertanyaan ke salah satunya, biasanya yang jalurnya paling dekat. Cara ini disebut <i>anycast</i>. Jika satu server rusak, pertanyaan dikirim ke server lain.</p>
  </>,
  rahasia: <>
    <p>Pada awalnya, semua pertanyaan DNS dikirim tanpa enkripsi. Pihak yang berada di jalur pengiriman, misalnya pengelola Wi-Fi umum, dapat melihat nama yang ditanyakan. Jawabannya juga dapat diubah di tengah jalan sehingga pengguna diarahkan ke server yang salah.</p>
    <p>Salah satu cara untuk mengatasinya adalah DNS over HTTPS atau DoH. Pertanyaan dan jawaban DNS dikirim melalui sambungan yang terenkripsi.<Citation id="doh" /> Banyak browser dan HP sudah mendukungnya. Resolver tetap mengetahui nama yang ditanyakan, sehingga pengguna perlu memilih resolver yang dapat dipercaya.</p>
  </>,
  kira: <>
    <Myth thought="Mengganti DNS membuat kecepatan unduh meningkat.">DNS hanya digunakan untuk mencari alamat. Resolver yang lebih cepat dapat mempersingkat waktu sebelum halaman mulai dimuat, tetapi tidak mengubah kecepatan unduhnya.</Myth>
    <Myth thought="Jika situs tidak terbuka karena DNS, servernya pasti mati.">Server mungkin tetap berjalan. HP hanya tidak dapat menemukan alamatnya karena resolver tidak menjawab atau data namanya keliru.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat bertanya langsung kepada DNS. Kamu memerlukan laptop atau komputer.</p>
    <ol className={css.steps}>
      <li>Buka Command Prompt di Windows, atau Terminal di macOS dan Linux.</li>
      <li>Ketik <b>nslookup id.wikipedia.org</b>, lalu tekan Enter.</li>
      <li>Perhatikan dua hal: server yang menjawab dan alamat yang diberikan.</li>
      <li>Ulangi dengan nama yang tidak ada, misalnya <b>nslookup nama-ini-tidak-ada.contoh</b>.</li>
    </ol>
    <Reveal ask="Server apa yang tertulis di bagian atas jawaban?">Itu adalah resolver yang digunakan komputermu. Alamatnya sering sama dengan alamat router, karena router meneruskan pertanyaan DNS ke resolver milik ISP. Untuk nama yang tidak ada, jawabannya menyatakan bahwa nama itu tidak ditemukan.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah situs dipindahkan ke server baru. Beberapa orang masih membuka server lama selama satu jam. Apa penyebabnya?" options={[
      { say: "Alamat lama masih tersimpan di resolver", right: true, why: "Jawaban DNS boleh disimpan sampai TTL-nya habis. Setelah itu, resolver mencari alamat yang baru." },
      { say: "Server akar belum menyimpan alamat situs itu", why: "Server akar tidak menyimpan alamat situs. Server akar hanya menunjukkan server yang mengelola TLD." },
    ]} />
    <Question ask="Situs sebuah toko dapat dibuka, tetapi email ke toko itu tidak sampai. Catatan DNS mana yang perlu diperiksa lebih dahulu?" options={[
      { say: "MX", right: true, why: "Catatan MX menunjukkan server yang menerima email untuk nama itu." },
      { say: "A", why: "Catatan A menunjukkan alamat IPv4. Situsnya dapat dibuka, jadi alamatnya kemungkinan sudah benar." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>DNS mengubah nama menjadi alamat IP dan menyimpan catatan lain, misalnya server email.</li>
      <li>Nama disusun bertingkat dan dibaca dari kanan ke kiri.</li>
      <li>Resolver bertanya kepada server akar, server TLD, dan server otoritatif.</li>
      <li>Jawaban disimpan sementara sesuai dengan nilai TTL.</li>
    </ul>
    <p>DNS dapat menemukan sebuah nama karena nama itu sudah didaftarkan. Bab berikutnya membahas siapa yang berhak menggunakan sebuah nama dan bagaimana cara mendaftarkannya.</p>
  </>,
  sumber: <>
    <p>Nama foto.contoh dan alamatnya hanya contoh. Jumlah server akar dibaca pada 29 Desember 2026 dan dapat berubah setiap saat.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["dnsTree", "resolver", "ttl", "records", "rootNames", "rootSites", "doh"] };
