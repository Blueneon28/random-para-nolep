import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "git add menyisihkan file supaya tidak ikut": "git add sets a file aside so it's left out",
    "git add memilih file yang ikut": "git add picks the files to include",
    "Commit mengambil semua yang ada di folder": "A commit takes everything in the folder",
    "Commit cuma mengambil yang sudah disiapkan dengan git add": "A commit only takes what was prepared with git add",
    "Commit mengambil semua perubahan di folder": "A commit takes every change in the folder",
    "Commit cuma mengambil yang ada di staging": "A commit only takes what's in staging",
    "Titik di git add cuma mengambil file yang sudah dikenal Git": "The dot in git add only takes files Git already knows",
    "Titik berarti semua file di folder, termasuk yang baru": "The dot means every file in the folder, new ones included",
    // WhatIsKept
    "Resep sup Nenek": "Grandma's soup recipe",
    "Folder Dini berisi sup.txt dan belanja.txt. git add menyiapkan file yang disebut. git commit memasukkan yang sudah disiapkan ke riwayat.":
      "Dini's folder has sup.txt and belanja.txt. git add prepares the file you name. git commit saves what's been prepared into history.",
    "Tebak file mana yang masuk riwayat.": "Guess which file goes into history.",
    "Cuma sup.txt": "Only sup.txt",
    "Cuma belanja.txt": "Only belanja.txt",
    "git add menyebut sup.txt. belanja.txt masih di folder dan belum disiapkan.":
      "git add named sup.txt. belanja.txt is still in the folder and hasn't been prepared yet.",
    "sup.txt dan belanja.txt": "sup.txt and belanja.txt",
    "belanja.txt memang satu folder, tapi tidak disebut di git add. Commit melewatinya.":
      "belanja.txt is in the same folder, sure, but it wasn't named in git add. The commit skips it.",
    "Pas.": "Spot on.",
    "Cuma sup.txt yang disiapkan, jadi cuma itu yang masuk riwayat. belanja.txt tetap ada di folder.":
      "Only sup.txt was prepared, so only that went into history. belanja.txt stays in the folder.",

    // TryTheOrder
    "Garamnya kurang": "Not enough salt",
    "Nenek minta garamnya 2 sendok, dan Dini sudah mengubah sup.txt di folder. Riwayatnya masih berisi versi 1 sendok.":
      "Grandma asked for 2 spoons of salt, and Dini already edited sup.txt in the folder. History still holds the 1-spoon version.",
    "Jalankan perintahnya sampai versi 2 sendok masuk riwayat.":
      "Run the commands until the 2-spoon version is in history.",
    "Riwayat cuma menerima yang sudah disiapkan.":
      "History only takes what's been prepared.",
    "Jalankan git add sup.txt, lalu git commit.":
      "Run git add sup.txt, then git commit.",
    "Versi 2 sendok ada di riwayat": "The 2-spoon version is in history",
    "Masuk riwayat.": "Saved in history.",
    "Versi 1 sendok juga masih ada, di commit sebelumnya.":
      "The 1-spoon version is still there too, in the previous commit.",

    // CommitTheory
    "Susun perintah": "Order the commands",

    // TwoCommits
    "Dua urusan, dua commit": "Two tasks, two commits",
    "Dini menambah kentang di sup.txt dan mencatat seledri di belanja.txt. Isi tiap commit harus cocok dengan pesannya.":
      "Dini added potatoes (kentang) to sup.txt and wrote down celery (seledri) in belanja.txt. Each commit's contents must match its message.",
    "Ketuk perintahnya sampai urutannya benar, lalu jalankan.":
      "Tap the commands into the right order, then run them.",
    "Tiap commit butuh git add sendiri sebelum dijalankan.":
      "Each commit needs its own git add before running.",
    "Mulai dari git add sup.txt, lalu commit Tambah kentang.":
      "Start with git add sup.txt, then commit Tambah kentang.",
    "Commit Tambah kentang cuma berisi sup.txt":
      "Commit Tambah kentang only contains sup.txt",
    "Commit Catat seledri cuma berisi belanja.txt":
      "Commit Catat seledri only contains belanja.txt",
    "Dua file masuk staging bersamaan, jadi terbawa satu commit. Commit berikutnya tidak punya isi.":
      "Both files entered staging together, so they went into one commit. The next commit has nothing left.",
    "Staging masih kosong di baris itu, jadi Git menolak.":
      "Staging is still empty at that line, so Git refused it.",
    "Dua file masuk staging bersamaan, jadi terbawa satu commit.":
      "Both files entered staging together, so they went into one commit.",
    "Commit Tambah kentang malah berisi belanja.txt. Pasangkan pesannya dengan file yang benar.":
      "Commit Tambah kentang has belanja.txt instead. Match the message with the right file.",
    "Commit Catat seledri malah berisi sup.txt. Pasangkan pesannya dengan file yang benar.":
      "Commit Catat seledri has sup.txt instead. Match the message with the right file.",
    "Masih ada perintah yang belum dipakai.":
      "There are still commands you haven't used yet.",
    "Rapi.": "Neat.",
    "Sesudah commit, staging kosong lagi, jadi file berikutnya masuk commit sendiri.":
      "After a commit, staging is empty again, so the next file goes into its own commit.",

    // LeftBehind
    "belanja.txt ketinggalan": "belanja.txt was left behind",
    "Perubahan di sup.txt dan belanja.txt harus masuk satu commit. sandi.txt berisi sandi WiFi, jadi jangan sampai ikut.":
      "Changes in sup.txt and belanja.txt should go into one commit. sandi.txt has the WiFi password, so don't include it.",
    "Tulis satu perintah supaya staging berisi sup.txt dan belanja.txt saja.":
      "Write one command so staging only holds sup.txt and belanja.txt.",
    "Cari file di bawah Changes not staged for commit.":
      "Find the file under Changes not staged for commit.",
    "Pakai git add, lalu nama file itu.":
      "Use git add, followed by that filename.",
    "sup.txt dan belanja.txt ada di staging":
      "sup.txt and belanja.txt are in staging",
    "sandi.txt tidak ikut": "sandi.txt is left out",
    "Commit-nya jadi, tapi cuma berisi sup.txt. belanja.txt ketinggalan.":
      "The commit went through, but it only has sup.txt. belanja.txt was left out.",
    "Titik mengambil semua file, jadi sandi.txt ikut masuk staging. Sebut nama file-nya saja.":
      "A dot grabs every file, so sandi.txt got staged too. Just name the file instead.",
    "Itu file sandinya. Yang ketinggalan ada di bawah Changes not staged for commit.":
      "That's the password file. The one left behind is under Changes not staged for commit.",
    "sup.txt sudah di staging dari tadi. Yang belum itu belanja.txt.":
      "sup.txt has been in staging all along. The one missing is belanja.txt.",
    "Perintah ini cuma melihat, jadi staging belum berubah.":
      "This command only looks, so staging hasn't changed.",
    "Siap di-commit.": "Ready to commit.",
    "sandi.txt tetap di folder, di luar riwayat.":
      "sandi.txt stays in the folder, out of history.",

    // FirstRepo
    "Repo pertamamu": "Your first repo",
    "Folder ini belum jadi repo. Riwayatnya nanti harus berisi dua versi sup.txt dengan garam yang berbeda.":
      "This folder isn't a repo yet. Its history needs two versions of sup.txt with different amounts of salt (garam).",
    "Buat repo-nya, commit versi pertama, ubah garamnya, lalu commit lagi.":
      "Create the repo, commit the first version, change the salt, then commit again.",
    "Mulai dari git init, sekali saja.": "Start with git init, just once.",
    "Tiap versi butuh git add, lalu git commit.":
      "Each version needs git add, then git commit.",
    'git init, git add ., git commit -m "Resep pertama", ubah garamnya, lalu add dan commit lagi.':
      'git init, git add ., git commit -m "Resep pertama", change the salt, then add and commit again.',
    "Folder sudah jadi repo": "Folder is now a repo",
    "Versi pertama sup.txt ada di riwayat":
      "First version of sup.txt is in history",
    "Versi dengan garam lain juga ada di riwayat":
      "A version with different salt is also in history",
    "sup.txt belum pernah masuk riwayat. Siapkan dengan git add.":
      "sup.txt isn't in history yet. Stage it with git add.",
    "Git masih memegang garam dari waktu git add. Jalankan git add sekali lagi, lalu commit.":
      "Git is still holding the salt from when you ran git add. Run git add one more time, then commit.",
    "Repo pertamamu jadi.": "Your first repo is ready.",
    "Dua versinya tersimpan dan bisa diambil lagi. Di laptop, Git meminta nama dan emailmu dulu sebelum commit pertama.":
      "Both versions are saved and can be brought back anytime. On a real laptop, Git asks for your name and email before your first commit.",

    // Theory cards
    "Folder yang punya riwayat": "A folder with history",
    "membuat folder jadi": "turns a folder into a",
    ", yaitu folder yang punya riwayat. Tiap versi yang masuk riwayat disebut":
      ", a folder that keeps a history. Each saved version in history is called a",
    "cukup sekali untuk satu folder. Commit baru tidak menghapus commit lama.":
      "only needs to run once per folder. New commits never erase old ones.",
    "Riwayat sup.txt": "sup.txt history",
    "Isi sup.txt di commit itu:": "sup.txt in that commit:",

    "Pilih dulu, baru commit": "Pick first, then commit",
    "menaruh perubahan di": "puts changes in",
    ", yaitu tempat Yang disiapkan tadi.": ", the prepared area from earlier.",
    "memasukkan isi staging ke riwayat, dan":
      "saves what's in staging to history, and",
    "diikuti pesan singkat tentang perubahannya.":
      "is followed by a short message about the change.",
    "Titik di": "The dot in",
    "berarti semua file di folder. Sebut namanya kalau cuma mau satu.":
      "means every file in the folder. Name a file if you only want one.",
    "Yang masuk staging": "What gets staged",
    "sup.txt dan belanja.txt sama-sama berubah.":
      "Both sup.txt and belanja.txt changed.",
    "Yang masuk staging:": "In staging:",

    "Tanya dulu ke Git": "Ask Git first",
    "memberi tahu letak tiap perubahan. Perintah ini tidak mengubah apa-apa, jadi aman dijalankan kapan saja.":
      "tells you where each change is. It doesn't change anything, so it's safe to run anytime.",
    "Bingung mau apa? Jalankan": "Not sure what to do? Run",
    ", lalu cari nama file-nya.": ", then look for the filenames.",
    Artinya: "What it means",
    "Sudah di staging, ikut commit berikutnya.":
      "Already in staging, included in the next commit.",
    "Berubah di folder, belum di staging.":
      "Changed in the folder, not staged yet.",
    "File baru yang belum pernah di-add.":
      "New file that has never been added.",

    // Recall questions
    "Lengkapi perintah yang membuat folder biasa jadi repo.":
      "Complete the command that turns a regular folder into a repo.",
    "membuat repo": "creates a repo",
    "Lengkapi perintah yang menaruh sup.txt di staging.":
      "Complete the command that puts sup.txt in staging.",
    "mengisi staging": "adds to staging",
    "sup.txt dan belanja.txt sama-sama berubah, dan staging masih kosong. Berapa file yang masuk commit ini?":
      "Both sup.txt and belanja.txt changed, and staging is empty. How many files go into this commit?",
    satu: "one",
    satufile: "onefile",
    "file di commit, sesuai yang di-add":
      "file in the commit, matching what was added",
    "Lengkapi perintah yang memberi tahu file mana yang belum di staging.":
      "Complete the command that tells you which files aren't staged yet.",
    "melihat letak perubahan": "shows where changes are",
  },
};

export default pack;
