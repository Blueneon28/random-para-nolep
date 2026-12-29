import type { Lang } from "./i18n";

export type Topic = {
  id: string;
  name: string;
  concept: string;
  question: string;
  answers: string[];
  correct: number;
  hints: string[];
};

// Standalone examples for the landing page. No account or Learn API needed.
export const topics: Topic[] = [
  {
    id: "code", name: "Programming", concept: "Logika program",
    question: "Di Python, nilai awal skor adalah 5. Kalau skor += 2 dijalankan tiga kali, berapa skor akhirnya?",
    answers: ["7", "11", "15"], correct: 1,
    hints: ["7 baru hasil langkah pertama. Tambahkan 2 lagi dua kali.", "Skornya bertambah 2 setiap kali. Urutannya 5, 7, 9, lalu 11.", "Operator += menambahkan nilai di kanan ke skor saat ini. Coba hitung satu langkah dulu."],
  },
  {
    id: "web", name: "Web Development", concept: "Tata letak CSS",
    question: "Tiga tombol tersusun mendatar di dalam flex container. Properti CSS apa yang memberi jarak hanya di antara tombol?",
    answers: ["padding", "width", "gap"], correct: 2,
    hints: ["Padding memberi ruang di dalam tepi elemen. Kita butuh jarak antarelemen.", "Width mengatur lebar tombol. Jarak antartombol bisa diatur langsung di container.", "Pakai gap pada container. Misalnya, gap: 12px memberi jarak 12 piksel di antara tombol."],
  },
  {
    id: "network", name: "Networking", concept: "Nama domain",
    question: "Saat kamu membuka situs, sistem apa yang mencari alamat IP dari nama domain?",
    answers: ["DNS", "HTML", "HTTP"], correct: 0,
    hints: ["DNS memetakan nama domain ke alamat IP yang dipakai perangkat untuk menghubungi server.", "HTML menjelaskan struktur halaman yang ditampilkan browser. Coba lagi.", "HTTP mengatur permintaan dan respons antara browser dan server. Coba lagi."],
  },
  {
    id: "security", name: "Cybersecurity", concept: "Keamanan akun",
    question: "Seseorang mengaku dari tim bantuan dan meminta kode masuk sekali pakai lewat chat. Apa yang kamu lakukan?",
    answers: ["Kirim separuh kodenya", "Tutup chat dan cek lewat aplikasi resmi", "Minta foto kartu pegawainya"], correct: 1,
    hints: ["Jaga seluruh kode tetap rahasia. Apa yang bisa kamu lakukan tanpa membagikannya?", "Kode masuk hanya untuk kamu. Buka aplikasi resmi sendiri kalau ingin memeriksa aktivitas akun.", "Foto kartu pegawai bisa dipalsukan. Pilih cara yang tidak bergantung pada identitas pengirim."],
  },
  {
    id: "linux", name: "Linux & Server", concept: "Navigasi terminal",
    question: "Kamu sedang membuka terminal di server Linux. Perintah apa yang menampilkan lokasi direktori aktif?",
    answers: ["ls", "cd ..", "pwd"], correct: 2,
    hints: ["ls menampilkan isi direktori. Coba cari perintah yang mencetak lokasinya.", "cd .. membawamu naik satu direktori. Kita ingin tetap di lokasi sekarang.", "pwd berarti print working directory. Contoh hasilnya /home/nolep/proyek."],
  },
  {
    id: "ai", name: "AI & ML", concept: "Evaluasi model",
    question: "Model pengenal kucing sangat akurat pada foto latihan. Bagaimana cara menguji apakah model bisa mengenali kucing lain?",
    answers: ["Uji dengan foto baru yang sudah diberi label", "Ulangi tes pada foto latihan", "Ubah nama file foto latihan"], correct: 0,
    hints: ["Bandingkan prediksi dengan label foto yang belum pernah dilihat model saat latihan. Ini menguji kemampuan generalisasi.", "Model bisa saja menghafal contoh latihan. Pilih data lain untuk mengujinya.", "Nama file berubah, tapi gambarnya tetap sama. Model perlu diuji dengan gambar lain."],
  },
];

export const topicsEn: Topic[] = [
  {
    id: "code", name: "Programming", concept: "Program logic",
    question: "In Python, score starts at 5. If score += 2 runs three times, what is the final score?",
    answers: ["7", "11", "15"], correct: 1,
    hints: ["7 is only after the first step. Add 2 two more times.", "The score goes up by 2 each time: 5, 7, 9, then 11.", "The += operator adds the value on the right to the current score. Try counting one step at a time."],
  },
  {
    id: "web", name: "Web Development", concept: "CSS layout",
    question: "Three buttons sit side by side inside a flex container. Which CSS property adds space only between the buttons?",
    answers: ["padding", "width", "gap"], correct: 2,
    hints: ["Padding adds space inside an element's edges. We want space between items.", "Width sets how wide a button is. Spacing between items can be set directly on the container.", "Use gap on the container. For example, gap: 12px puts 12 pixels between each button."],
  },
  {
    id: "network", name: "Networking", concept: "Domain names",
    question: "When you open a website, which system looks up the IP address from its domain name?",
    answers: ["DNS", "HTML", "HTTP"], correct: 0,
    hints: ["DNS maps a domain name to the IP address your device uses to reach the server.", "HTML describes the structure of the page the browser draws. Try again.", "HTTP handles requests and responses between browser and server. Try again."],
  },
  {
    id: "security", name: "Cybersecurity", concept: "Account safety",
    question: "Someone claiming to be support asks for your one-time login code over chat. What should you do?",
    answers: ["Send half the code", "Close the chat and check via the official app", "Ask for a photo of their staff ID"], correct: 1,
    hints: ["Keep the entire code secret. What can you do without sharing any of it?", "Login codes are for you only. Open the official app yourself if you want to check account activity.", "A staff ID photo can be faked. Pick an action that doesn't rely on who the sender claims to be."],
  },
  {
    id: "linux", name: "Linux & Server", concept: "Terminal navigation",
    question: "You're in a terminal on a Linux server. Which command prints your current working directory?",
    answers: ["ls", "cd ..", "pwd"], correct: 2,
    hints: ["ls lists what's inside a directory. Look for the command that prints where you are.", "cd .. moves you up one directory. We want to stay put and see the path.", "pwd stands for print working directory. Example output: /home/nolep/project."],
  },
  {
    id: "ai", name: "AI & ML", concept: "Model evaluation",
    question: "A cat-recognizing model is super accurate on its training photos. How do you test if it can recognize other cats?",
    answers: ["Test it on new labeled photos", "Re-run the test on the training photos", "Rename the training photo files"], correct: 0,
    hints: ["Compare predictions against labels on photos the model has never seen during training. That tests generalization.", "The model may have just memorized the training examples. Pick unseen data to test it.", "Renaming the files doesn't change the pictures. The model needs to be tested on different images."],
  },
];

export const topicsFor = (lang: Lang): Topic[] => (lang === "en" ? topicsEn : topics);
