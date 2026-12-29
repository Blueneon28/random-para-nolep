import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Pesan commit cukup untuk tahu isinya": "The commit message is enough to know what's inside",
    "git diff memperlihatkan baris yang benar-benar berubah": "git diff shows the lines that really changed",
    "Tanda - berarti baris yang dipakai sekarang": "A - marks the line in use now",
    "Tanda - berarti baris itu cuma ada di versi lama": "A - means that line is only in the old version",
    "Tanda + menambah baris, dan baris lamanya tetap ada": "A + adds a line, and the old line stays",
    "Baris - diganti baris +": "The - line is replaced by the + line",
    "git restore memperlihatkan isi file yang lama": "git restore shows the file's old contents",
    "git restore mengganti isi file di folder": "git restore replaces the file's contents in the folder",
    // TwoSigns
    "Baris itu bertanda -, jadi cuma ada di versi lama.":
      "That line has a - sign, so it's only in the old version.",
    "Dua baris: air 2 liter dan air 3 liter":
      "Two lines: air 2 liter and air 3 liter",
    "Dua-duanya tampil supaya bisa dibandingkan. Di versi baru cuma ada yang bertanda +.":
      "Both are shown so you can compare them. Only the + line is in the new version.",
    "Dua tanda di depan baris": "Two signs before the lines",
    "Ini perbandingan dua versi sup.txt. Baris dengan - cuma ada di versi lama. Baris dengan + cuma ada di versi baru.":
      "Here's a comparison of two versions of sup.txt. Lines with - are only in the old version. Lines with + are only in the new version.",
    "Tebak isi baris air di versi baru.":
      "Guess what the air line says in the new version.",
    "Pas.": "Spot on.",
    "Baris 2 liter diganti baris 3 liter. Baris tanpa tanda ada di dua versi.":
      "The 2-liter line was replaced by the 3-liter line. Lines without a sign are in both versions.",
    "Perbandingan sup.txt": "sup.txt comparison",
    "Versi lama": "Old version",
    "Versi baru": "New version",
    "Pilih tebakanmu": "Pick your guess",

    // FindTheSalt
    "Di commit ini yang bertanda - dan + cuma baris kentang. Garamnya masih 1 sendok.":
      "In this commit, only the kentang line has - and +. Salt is still 1 spoon.",
    "Commit ini cuma membuat belanja.txt. sup.txt tidak disentuh.":
      "This commit only created belanja.txt. sup.txt wasn't touched.",
    "Di commit pertama garamnya masih 1 sendok. Salahnya masuk sesudah ini.":
      "In the first commit, salt was still 1 spoon. The mistake came after this.",
    "Kenapa supnya asin?": "Why is the soup so salty?",
    "Garamnya sekarang 11 sendok, padahal resep Nenek 1 sendok. Tekan satu commit untuk melihat baris yang diubahnya.":
      "Salt (garam) is now 11 spoons, even though Grandma's recipe calls for 1. Tap a commit to see which lines it changed.",
    "Buka commit yang mengubah garam dari 1 jadi 11, lalu tekan tombol di bawah.":
      "Open the commit that changed garam from 1 to 11, then tap the button below.",
    "Cari baris garam yang bertanda - dan +.":
      "Look for the garam line marked with - and +.",
    "Pesan commit tidak menyebut garam. Buka yang pesannya kelihatan biasa saja.":
      "The commit message doesn't mention garam. Open the one whose message looks totally ordinary.",
    "Commit ini yang mengubah 1 jadi 11": "This commit changed 1 to 11",
    "Ketemu.": "Found it.",
    "Pesannya cuma menyebut judul, tapi angka 1 di garam ikut terketik dua kali.":
      "The message only mentions the title, but the 1 in garam accidentally got typed twice.",
    "Yang diubah commit": "Changed by commit",
    "Commit pertama, jadi semua barisnya baru.":
      "First commit, so every line is new.",
    "sup.txt sekarang:": "sup.txt right now:",
    "Commit yang bisa dibuka": "Commits you can inspect",

    // HistoryTheory
    "Susun perintah": "Order the commands",

    // BringBack
    "Balikin garamnya": "Bring back the salt",
    "Garam rusak di commit e7f0833. Kentang yang ditambah di 85c8f51 harus tetap 4. Satu perintah di bawah tidak diperlukan.":
      "Salt broke in commit e7f0833. The potatoes (kentang) added in 85c8f51 must stay at 4. One command below isn't needed.",
    "Susun perintahnya sampai versi yang benar jadi commit baru.":
      "Arrange the commands until the right version becomes a new commit.",
    "Pilih commit terakhir sebelum garamnya rusak.":
      "Pick the last commit before salt got messed up.",
    "Ambil versinya dulu, lalu add dan commit seperti biasa.":
      "Grab that version first, then add and commit as usual.",
    "Garam 1 sendok di folder dan di commit terakhir":
      "1 spoon of salt in the folder and the latest commit",
    "Kentangnya tetap 4": "Potatoes stay at 4",
    "Ambil dulu versi lamanya dengan git restore.":
      "Grab the old version first with git restore.",
    "Waktu git add jalan, sup.txt masih berisi 11 sendok. Ambil versi lamanya dulu.":
      "When git add ran, sup.txt still had 11 spoons. Grab the old version first.",
    "Isi di folder sudah benar, tapi belum masuk staging. Jalankan git add sebelum commit.":
      "The folder has the right contents, but it isn't staged yet. Run git add before commit.",
    "Garamnya benar, tapi kentangnya jadi 3. Commit itu dibuat sebelum kentangnya ditambah.":
      "The salt is right, but potatoes went back to 3. That commit was made before potatoes were added.",
    "sup.txt sudah benar di folder, tapi belum jadi commit baru.":
      "sup.txt is right in the folder, but it isn't a new commit yet.",
    "Beres.": "All fixed.",
    "Riwayatnya sekarang lima commit, dan yang rusak pun masih tercatat. Judulnya ikut kembali, karena yang diambil seluruh isi file.":
      "History now has five commits, and the broken one is still recorded. The title went back too, because restoring brings back the entire file.",

    // WhatChanged
    "Apa yang baru diubah Raka?": "What did Raka just change?",
    "4 commit. Buka dengan git log.": "4 commits. Open with git log.",
    "belanja.txt berubah, dan perubahannya belum masuk staging.":
      "belanja.txt changed, and the change isn't staged yet.",
    "Raka baru mengubah belanja.txt di folder, dan belum menjalankan git add.":
      "Raka just edited belanja.txt in the folder, and hasn't run git add yet.",
    "Tulis satu perintah yang memperlihatkan baris mana yang berubah.":
      "Write one command that shows which lines changed.",
    "Kamu perlu perintah yang membandingkan baris.":
      "You need a command that compares lines.",
    "Yang dibandingkan isi folder, jadi tidak perlu nomor commit.":
      "You're comparing the folder, so no commit hash is needed.",
    "Baris yang berubah kelihatan": "The changed line is visible",
    "Perubahan Raka malah hilang, karena git restore mengganti isi file-nya.":
      "Raka's changes got wiped out instead, because git restore replaces the file.",
    "git status menyebut nama file yang berubah, tapi tidak memperlihatkan barisnya.":
      "git status names the changed file, but doesn't show its lines.",
    "Perubahan ini belum di-commit, jadi belum ada di daftar.":
      "This change isn't committed yet, so it's not in the list.",
    "Kelihatan.": "There it is.",
    "Raka menambah daun bawang. Tidak ada yang berubah di folder, karena git diff cuma membandingkan.":
      "Raka added green onions (daun bawang). Nothing in the folder changed, because git diff only compares.",

    // FixTheHour
    "Lapangannya kosong": "The pitch is empty",
    "5 commit. Buka dengan git log.": "5 commits. Open with git log.",
    "Latihannya jam 16, tapi jadwal.txt sekarang menulis jam 6. Salah satu commit di repo ini mengubahnya.":
      "Practice is at jam 16 (4 PM), but jadwal.txt now says jam 6. One of the commits in this repo changed it.",
    "Ambil versi jadwal.txt terakhir yang jamnya masih benar, lalu simpan jadi commit baru.":
      "Grab the last version of jadwal.txt where the hour was still right, then save it as a new commit.",
    "Mulai dari git log --oneline.": "Start with git log --oneline.",
    "Bandingkan dua commit yang bersebelahan dengan git diff. Yang lama ditulis dulu.":
      "Compare two neighboring commits with git diff. Put the older one first.",
    "Jamnya berubah di 14ca06d. Ambil jadwal.txt dari commit tepat sebelumnya.":
      "The hour changed in 14ca06d. Grab jadwal.txt from the commit right before it.",
    "Isi jadwal.txt": "Contents of jadwal.txt",
    "Jamnya kembali 16": "The hour is back to 16",
    "Baris lain tetap lengkap": "All other lines are still there",
    "Tersimpan di commit baru": "Saved in a new commit",
    "Di commit itu jamnya sudah 6. Cari commit yang lebih lama.":
      "In that commit, the hour is already 6. Look for an older commit.",
    "Jamnya benar, tapi ada baris yang hilang. Commit itu terlalu lama. Cari yang lebih baru, sebelum jamnya berubah.":
      "The hour is right, but some lines are missing. That commit is too old. Find a newer one, right before the hour changed.",
    "jadwal.txt di folder sudah benar. Tinggal git add dan git commit.":
      "jadwal.txt in the folder is right now. Just git add and git commit.",
    "Jadwalnya benar lagi.": "The schedule is right again.",
    "Kamu menemukan perubahannya, mengambil versi lama, dan menyimpannya tanpa menghapus riwayat.":
      "You tracked down the change, grabbed the old version, and saved it without erasing history.",

    // Theory cards
    "Daftar commit": "Commit list",
    "menampilkan daftar": "shows the list of",
    ", yang terbaru paling atas. Tiap baris berisi nomor dan pesannya.":
      ", newest at the top. Each line shows a hash and its message.",
    "Tulisan (HEAD -> main) menandai commit tempat kamu berada sekarang.":
      "(HEAD -> main) marks the commit you're on right now.",

    "Baris yang berubah": "Lines that changed",
    "dengan dua nomor membandingkan dua commit. Tulis yang lama dulu, baru yang baru.":
      "with two hashes compares two commits. Write the older one first, then the newer one.",
    "Tanpa nomor,": "With no hashes,",
    "memperlihatkan perubahan di folder yang belum masuk staging.":
      "shows changes in the folder that aren't staged yet.",
    "Urutan nomornya": "Hash order",

    "Mengambil versi lama": "Grabbing an old version",
    "diikuti nomor commit dan nama file. Isi file di folder diganti dengan versi dari commit itu, dan semua commit tetap ada.":
      "followed by a commit hash and filename. The file in the folder is replaced with the version from that commit, and every commit stays intact.",
    "Seluruh isi file ikut kembali. Perubahan di file itu yang belum di-commit akan hilang, jadi cek":
      "The whole file reverts. Any uncommitted edits to that file will be lost, so check",
    "dulu.": "first.",
    "sup.txt sesudah diambil dari": "sup.txt after restoring from",

    // Recall questions
    "Lengkapi perintah yang menampilkan daftar commit.":
      "Complete the command that shows the commit list.",
    "melihat daftar commit": "shows the commit list",
    "Berapa commit yang lebih lama daripada Rapikan judul?":
      "How many commits are older than Rapikan judul?",
    dua: "two",
    duacommit: "twocommits",
    "yang lama ada di bawah": "older ones are below",
    "Berapa sendok garam di versi baru?":
      "How many spoons of salt (garam) are in the new version?",
    sebelas: "eleven",
    "11sendok": "11spoons",
    "baris + ada di versi baru": "+ lines are in the new version",
    "Riwayatnya berisi 4 commit. Sesudah perintah ini jalan, berapa commit yang ada di riwayat?":
      "History has 4 commits. After this command runs, how many commits are in history?",
    empat: "four",
    "4commit": "4commits",
    "riwayat tetap sesudah restore": "history stays intact after restore",
  },
};

export default pack;
