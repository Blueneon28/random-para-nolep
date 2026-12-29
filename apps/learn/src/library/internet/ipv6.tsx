import type { CSSProperties } from "react";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const SHORTER = ["2001:0db8:0000:0000:0000:0000:0000:0025", "2001:db8:0:0:0:0:0:25", "2001:db8::25"];
const USERS: [where: string, percent: number][] = [["Indonesia", 26], ["Rata-rata Asia", 41]];

const body: Text["body"] = {
  panjang: <>
    <p>IPv6 adalah versi Internet Protocol yang dibuat untuk menggantikan IPv4. Perbedaan terbesarnya adalah panjang alamat. Alamat IPv4 terdiri dari 32 bit, sedangkan alamat IPv6 terdiri dari 128 bit.<Citation id="ipv6Bits" /></p>
    <p>Setiap tambahan satu bit membuat jumlah alamat menjadi dua kali lipat. Karena ada tambahan 96 bit, jumlah alamat IPv6 jauh lebih banyak daripada IPv4. Jumlahnya sekitar 340 triliun triliun triliun. Dengan jumlah sebanyak ini, setiap perangkat di dunia dapat memiliki alamat sendiri.</p>
    <p>Kamu mungkin bertanya mengapa tidak ada IPv5. Nomor versi 5 pernah digunakan untuk sebuah protokol percobaan, sehingga nomor itu tidak dipakai lagi.</p>
  </>,
  tulis: <>
    <p>Jika ditulis seperti IPv4, alamat IPv6 akan terdiri dari 16 bilangan. Agar lebih ringkas, alamat ini ditulis dengan bilangan heksadesimal seperti alamat MAC di Bab 12. Alamatnya dibagi menjadi delapan kelompok yang dipisahkan dengan titik dua. Setiap kelompok berisi empat lambang.<Citation id="ipv6Write" /></p>
    <p>Alamat yang panjang sering memuat banyak angka nol. Karena itu, ada dua aturan untuk memendekkannya, seperti yang ditunjukkan di Gambar 17.1.</p>
    <Figure number="17.1" caption="Satu alamat IPv6 yang ditulis dengan tiga cara. Ketiganya menunjuk alamat yang sama.">
      <Stages steps={[
        { next: "Hapus nol di depan", say: "Alamat lengkap terdiri dari delapan kelompok." },
        { next: "Gabungkan kelompok nol", say: "Angka nol di depan setiap kelompok boleh dihapus. Kelompok yang seluruhnya nol ditulis dengan satu nol." },
        { next: "Ulangi dari awal", say: "Deretan kelompok nol yang paling panjang diganti dengan dua titik dua." },
      ]} show={(at) => <p className={css.address}>{SHORTER[at]!.split(":").map((group, i) => <span key={i}>{i > 0 && ":"}{group}<wbr /></span>)}</p>} />
    </Figure>
    <p>Tanda “::” hanya boleh digunakan satu kali dalam satu alamat. Jika digunakan dua kali, tidak dapat diketahui berapa kelompok nol yang diwakili oleh setiap tanda. Dengan satu tanda, jumlahnya dapat dihitung karena seluruh alamat harus terdiri dari delapan kelompok.</p>
  </>,
  bersama: <>
    <p>IPv4 dan IPv6 tidak dapat berkomunikasi secara langsung. Bentuk paketnya berbeda, dan alamat 128 bit tidak dapat dimasukkan ke dalam ruang 32 bit. Karena itu, peralihan ke IPv6 tidak dapat dilakukan dengan mengganti router di beberapa tempat saja.</p>
    <p>Cara peralihan yang paling umum adalah menjalankan keduanya bersamaan. Cara ini disebut <i>dual stack</i>.<Citation id="dual" /> HP yang menggunakan dual stack memiliki alamat IPv4 dan alamat IPv6 sekaligus.</p>
    <Figure number="17.2" caption="Protokol yang digunakan HP dengan dual stack. Pilih jenis alamat yang dimiliki situs.">
      <Pick label="Alamat yang dimiliki situs" options={[
        { name: "IPv4 dan IPv6", show: <><p><b>HP mencoba IPv6 terlebih dahulu.</b></p><p>Jika IPv6 belum berhasil dalam waktu singkat, HP juga mencoba IPv4. Sambungan yang berhasil lebih dulu akan digunakan.</p></> },
        { name: "Hanya IPv4", show: <><p><b>HP menggunakan IPv4.</b></p><p>Situs ini tidak dapat dibuka melalui IPv6. Selama masih banyak situs seperti ini, IPv4 tetap dibutuhkan.</p></> },
      ]} />
    </Figure>
    <p>Waktu tunggu yang disarankan sebelum mencoba alamat berikutnya adalah 250 milidetik.<Citation id="eyeballs" /> Waktu ini cukup singkat, sehingga pengguna biasanya tidak menyadari bahwa salah satu jalur sedang bermasalah.</p>
  </>,
  sendiri: <>
    <p>Pada IPv4, alamat perangkat biasanya diberikan oleh router. Pada IPv6, perangkat dapat menyusun alamatnya sendiri. Router hanya mengumumkan bagian depan alamat yang berlaku di jaringan itu. Setelah itu, perangkat menambahkan bagian belakangnya.<Citation id="slaac" /></p>
    <p>Sebelum menggunakan alamat tersebut, perangkat bertanya kepada perangkat lain di jaringan yang sama. Jika tidak ada yang menjawab, alamat itu belum digunakan dan dapat dipakai.</p>
    <p>Bagian belakang alamat IPv6 pernah dibuat dari alamat MAC. Akibatnya, sebuah perangkat dapat dikenali di setiap jaringan yang dikunjunginya, karena bagian belakang alamatnya selalu sama. Untuk mengurangi pelacakan, perangkat sekarang dapat menggunakan bagian belakang yang acak dan menggantinya secara berkala.<Citation id="temporary" /></p>
  </>,
  sebar: <>
    <p>IPv6 sudah tersedia sejak lama, tetapi penggunaannya belum merata. Menurut Internet Society, sekitar 26% pengguna internet di Indonesia dapat menggunakan IPv6 pada 2026. Angka ini masih di bawah rata-rata Asia.<Citation id="pulse6" /></p>
    <Figure number="17.3" caption="Pengguna internet yang dapat menggunakan IPv6 pada 2026.">
      <dl className={css.bars}>{USERS.map(([where, percent]) => <div key={where}><dt>{where}</dt><dd style={{ "--part": percent / 100 } as CSSProperties}>{percent}%</dd></div>)}</dl>
    </Figure>
    <p>Ada beberapa alasan mengapa peralihan ini berlangsung lambat. ISP, pemilik situs, dan pembuat perangkat harus sama-sama mendukung IPv6. Sementara itu, IPv4 masih dapat digunakan dengan bantuan NAT, sehingga banyak pihak belum merasa perlu untuk segera beralih.</p>
  </>,
  kira: <>
    <Myth thought="IPv6 selalu lebih cepat daripada IPv4.">Kecepatannya bergantung pada jalur dan kapasitas jaringan. Manfaat utama IPv6 adalah jumlah alamatnya, bukan kecepatannya.</Myth>
    <Myth thought="IPv4 akan dimatikan pada tanggal tertentu.">Tidak ada tanggal seperti itu. IPv4 dan IPv6 digunakan bersamaan sampai IPv4 tidak lagi dibutuhkan.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat memeriksa apakah jaringanmu mendukung IPv6.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP ke Wi-Fi, lalu cari “tes IPv6” di browser dan buka salah satu situs pengujinya.</li>
      <li>Perhatikan apakah situs itu menampilkan alamat yang berisi titik dua.</li>
      <li>Matikan Wi-Fi, gunakan data seluler, lalu ulangi pengujiannya.</li>
    </ol>
    <Reveal ask="Mengapa hasil Wi-Fi dan data seluler dapat berbeda?">Keduanya mungkin menggunakan penyedia yang berbeda, dan setiap penyedia menentukan sendiri kapan mendukung IPv6. Router di rumah juga perlu mendukung IPv6 dan mengaktifkannya.</Reveal>
  </>,
  cek: <>
    <Question ask="Manakah bentuk pendek yang benar dari 2001:0db8:0000:0000:0000:0000:0000:0007?" options={[
      { say: "2001:db8::7", right: true, why: "Nol di depan dihapus, dan deretan kelompok nol diganti dengan dua titik dua." },
      { say: "2001:db8:7", why: "Tanpa tanda “::”, alamat ini hanya terdiri dari tiga kelompok. Kelompok nol yang dihilangkan harus ditandai." },
    ]} />
    <Question ask="Sebuah situs hanya memiliki alamat IPv4. Apakah HP yang menggunakan dual stack dapat membukanya?" options={[
      { say: "Dapat", right: true, why: "HP dengan dual stack masih memiliki alamat IPv4, sehingga dapat menghubungi situs itu melalui IPv4." },
      { say: "Tidak dapat", why: "Dual stack berarti HP menggunakan IPv4 dan IPv6 bersamaan. Lihat pilihan kedua di Gambar 17.2." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Alamat IPv6 terdiri dari 128 bit, sehingga jumlahnya jauh lebih banyak daripada IPv4.</li>
      <li>Alamat IPv6 ditulis dalam delapan kelompok heksadesimal dan dapat dipendekkan dengan “::”.</li>
      <li>IPv4 dan IPv6 tidak dapat berkomunikasi langsung, sehingga keduanya dijalankan bersamaan.</li>
      <li>Perangkat dapat menyusun alamat IPv6 sendiri dan menggantinya secara berkala.</li>
    </ul>
    <p>Pada jaringan IPv4, perangkat tidak menyusun alamatnya sendiri. Bab berikutnya menjelaskan bagaimana router memberikan alamat kepada setiap perangkat.</p>
  </>,
  sumber: <>
    <p>Alamat yang dimulai dengan 2001:db8 disediakan untuk contoh. Jumlah alamat IPv6 dihitung dari 2 pangkat 128.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["ipv6Bits", "ipv6Write", "dual", "eyeballs", "slaac", "temporary", "pulse6"] };
