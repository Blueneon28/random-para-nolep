import { Lookup } from "../../Lookup";
import type { Text } from "../contents";
import { Citation, SourceList } from "../Citation";
import { Pixels, Samples } from "./Drawings";
import { Figure, Myth, Pick, Question, Reveal } from "./Kit";
import css from "./Kit.module.css";

const body: Text["body"] = {
  piksel: <>
    <p>Saat Moci memotret bulan, cahaya yang masuk ke kamera ditangkap oleh sebuah sensor. Permukaan sensor terbagi menjadi jutaan titik kecil, dan setiap titik mengukur cahaya yang diterimanya. Hasil pengukuran inilah yang diubah menjadi angka.</p>
    <p>Foto digital tersusun dari kotak-kotak kecil yang disebut <Lookup word="piksel" after="." /> Setiap piksel hanya memiliki satu warna. Dari jarak biasa, piksel-piksel itu terlihat menyatu menjadi gambar. Pengaruh jumlah piksel terhadap gambar dapat dilihat di Gambar 7.1.</p>
    <Figure number="7.1" caption="Gambar yang sama dengan jumlah piksel yang berbeda.">
      <Pick label="Jumlah piksel" start={1} options={[8, 16, 48].map((across) => ({ name: <>{across} × {across}</>, show: <><Pixels across={across} /><p>{(across * across).toLocaleString("id-ID")} piksel</p></> }))} />
    </Figure>
    <p>Semakin banyak piksel yang digunakan, semakin rinci gambar yang dapat disimpan. Foto dari kamera HP dapat memiliki 4.000 × 3.000 piksel. Jumlahnya 12 juta piksel, yang biasa ditulis sebagai 12 megapiksel.</p>
  </>,
  warna: <>
    <p>Warna setiap piksel juga disimpan sebagai angka. Cara yang umum adalah mencatat banyaknya cahaya merah, hijau, dan biru. Dengan mencampur ketiga warna cahaya ini, layar dapat menampilkan hampir semua warna yang kita lihat pada foto.</p>
    <p>Setiap warna diberi nilai dari 0 sampai 255.<Citation id="rgb" /> Rentang ini sama dengan rentang nilai satu byte, sehingga satu piksel membutuhkan tiga byte. Merah terang, misalnya, ditulis sebagai 255, 0, 0. Kuning ditulis sebagai 255, 255, 0 karena merupakan campuran cahaya merah dan hijau. Hitam ditulis sebagai 0, 0, 0 karena tidak ada cahaya sama sekali.</p>
    <p>Foto dengan 12 juta piksel membutuhkan 12 juta × 3 byte = 36 juta byte, atau 36 MB. Padahal, foto Moci di Bab 1 hanya berukuran 3 MB. Ukurannya lebih kecil karena foto itu sudah dikompresi. Cara kompresi bekerja dibahas di bab berikutnya.</p>
  </>,
  suara: <>
    <p>Suara adalah getaran di udara. Mikrofon mengubah getaran tersebut menjadi sinyal listrik yang naik dan turun secara terus-menerus. Agar dapat disimpan, tinggi sinyal itu diukur berkali-kali dalam jarak waktu yang sama. Setiap hasil pengukuran disebut <Lookup word="sampel" after="." /></p>
    <Figure number="7.2" caption="Garis biru adalah gelombang suara. Garis tegak adalah tinggi gelombang yang diukur dan disimpan.">
      <Pick label="Jumlah pengukuran" start={1} options={[8, 16, 40].map((count) => ({ name: <>{count} kali</>, show: <><Samples count={count} /><p>{count === 8 ? "Pengukuran terlalu jarang, sehingga banyak lekukan yang tidak tercatat." : count === 16 ? "Bentuk umum gelombang mulai terlihat." : "Bentuk gelombang tercatat dengan baik."}</p></> }))} />
    </Figure>
    <p>Pada CD audio, suara diukur 44.100 kali setiap detik.<Citation id="pcm" /> Setiap hasil pengukuran disimpan dalam dua byte, dan rekaman stereo memiliki dua saluran, yaitu kiri dan kanan. Jadi, satu detik suara membutuhkan 44.100 × 2 × 2 = 176.400 byte, dan satu menit membutuhkan sekitar 10,6 MB.</p>
  </>,
  video: <>
    <p>Video adalah rangkaian gambar yang ditampilkan dengan cepat secara berurutan. Jika gambarnya berganti cukup cepat, misalnya 30 kali setiap detik, mata melihatnya sebagai gerakan yang halus. Satu gambar dalam video disebut <i>frame</i>.</p>
    <p>Karena terdiri dari banyak gambar, video membutuhkan data yang sangat besar. Satu frame berukuran 1.920 × 1.080 piksel membutuhkan sekitar 6,2 MB. Dengan 30 frame per detik, satu menit video membutuhkan sekitar 11,2 GB, belum termasuk suaranya. Perbandingannya ditampilkan di Gambar 7.3.</p>
    <Figure number="7.3" caption="Ukuran data sebelum dikompresi.">
      <table className={css.table}>
        <thead><tr><th scope="col">Data</th><th scope="col">Isi</th><th scope="col">Ukuran</th></tr></thead>
        <tbody>
          <tr><td>Foto</td><td>12 juta piksel</td><td>36 MB</td></tr>
          <tr><td>Suara, 1 menit</td><td>44.100 sampel per detik, stereo</td><td>10,6 MB</td></tr>
          <tr><td>Video, 1 menit</td><td>1.920 × 1.080, 30 frame per detik</td><td>11.200 MB</td></tr>
        </tbody>
      </table>
    </Figure>
    <p>Tanpa kompresi, video satu menit tersebut membutuhkan sambungan sekitar 1.500 Mbps agar dapat ditonton langsung lewat internet. Kebanyakan sambungan rumah tidak secepat itu, sehingga video selalu dikompresi sebelum dikirim.</p>
  </>,
  batas: <>
    <p>Mengubah gambar dan suara menjadi angka berarti hanya mencatat sebagian dari keadaan aslinya. Rincian yang lebih kecil dari satu piksel tidak tersimpan, begitu juga perubahan suara yang terjadi di antara dua pengukuran.</p>
    <p>Hal ini bukan masalah selama pengukurannya cukup rapat. Jumlah piksel dan sampel dipilih agar perbedaannya dengan keadaan asli sulit dilihat atau didengar oleh manusia. Keuntungannya, data yang sudah berbentuk angka dapat disalin berkali-kali tanpa mengalami penurunan mutu.</p>
  </>,
  kira: <>
    <Myth thought="Semakin banyak megapiksel, semakin bagus fotonya.">Jumlah piksel hanya menentukan banyaknya rincian yang dapat disimpan. Mutu foto juga dipengaruhi oleh lensa, ukuran sensor, dan cahaya saat memotret.</Myth>
    <Myth thought="Memperbesar foto di layar akan memunculkan rincian baru.">Memperbesar foto hanya memperbesar ukuran pikselnya. Rincian yang tidak tercatat saat memotret tidak dapat dimunculkan kembali hanya dengan memperbesarnya.</Myth>
  </>,
  coba: <>
    <p>Dengan percobaan ini, kamu dapat membandingkan ukuran foto sebelum dan setelah dikompresi.</p>
    <ol className={css.steps}>
      <li>Buka salah satu foto di HP, lalu tampilkan keterangan atau detailnya.</li>
      <li>Catat jumlah pikselnya, misalnya 4.000 × 3.000, dan ukuran filenya.</li>
      <li>Kalikan kedua angka piksel tersebut, lalu kalikan hasilnya dengan 3. Hasilnya adalah ukuran foto dalam byte sebelum dikompresi.</li>
    </ol>
    <Reveal ask="Mengapa hasil perhitungan itu jauh lebih besar daripada ukuran file sebenarnya?">Kamera HP mengompresi foto sebelum menyimpannya, biasanya dalam format JPEG atau HEIC. Cara kerjanya dibahas di Bab 8.</Reveal>
  </>,
  cek: <>
    <Question ask="Sebuah gambar berukuran 100 × 100 piksel. Setiap piksel menggunakan tiga byte. Berapa ukuran gambar itu sebelum dikompresi?" options={[
      { say: "30.000 byte", right: true, why: "Gambar itu memiliki 10.000 piksel, dan setiap piksel membutuhkan tiga byte." },
      { say: "300 byte", why: "Hitung dulu jumlah seluruh piksel, yaitu 100 × 100." },
    ]} />
    <Question ask="Apa yang terjadi jika suara diukur terlalu jarang?" options={[
      { say: "Suaranya menjadi lebih pelan", why: "Keras pelannya suara ditentukan oleh tinggi gelombang, bukan oleh jumlah pengukuran." },
      { say: "Sebagian perubahan suara tidak tercatat", right: true, why: "Perubahan yang terjadi di antara dua pengukuran tidak tersimpan, seperti terlihat di Gambar 7.2." },
    ]} />
  </>,
  ringkas: <>
    <ul className={css.summary}>
      <li>Foto digital tersusun dari piksel, dan setiap piksel menyimpan nilai merah, hijau, dan biru.</li>
      <li>Suara disimpan dengan mengukur tinggi gelombangnya berkali-kali setiap detik.</li>
      <li>Video adalah rangkaian gambar yang ditampilkan secara berurutan bersama suara.</li>
      <li>Tanpa kompresi, ukuran foto dan terutama video sangat besar.</li>
    </ul>
    <p>Bab berikutnya menjelaskan bagaimana ukuran data tersebut dapat dikurangi.</p>
  </>,
  sumber: <>
    <p>Ukuran pada Gambar 7.3 dihitung dari jumlah piksel dan sampel. Gambar 7.1 dan 7.2 dibuat untuk buku ini.</p>
    <SourceList />
  </>,
};

export const text: Text = { body, sources: ["rgb", "pcm"] };
