import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Commit masuk ke semua branch": "A commit goes onto every branch",
    "Commit cuma masuk ke branch yang sedang dipakai": "A commit only goes onto the branch you're on",
    "Pindah branch mengosongkan folder": "Switching branches empties the folder",
    "Isi folder diganti dengan versi di branch tujuan": "The folder's contents are replaced with that branch's version",
    "Membuat branch sekalian memindahkan commit ke sana": "Creating a branch also moves commits onto it",
    "Commit masuk ke branch yang sedang dipakai": "Commits go onto the branch you're on",
    // LeaveIt
    "Sup pedas percobaan": "Experimental spicy soup",
    "Dini membuat branch pedas dari main, lalu commit cabai 5 di sana. Commit cuma masuk ke branch yang sedang dipakai. Isi folder mengikuti branch itu.":
      "Dini created branch pedas from main, then committed cabai 5 there. Commits only go to the active branch. The folder follows that branch.",
    "Tebak isi sup.txt di folder sesudah pindah ke main.":
      "Guess what's in sup.txt in the folder after switching to main.",
    "Ada baris cabai 5": "Has the cabai 5 line",
    "Commit cabai masuk ke pedas. main tidak ikut berubah.":
      "The chili commit went to pedas. main didn't change.",
    "Tidak ada baris cabai": "No cabai line",
    "sup.txt tidak ada di folder": "sup.txt isn't in the folder",
    "sup.txt sudah ada di main sebelum pedas dibuat, jadi file-nya tetap ada.":
      "sup.txt was already on main before pedas was created, so the file stays.",
    "Pas.": "Spot on.",
    "main masih memegang resep lama. Cabainya aman di branch pedas.":
      "main still holds the old recipe. The chili stays safely on branch pedas.",

    // FindSugar
    "Gulanya ditaruh di mana?": "Where did the sugar go?",
    "3 branch: main, coba-1, dan coba-2.":
      "3 branches: main, coba-1, and coba-2.",
    "Raka pernah commit gula 2 sendok di salah satu branch. Isi sup.txt di folder berganti tiap kali kamu pindah.":
      "Raka committed gula 2 sendok (2 spoons of sugar) on one of the branches. sup.txt in the folder updates every time you switch.",
    "Pindah sampai gulanya kelihatan, lalu tekan tombol di bawah.":
      "Switch branches until the sugar shows up, then tap the button below.",
    "Pindah satu per satu, lalu baca baris terakhir sup.txt.":
      "Switch one by one, then read the last line of sup.txt.",
    "Gulanya ada di branch ini": "The sugar is on this branch",
    "sup.txt di main tidak punya baris gula. Coba branch lain.":
      "sup.txt on main doesn't have a sugar line. Try another branch.",
    "Yang ada di coba-1 itu cabai 5. Coba branch lain.":
      "coba-1 has cabai 5 instead. Try another branch.",
    "Ketemu di coba-2.": "Found it in coba-2.",
    "Pindah branch tidak menghapus apa-apa. Nama seperti “manis” akan lebih gampang dicari daripada coba-2.":
      "Switching branches doesn't delete anything. A name like “manis” (sweet) would be much easier to find than coba-2.",

    // BranchTheory
    "Susun perintah": "Order the commands",

    // KeepApart
    "Cabainya di tempat sendiri": "Chili in its own place",
    "Dini sudah menulis cabai 5 di sup.txt, tapi belum commit. Commit itu harus masuk ke branch baru bernama pedas.":
      "Dini already wrote cabai 5 in sup.txt, but hasn't committed yet. That commit needs to go into a new branch named pedas.",
    "Susun perintahnya supaya cabai cuma ada di pedas, dan kamu berakhir di main.":
      "Arrange the commands so cabai is only on pedas, and you end up back on main.",
    "Buat branch-nya sebelum commit.": "Create the branch before committing.",
    "git switch main paling akhir, sesudah cabainya di-commit.":
      "git switch main goes last, after cabai is committed.",
    "Cabai ada di commit branch pedas": "Chili is committed on branch pedas",
    "main tetap tanpa cabai": "main stays without chili",
    "Kamu berada di main": "You are on main",
    "Staging masih kosong di baris itu, jadi Git menolak.":
      "Staging is still empty at that line, so Git refused it.",
    "Waktu commit jalan, kamu masih di main. Cabainya masuk ke main.":
      "When commit ran, you were still on main. The chili went into main.",
    "Kamu sudah kembali ke main sebelum commit, jadi cabainya ikut terbawa dan masuk ke main.":
      "You switched back to main before committing, so the chili came along and went into main.",
    "Cabainya sudah di pedas. Tinggal pindah ke main.":
      "The chili is on pedas now. Just switch to main.",
    "Cabainya belum di-commit, jadi masih ikut terbawa ke main.":
      "The chili isn't committed yet, so it still came along to main.",
    "Masih ada perintah yang belum dipakai.":
      "There are still commands you haven't used yet.",
    "Aman.": "All safe.",
    "Resep di main tidak tersentuh, dan percobaannya sudah jadi commit di pedas.":
      "The recipe on main is untouched, and the experiment is committed on pedas.",

    // BackToMain
    "Garam untuk resep utama": "Salt for the main recipe",
    "Nenek minta garam di resep utama diubah. Resep utama ada di main, dan belum ada yang berubah di folder.":
      "Grandma asked to change the salt in the main recipe. The main recipe is on main, and nothing in the folder has changed yet.",
    "Tulis satu perintah supaya commit berikutnya masuk ke main.":
      "Write one command so the next commit goes to main.",
    "Tanda * masih di pedas.": "The * mark is still on pedas.",
    "Kamu perlu pindah, dan branch-nya sudah ada.":
      "You need to switch, and the branch already exists.",
    "Commit berikutnya masuk ke main": "Next commit goes to main",
    "Branch main sudah ada. Huruf -c cuma untuk membuat yang baru.":
      "Branch main already exists. The -c flag is only for creating a new one.",
    "git branch dengan nama membuat branch, dan main sudah ada. Untuk pindah, pakai git switch.":
      "git branch with a name creates a branch, and main already exists. To switch, use git switch.",
    "Ini cuma menampilkan daftar. Kamu masih di pedas.":
      "This only lists branches. You're still on pedas.",
    "Kamu memang sudah di pedas. Yang dicari main.":
      "You're already on pedas. You want main.",
    "Kamu di main.": "You're on main.",
    "Commit berikutnya masuk ke resep utama.":
      "The next commit goes into the main recipe.",

    // TryWater
    "Percobaan Raka": "Raka's experiment",
    "Raka mau mencoba sup dengan air lebih banyak atau lebih sedikit. Resep di main tidak boleh berubah.":
      "Raka wants to try the soup with more or less water (air). The recipe on main must not change.",
    "Buat branch baru, ubah airnya, commit di sana, lalu kembali ke main.":
      "Create a new branch, change the water, commit there, then switch back to main.",
    "Mulai dari git switch -c, lalu nama branch-nya.":
      "Start with git switch -c followed by the branch name.",
    "Ubah airnya, lalu add dan commit.":
      "Change the water, then add and commit.",
    "Terakhir git switch main.": "Finally, git switch main.",
    "Branch baru sudah ada": "New branch exists",
    "Air yang baru ada di commit branch itu":
      "New water amount is committed on that branch",
    "main tetap 2 liter, dan kamu ada di sana":
      "main stays at 2 liters, and you're on it",
    "Percobaannya kamu gabungkan ke main, jadi resep di main ikut berubah. Biarkan di branch-nya saja.":
      "You merged the experiment into main, so the recipe on main changed too. Leave it on its own branch.",
    "Commit-nya masuk ke main, karena kamu belum pindah waktu itu. Buat branch-nya dulu.":
      "The commit went into main because you hadn't switched yet. Create the branch first.",
    "Perubahan airnya sekarang ada di main. Pindah ke branch-mu, lalu commit di sana.":
      "The water edit is sitting on main right now. Switch to your branch, then commit there.",
    "Dua resep, satu folder.": "Two recipes, one folder.",
    "Percobaannya bisa dibuka lagi kapan saja dengan git switch.":
      "The experiment can be reopened anytime with git switch.",

    // resep.ts besideMain messages
    "Belum ada yang disiapkan. Buat dulu branch-mu, lalu git add dan git commit di sana.":
      "Nothing is staged yet. Create your branch first, then run git add and git commit there.",
    "Belum ada yang disiapkan. Pindah dulu ke kuah-baru, lalu git add dan git commit di sana.":
      "Nothing is staged yet. Switch to kuah-baru first, then run git add and git commit there.",
    "Belum ada yang disiapkan. Pindah dulu ke coba-air, lalu git add dan git commit di sana.":
      "Nothing is staged yet. Switch to coba-air first, then run git add and git commit there.",
    "Isi sup.txt di folder belum masuk commit, jadi Git berhenti. Buat dulu branch-mu, lalu commit di sana.":
      "Changes in sup.txt aren't committed yet, so Git stopped. Create your branch first, then commit there.",
    "Isi sup.txt di folder belum masuk commit, jadi Git berhenti. Pindah dulu ke kuah-baru, lalu commit di sana.":
      "Changes in sup.txt aren't committed yet, so Git stopped. Switch to kuah-baru first, then commit there.",
    "Isi sup.txt di folder belum masuk commit, jadi Git berhenti. Pindah dulu ke coba-air, lalu commit di sana.":
      "Changes in sup.txt aren't committed yet, so Git stopped. Switch to coba-air first, then commit there.",
    "Isi sup.txt di folder belum masuk commit dan akan tertimpa, jadi Git berhenti. Kembalikan dulu isinya seperti di main, baru pindah.":
      "sup.txt has uncommitted changes that would be overwritten, so Git stopped. Revert it back to how it is on main first, then switch.",

    // Theory cards
    "Garis commit sendiri": "Its own line of commits",
    Tiap: "Each",
    "punya garis commit sendiri.": "has its own line of commits.",
    "membuat branch baru dari tempatmu sekarang, lalu pindah ke sana.":
      "creates a new branch from where you are now, then switches to it.",
    Huruf: "The",
    "dari create, artinya buat. Dipakai sekali, waktu branch-nya belum ada.":
      "stands for create. Use it once, when the branch doesn't exist yet.",
    "Commit di branch": "Commits on branch",

    "Pindah branch": "Switching branches",
    "memindahkanmu ke branch lain. Isi folder diganti dengan commit terakhir di branch itu.":
      "moves you to another branch. The folder's contents are replaced with the latest commit on that branch.",
    "Commit dulu sebelum pindah. Perubahan yang belum di-commit bisa ikut terbawa ke branch tujuan.":
      "Commit before you switch. Uncommitted changes can tag along to the target branch.",
    "Baris terakhir sup.txt": "Last line of sup.txt",
    "Baris terakhir sup.txt:": "Last line of sup.txt:",

    "Kamu ada di mana": "Where you are",
    "menampilkan semua branch. Tanda * ada di depan branch yang sedang kamu pakai.":
      "lists all branches. The * sits in front of the branch you're currently on.",
    "Cek tanda * sebelum commit, supaya commit-nya masuk ke branch yang benar.":
      "Check the * before committing so your commit lands on the right branch.",
    "Commit berikutnya masuk ke": "Next commit goes to",

    // Recall questions
    "Lengkapi perintah untuk pindah ke main.":
      "Complete the command to switch to main.",
    "pindah branch": "switches branches",
    "Lengkapi perintah yang membuat branch pedas dan langsung pindah ke sana.":
      "Complete the command that creates branch pedas and switches to it right away.",
    "membuat branch baru": "creates a new branch",
    "Commit berikutnya masuk ke branch apa?":
      "Which branch does the next commit go to?",
    "tanda * di git branch": "marked with * in git branch",
    "Cabai di-commit di branch pedas, dan main belum pernah punya cabai. Sesudah perintah ini jalan, berapa baris cabai di sup.txt?":
      "Chili was committed on branch pedas, and main has never had chili. After this command runs, how many cabai lines are in sup.txt?",
    nol: "zero",
    tidakada: "none",
    gakada: "nothing",
    nggakada: "no",
    kosong: "empty",
    "isi folder mengikuti branch": "folder contents follow the branch",
  },
  patterns: [
    [/^Sekarang kamu di (.+), dan commit berikutnya masuk ke sana\.$/, "You're on $1 right now, and the next commit will go there."],
    [/^Commit-nya masuk ke main, karena kamu masih di sana\. Pindah dulu ke (.+), baru commit\.$/, "The commit went into main because you were still on it. Switch to $1 first, then commit."],
    [/^Belum ada yang disiapkan\. Pindah dulu ke (.+), lalu git add dan git commit di sana\.$/, "Nothing is staged yet. Switch to $1 first, then run git add and git commit there."],
    [/^Isi sup\.txt di folder belum masuk commit, jadi Git berhenti\. Pindah dulu ke (.+), lalu commit di sana\.$/, "Changes in sup.txt aren't committed yet, so Git stopped. Switch to $1 first, then commit there."],
  ],
};

export default pack;
