import { Lookup } from "../Lookup";
import { useState } from "react";
import { Bibliography, Citation } from "./InternetSources";
import { usePlayback } from "./playback";
import css from "../LibraryReader.module.css";

function movePhoto(path: HTMLDivElement, progress: number) {
  path.style.setProperty("--travel", (progress * 100) + "%");
}

export function Delivery() {
  const [leg, setLeg] = useState(0);
  const { ref, phase, play, pause, reset } = usePlayback(2100, movePhoto);
  const arrived = phase === "done" ? leg : Math.max(0, leg - 1);
  const moving = phase === "playing" || phase === "paused";
  function advance() {
    if (leg === 2) {
      setLeg(0);
      reset();
    } else {
      setLeg(leg + 1);
      play();
    }
  }
  return <div className={css.delivery}>
    <p><strong>Simulasi.</strong> Ikuti salinan foto. Gambar ini hanya menunjukkan siapa yang menyimpan foto di tiap langkah.</p>
    <div className={css.path} ref={ref} data-leg={leg}>
      <span><i className={css.phone} data-full="true" />Moci</span>
      <span><i className={css.server} data-full={arrived >= 1} />Server</span>
      <span><i className={css.phone} data-full={arrived === 2} />Nala</span>
      {moving && <i className={css.travel} aria-hidden="true" />}
    </div>
    <p aria-live="polite">{moving
      ? leg === 1 ? "Moci mengirim foto ke server." : "Nala mengambil foto dari server."
      : [
        "Foto masih di ponsel Moci.",
        "Server sudah menyimpan salinan. Nala belum mengambilnya.",
        "Sekarang Nala juga punya salinan foto bulan.",
      ][arrived]}</p>
    <button onClick={moving ? phase === "playing" ? pause : play : advance}>
      {moving ? phase === "playing" ? "Jeda" : "Lanjutkan" : ["Kirim foto", "Ambil sebagai Nala", "Ulangi"][leg]}
    </button>
  </div>;
}

export function Question() {
  const [answer, choose] = useState("");
  return <div className={css.delivery}>
    <button onClick={() => choose("yes")}>Bisa</button>{" "}
    <button onClick={() => choose("no")}>Tidak bisa</button>
    <p aria-live="polite">{answer && (answer === "yes" ? "Betul! Server masih menyimpan foto dan Nala punya izin untuk mengambilnya." : "Coba lagi. Apakah satu-satunya salinan ada di ponsel Moci?")}</p>
  </div>;
}

export const opening = <><p>Moci memotret bulan dari jendela kamarnya. Ia ingin Nala, sahabatnya di kota lain, melihat bulan yang sama.</p>
      <div className={css.picture} role="img" aria-label="Bulan sabit di atas kota tempat Moci tinggal" />
      <p>Saat Moci menekan kirim, ponsel Nala ternyata mati. Ke mana perginya foto itu?</p></>;

export const delivery = <>
  <p>Bayangkan Moci menitipkan cetakan foto di sebuah loket. Nala bisa datang nanti untuk mengambilnya. Begitulah cara kerja layanan dalam cerita ini.</p>
  <p>Di balik loket digital itu ada program yang menerima permintaan dan mengirim balasan. Dalam percakapan ini, program itu berperan sebagai <Lookup word="server" />.<Citation id="roles" /></p>
</>;

export const data = <>
  <p>Di layar Moci, foto bulan tampak utuh. Untuk mengirim foto sebesar itu, ponselnya membagi data foto menjadi bagian-bagian kecil. Tiap bagian menumpang dalam sebuah <Lookup word="paket" />.<Citation id="segments" /></p>
  <p>Di persimpangan jaringan ada perangkat yang meneruskan paket ke arah tujuannya. Namanya <Lookup word="router" />.<Citation id="packets" /></p>
  <p>Bagaimana router tahu ke mana harus meneruskan paket? Coba bayangkan alamat pada amplop. Di jaringan yang dipakai Moci, bagian awal setiap paket memuat alamat tujuan.<Citation id="address" /></p>
</>;

export const receive = <>
  <p>Nala menyalakan ponsel dan membuka percakapan dengan Moci. Aplikasinya meminta foto di alamat yang diberikan layanan itu.</p>
  <p>Di layanan ini, aplikasi dan server mengikuti aturan bernama <Lookup word="HTTP" />. Untuk meminta data di suatu alamat, aplikasi bisa memakai perintah <Lookup word="GET" />.<Citation id="get" /></p>
  <p>Kalau orang lain tahu alamatnya, bisakah ia ikut melihat foto? Belum tentu. Server bisa menolak permintaan yang dipahaminya, misalnya dengan balasan bernomor 403.<Citation id="denied" /></p>
</>;

export const client = <>
  <p>Di cerita ini, Moci memberi Nala izin untuk melihat foto. Server memeriksa izin itu lalu mengirim data foto ke aplikasi Nala.</p>
  <p>Aplikasi Nala yang mengirim permintaan berperan sebagai <Lookup word="klien" />. Program yang melayaninya berperan sebagai server.<Citation id="roles" /></p>
  <p>Tadi Moci mengirim foto. Sekarang Nala mengambilnya. Keduanya memakai aplikasi yang bertindak sebagai klien karena keduanya meminta layanan.</p>
</>;

export const quiz = <>
  <p>Sekarang giliran ponsel Moci yang kehabisan baterai. Nala ingin mengunduh foto itu lagi.</p>
  <p>Server masih menyimpan fotonya. Nala masih punya izin dan bisa terhubung ke server. Bisakah Nala mengambil foto saat ponsel Moci mati?</p>
</>;

export const moon = <>
  <div className={css.picture} aria-hidden="true" />
  <p>“Di sini mendung,” tulis Nala. “Untung kamu kirim fotonya!”</p>
  <p>Pagi harinya Moci membaca balasan itu. Saat ponselnya mati semalam, server tetap bisa melayani permintaan Nala.</p>
  <p>Bagaimana kalau foto hanya tersimpan di ponsel Moci? Nala harus menunggu sampai ponsel itu bisa dihubungi lagi.</p>
</>;

export const sources = <>
  <p>Loket dan amplop tadi adalah perumpamaan. Simulasi hanya menunjukkan tempat salinan foto disimpan. Untuk perjalanan data di antaranya, contoh ini memakai dua aturan. TCP mengatur pengiriman aliran data, sedangkan IPv6 mengatur bentuk dan pengalamatan paket.</p>
  <p>Dalam cerita ini, layanan menyimpan foto dan memeriksa izin Nala. Aplikasi lain bisa punya cara penyimpanan dan aturan akses yang berbeda.</p>
  <Bibliography />
</>;
