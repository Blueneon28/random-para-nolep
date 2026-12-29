import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Figure, Myth, Pick, Question, Reveal, Stages } from "./Kit";
import css from "./Kit.module.css";

const NOTES: [inside: string, outside: string][] = [["192.168.1.5 : 50001", "203.0.113.7 : 40001"], ["192.168.1.8 : 50001", "203.0.113.7 : 40002"]];
const Hops = ({ stops }: { stops: [name: string, address: string][] }) => (
  <ol className={css.route}>{stops.map(([name, address]) => <li key={name}><b>{name}</b><span>{address}</span></li>)}</ol>
);

const body: Text["body"] = {
  satu: <>
    <p>Sebuah rumah dapat memiliki belasan perangkat, tetapi ISP biasanya hanya memberikan satu alamat IPv4. Perangkat di dalam rumah menggunakan alamat pribadi seperti 192.168.1.5. Alamat pribadi tidak dapat digunakan di internet karena alamat yang sama juga dipakai di banyak rumah lain.</p>
    <p>Jika HP mengirim paket dengan alamat pengirim 192.168.1.5, server tidak akan mengetahui ke rumah mana jawabannya harus dikirim. Karena itu, <Lookup word="router" /> mengganti alamat pengirim pada setiap paket yang keluar dengan alamat dari ISP. Proses ini disebut NAT, singkatan dari <i>Network Address Translation</i>.</p>
  </>,
  catat: <>
    <p>Mengganti alamat saja belum cukup. Ketika jawaban datang, semua paket memiliki tujuan yang sama, yaitu alamat router. Router harus dapat menentukan perangkat mana yang menunggu jawaban itu.</p>
    <p>Untuk itu, router menggunakan nomor port. Seperti disebutkan di Bab 5, nomor port terdapat di dalam keterangan TCP. Nomor ini menandai sambungan milik sebuah aplikasi dan akan dibahas lengkap di Bab 28. Nomor port berbeda dengan port pada switch, yang merupakan lubang untuk kabel.</p>
    <p>Router memberikan nomor port yang berbeda untuk setiap sambungan, lalu mencatatnya di sebuah tabel.<Citation id="napt" /> Isi tabel tersebut dapat dilihat di Gambar 19.1.</p>
    <Figure number="19.1" caption="Tabel NAT di router. Angka setelah tanda titik dua adalah nomor port.">
      <Stages steps={[
        { next: "HP membuka situs", say: "Belum ada sambungan yang dicatat." },
        { next: "Laptop membuka situs", say: "Router mengganti alamat HP dan mencatat pasangannya." },
        { next: "Jawaban datang", say: "Laptop kebetulan menggunakan nomor port yang sama dengan HP. Router memberikan nomor luar yang berbeda." },
        { next: "Ulangi dari awal", say: "Jawaban ditujukan ke port 40001. Menurut tabel, jawaban itu milik HP, sehingga router meneruskannya ke 192.168.1.5." },
      ]} show={(at) => <table className={css.table}>
        <thead><tr><th scope="col">Di dalam rumah</th><th scope="col">Di internet</th></tr></thead>
        <tbody>{NOTES.map(([inside, outside], i) => <tr key={inside}><td>{i < at ? inside : "Kosong"}</td><td>{i < at && outside}</td></tr>)}</tbody>
      </table>} />
    </Figure>
    <p>Catatan di dalam tabel tidak disimpan selamanya. Setelah sebuah sambungan selesai atau tidak digunakan selama beberapa waktu, router menghapusnya agar nomor port dapat digunakan kembali.</p>
  </>,
  luar: <>
    <p>NAT bekerja dengan baik ketika sambungan dimulai dari dalam rumah. Keadaannya berbeda jika sambungan dimulai dari luar. Router tidak memiliki catatan untuk paket tersebut, sehingga tidak mengetahui perangkat mana yang dituju. Paket itu biasanya dibuang.</p>
    <p>Hal ini menjadi masalah jika kamu ingin menjalankan server di rumah, misalnya server permainan untuk teman-temanmu. Salah satu penyelesaiannya adalah <i>port forwarding</i>. Pemilik router membuat catatan tetap, misalnya semua paket untuk port 25565 diteruskan ke laptop.</p>
    <p>Port forwarding perlu digunakan dengan hati-hati, karena siapa pun di internet dapat menghubungi perangkat yang dibuka. Hapus pengaturannya jika sudah tidak diperlukan.</p>
  </>,
  ganda: <>
    <p>Karena alamat IPv4 terbatas, banyak ISP juga menggunakan NAT di jaringannya sendiri. Dengan cara ini, banyak pelanggan berbagi satu alamat internet. NAT di jaringan ISP disebut <i>carrier-grade NAT</i> atau CGNAT.</p>
    <Figure number="19.2" caption="Alamat pengirim pada paket Moci di setiap bagian perjalanan.">
      <Pick label="Tempat NAT" options={[
        { name: "NAT di rumah", show: <Hops stops={[["HP", "192.168.1.5"], ["Setelah router di rumah", "203.0.113.7, alamat milik rumah Moci"], ["Diterima server", "203.0.113.7"]]} /> },
        { name: "Ditambah CGNAT", show: <Hops stops={[["HP", "192.168.1.5"], ["Setelah router di rumah", "100.64.0.9, alamat di dalam jaringan ISP"], ["Setelah router ISP", "203.0.113.7, alamat bersama banyak pelanggan"], ["Diterima server", "203.0.113.7"]]} /> },
      ]} />
    </Figure>
    <p>Kelompok alamat 100.64.0.0/10 disediakan khusus untuk keperluan ini.<Citation id="shared" /> Jadi, jika alamat internet yang tertulis di pengaturan router dimulai dengan 100.64 sampai 100.127, ISP kemungkinan besar menggunakan CGNAT.</p>
    <p>CGNAT dapat menimbulkan beberapa masalah. Port forwarding di router rumah tidak berfungsi, karena paket dari luar sudah berhenti di jaringan ISP. Beberapa permainan daring juga gagal menghubungkan dua pemain yang menggunakan alamat internet yang sama.<Citation id="cgnHarm" /></p>
  </>,
  untung: <>
    <p>Keuntungan utama NAT adalah penghematan alamat. Tanpa NAT, persediaan IPv4 sudah lama tidak mencukupi. NAT juga membuat perangkat di rumah tidak dapat dihubungi secara langsung dari internet, kecuali jika pemiliknya mengizinkan.</p>
    <p>Kekurangannya, alamat IP tidak lagi menunjuk satu perangkat dari ujung ke ujung. Router juga harus mengingat setiap sambungan.<Citation id="natCost" /> Aplikasi yang menghubungkan dua pengguna secara langsung, misalnya panggilan video, memerlukan cara tambahan agar kedua perangkat dapat saling menemukan.</p>
    <p>Dengan IPv6, setiap perangkat dapat memiliki alamat internet sendiri, sehingga NAT tidak diperlukan. Perlindungan dari luar kemudian dikerjakan oleh <i>firewall</i>, yaitu bagian yang memeriksa dan menolak paket yang tidak diizinkan.</p>
  </>,
  kira: <>
    <Myth thought="NAT melindungi rumah dari semua serangan.">NAT hanya menahan sambungan yang dimulai dari luar. NAT tidak dapat mencegah pengguna membuka situs palsu atau memasang aplikasi yang berbahaya.</Myth>
    <Myth thought="Satu alamat IP di internet berarti satu orang.">Satu alamat dapat digunakan oleh seluruh anggota keluarga. Dengan CGNAT, satu alamat bahkan dapat digunakan oleh banyak rumah.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat melihat bahwa beberapa perangkat menggunakan satu alamat internet.</p>
    <ol className={css.steps}>
      <li>Hubungkan HP dan laptop ke Wi-Fi yang sama.</li>
      <li>Cari “alamat IPv4 saya” di browser pada kedua perangkat, lalu bandingkan hasilnya.</li>
      <li>Bandingkan juga dengan alamat IPv4 di keterangan jaringan masing-masing perangkat.</li>
    </ol>
    <Reveal ask="Alamat mana yang sama, dan alamat mana yang berbeda?">Alamat yang ditampilkan situs sama karena router menggantinya dengan satu alamat internet. Alamat di keterangan jaringan berbeda karena setiap perangkat memiliki alamat sendiri di dalam rumah.</Reveal>
  </>,
  cek: <>
    <Question ask="HP dan laptop membuka situs yang sama pada saat yang bersamaan. Bagaimana router mengetahui jawaban mana yang milik HP?" options={[
      { say: "Dari nomor port yang dicatat di tabel", right: true, why: "Setiap sambungan memperoleh nomor port luar yang berbeda, dan router mencatat pemiliknya." },
      { say: "Dari alamat 192.168.1.5 di dalam jawaban", why: "Server tidak mengetahui alamat itu, karena router sudah menggantinya sebelum paket keluar." },
    ]} />
    <Question ask="Port forwarding di router rumah sudah benar, tetapi temanmu tetap tidak dapat terhubung ke server permainanmu. Alamat internet di router adalah 100.64.0.9. Apa penyebabnya?" options={[
      { say: "ISP menggunakan CGNAT", right: true, why: "Alamat itu hanya berlaku di jaringan ISP. Paket dari luar berhenti di NAT milik ISP. Kamu dapat menanyakan alamat IPv4 publik kepada ISP." },
      { say: "Kata sandi Wi-Fi salah", why: "Kata sandi Wi-Fi hanya digunakan untuk terhubung ke jaringan rumah. Perhatikan alamat internet di router." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>NAT mengganti alamat pribadi dengan alamat internet ketika paket keluar dari rumah.</li>
      <li>Router mencatat nomor port agar jawaban dapat diteruskan ke perangkat yang tepat.</li>
      <li>Sambungan yang dimulai dari luar memerlukan port forwarding.</li>
      <li>CGNAT membuat banyak pelanggan ISP berbagi satu alamat internet.</li>
    </ul>
    <p>Sampai di sini, setiap perangkat sudah memiliki alamat. Namun, kita jarang mengetik alamat IP untuk membuka situs. Bab berikutnya menjelaskan bagaimana sebuah nama diubah menjadi alamat.</p>
  </>,
  sumber: <>
    <p>Alamat dan nomor port di bab ini hanya contoh. Router yang sebenarnya juga mencatat keterangan lain, misalnya jenis protokolnya.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["napt", "shared", "cgnHarm", "natCost"] };
