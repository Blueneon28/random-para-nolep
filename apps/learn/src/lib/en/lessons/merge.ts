import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "git merge pedas mengirim commit ke pedas": "git merge pedas sends commits to pedas",
    "git merge pedas membawa commit dari pedas ke sini": "git merge pedas brings commits from pedas over here",
    "Merge menyamakan dua branch": "A merge makes the two branches identical",
    "Cuma branch yang sedang dipakai yang berubah": "Only the branch you're on changes",
    // merge.tsx - WhichChanges
    "Yang berubah yang mana?": "Which one changes?",
    "Kamu sedang di main. git merge membawa commit dari branch yang disebut ke branch yang sedang dipakai. Branch yang disebut tidak berubah.": "You're on main. git merge brings commits from the named branch into the branch you're currently on. The named branch doesn't change.",
    "Tebak branch mana yang isinya berubah.": "Guess which branch's contents change.",
    "Cuma main": "Only main",
    "Cuma pedas": "Only pedas",
    "Arahnya terbalik. pedas yang disebut, jadi commit-nya dibawa ke main.": "That's backwards. pedas is the one named, so its commits are brought into main.",
    "main dan pedas": "Both main and pedas",
    "main memang berubah, tapi pedas tetap. Lihat, airnya di sana masih 2 liter.": "main does change, but pedas stays as it was. Look, the water there is still 2 liters.",
    "Pas.": "Spot on.",
    "main sekarang punya air 3 liter dan cabai 5. pedas masih seperti tadi.": "main now has air 3 liter and cabai 5. pedas is still just like before.",

    // merge.tsx - FromWhere
    "Dari mana ke mana?": "From where to where?",
    "Sekarang kamu di pedas. main punya air 3 liter, dan pedas punya cabai 5.": "Right now you're on pedas. main has air 3 liter, and pedas has cabai 5.",
    "Jalankan perintahnya sampai main punya air 3 liter dan cabai 5.": "Run the commands until main has both air 3 liter and cabai 5.",
    "Yang mau diubah main, jadi kamu harus berada di sana.": "You want to update main, so you need to be standing on it.",
    "git switch main, lalu git merge pedas.": "git switch main, then git merge pedas.",
    "main punya air 3 liter dan cabai 5": "main has air 3 liter and cabai 5",
    "Commit main dibawa ke pedas. main sendiri belum berubah.": "Commits from main were brought into pedas. main itself hasn't changed yet.",
    "Menyatu di main.": "Merged into main.",
    "Yang menentukan arahnya tempatmu berdiri waktu merge.": "Where you're standing when you merge decides which way it goes.",

    // merge.tsx - MergeTheory
    "Susun perintah": "Order commands",

    // merge.tsx - ToMain
    "Sampai ke resep utama": "Into the main recipe",
    "Kamu di pedas, dan cabai 5 belum di-commit. Commit-nya harus dibuat di pedas dulu, lalu dibawa ke main.": "You're on pedas, and cabai 5 isn't committed yet. Make the commit on pedas first, then bring it to main.",
    "Susun perintahnya sampai cabai ada di dua branch.": "Put the commands in order until the chili is on both branches.",
    "Selesaikan dulu urusan di pedas: add, lalu commit.": "Finish up on pedas first: add, then commit.",
    "Sesudah itu pindah ke main, baru merge.": "After that, switch to main and merge.",
    "Cabai di-commit di pedas": "Chili is committed on pedas",
    "Cabai juga ada di main": "Chili is also on main",
    "Staging masih kosong di baris itu, jadi Git menolak.": "Staging is still empty at that line, so Git rejects it.",
    "Cabainya ikut terbawa ke main dan di-commit di sana. Di pedas malah tidak ada.": "The chili came along to main and got committed there instead. pedas doesn't even have it.",
    "Cabainya belum jadi commit, jadi belum ada yang bisa dibawa.": "The chili isn't a commit yet, so there's nothing to bring over.",
    "Waktu merge jalan, kamu masih di pedas. Pindah ke main dulu.": "When merge ran, you were still on pedas. Switch to main first.",
    "Masih ada perintah yang belum dipakai.": "There's still a command you haven't used.",
    "Sampai di main.": "Made it to main.",
    "Merge cuma membawa commit, jadi cabainya harus di-commit dulu.": "Merge only brings commits over, so the chili has to be committed first.",

    // merge.tsx - OnlySugar
    "Gulanya dulu": "Just the sugar first",
    "Branch manis berisi gula 2 sendok, dan branch pedas berisi cabai 5. Nenek baru setuju dengan gulanya.": "Branch manis has gula 2 sendok, and branch pedas has cabai 5. Grandma only approved the sugar so far.",
    "Tulis satu perintah supaya main dapat gula, tanpa cabai.": "Write one command so main gets the sugar, without the chili.",
    "Tanda * sudah di main, jadi tidak perlu pindah.": "The * is already on main, so no need to switch.",
    "Sebut branch yang berisi gula.": "Name the branch that has the sugar.",
    "main punya gula": "main has sugar",
    "main tetap tanpa cabai": "main still has no chili",
    "Yang masuk malah cabai. Gula ada di branch manis.": "That brought in the chili instead. The sugar is on branch manis.",
    "Kamu sudah di main, jadi tidak ada yang baru. Sebut branch yang berisi gula.": "You're already on main, so nothing's new. Name the branch with the sugar.",
    "Gulanya masuk.": "Sugar's in.",
    "pedas tetap menunggu di branch-nya sendiri.": "pedas stays waiting on its own branch.",

    // merge.tsx - TwoIdeas & howJoined
    "Kali ini main cukup maju, jadi tidak ada commit penyatu.": "This time main just fast-forwarded, so no merge commit was needed.",
    "main sekarang berisi commit dari dua branch.": "main now holds commits from both branches.",
    "Yang pertama masuk tinggal maju. Yang kedua membuat commit penyatu, karena main sudah berubah.": "The first one in just fast-forwarded. The second one made a merge commit because main had already changed.",
    "Dua usul sekaligus": "Two ideas at once",
    "Raka sudah commit seledri di branch raka. Kamu mau mengusulkan jumlah air yang lain, di branch-mu sendiri.": "Raka already committed celery on branch raka. You want to propose a different amount of water on your own branch.",
    "Commit air yang baru di branch-mu, lalu bawa branch-mu dan branch raka ke main.": "Commit the new water amount on your branch, then bring both your branch and raka into main.",
    "Mulai dengan git switch -c coba-air, lalu ubah airnya.": "Start with git switch -c coba-air, then adjust the water.",
    "Sesudah commit, pindah ke main.": "After committing, switch to main.",
    "Dari main: git merge coba-air, lalu git merge raka.": "From main: git merge coba-air, then git merge raka.",
    "Air yang baru di-commit di branch-mu": "New water committed on your branch",
    "Branch-mu sudah digabung ke main": "Your branch is merged into main",
    "Branch raka sudah digabung ke main": "Branch raka is merged into main",
    "Airnya kamu commit di branch raka. Buat branch-mu sendiri.": "You committed the water on branch raka. Create your own branch.",
    "Airnya sudah di main, tapi tidak lewat branch-mu. Buat branch-nya dulu.": "The water is already on main, but not via your branch. Create your branch first.",
    "Yang dapat commit-nya branch tempatmu berada. Pindah ke main, lalu merge lagi.": "The branch you're standing on got the commits. Switch to main, then merge again.",
    "main sudah punya satu usul. Yang satu lagi belum di-merge.": "main already has one idea. The other one hasn't been merged yet.",
    "Dua usul, satu resep.": "Two ideas, one recipe.",

    // resep.ts - besideMain
    "Belum ada yang disiapkan. Buat dulu branch-mu, lalu git add dan git commit di sana.": "Nothing is staged yet. Create your branch first, then run git add and git commit there.",
    "Isi sup.txt di folder belum masuk commit, jadi Git berhenti. Buat dulu branch-mu, lalu commit di sana.": "sup.txt has uncommitted changes in the folder, so Git stopped. Create your branch first, then commit there.",
    "Isi sup.txt di folder belum masuk commit dan akan tertimpa, jadi Git berhenti. Kembalikan dulu isinya seperti di main, baru pindah.": "sup.txt has uncommitted changes that would be overwritten, so Git stopped. Restore it to match main first, then switch.",

    // teori-merge.tsx
    "Bawa ke sini": "Bring it here",
    "membawa commit dari branch yang disebut ke": "brings commits from the named branch into the",
    "yang sedang kamu pakai. Branch yang disebut tidak berubah.": "you're currently on. The named branch doesn't change.",
    "Pindah dulu ke branch yang mau diubah, baru merge.": "Switch to the branch you want to update first, then merge.",
    "Kamu di main, lalu git merge pedas": "You're on main, then git merge pedas",
    "Dapat commit dari pedas.": "Gets commits from pedas.",
    "Tetap seperti tadi.": "Stays just like before.",
    "Commit yang menyatukan": "A joining commit",
    "Kalau dua branch sama-sama punya commit baru, Git membuat satu commit yang menyatukan keduanya.": "When both branches have new commits, Git creates one commit that joins them together.",
    "Perubahan di bagian yang berbeda digabungkan sendiri oleh Git.": "Changes to different parts are combined automatically by Git.",
    "sup.txt di main": "sup.txt on main",
    "Sebelum merge": "Before merge",
    "Sesudah merge": "After merge",
    "Tinggal maju": "Just moving forward",
    "Kalau main belum punya commit baru sejak branch-nya dibuat, main cukup maju ke commit terakhir di branch itu. Git menyebutnya Fast-forward.": "If main has no new commits since the branch was created, main just steps forward to that branch's latest commit. Git calls this Fast-forward.",
    "Dua cara ini sama-sama berhasil. Bedanya cuma ada atau tidaknya commit penyatu.": "Both ways work equally well. The only difference is whether a merge commit is created.",
    "Commit baru di main sejak pedas dibuat": "New commits on main since pedas was created",
    "Fast-forward, tanpa commit tambahan.": "Fast-forward, no extra commit.",
    "main belum punya commit baru": "main has no new commits yet",
    "Dibuat satu commit penyatu.": "One merge commit is created.",
    "main sudah punya commit baru": "main already has new commits",

    // mergeQuestions
    "Lengkapi perintah yang membawa commit dari pedas ke branch ini.": "Complete the command that brings commits from pedas into this branch.",
    "menggabungkan branch": "merges a branch",
    "Branch mana yang berubah sesudah dua perintah ini?": "Which branch changes after these two commands?",
    "yang berubah tempatmu berdiri": "the one you're standing on changes",
    "Tiap branch punya satu commit baru, dan bagian yang diubah berbeda. Berapa commit penyatu yang dibuat Git?": "Each branch has one new commit, editing different parts. How many merge commits does Git create?",
    "commit yang menyatukan": "a commit that joins both",
    "satu": "one",
    "satucommit": "onecommit",
  },
  patterns: [
    [/^Kamu pindah ke (.+), dan main belum berubah\.$/, "You switched to $1, and main hasn't changed yet."],
    [/^Keduanya menyatu dulu di (.+), lalu main tinggal maju\.$/, "Both joined on $1 first, then main simply fast-forwarded."],
    [/^Airnya kamu commit di branch raka\. Pindah dulu ke (.+), baru commit\.$/, "You committed the water on branch raka. Switch to $1 first, then commit."],
    [/^Commit-nya masuk ke main, karena kamu masih di sana\. Pindah dulu ke (.+), baru commit\.$/, "The commit went onto main because you were still there. Switch to $1 first, then commit."],
    [/^Air di main berubah, tapi bukan dari (.+)\. Gabungkan branch-mu dengan git merge\.$/, "Water on main changed, but not from $1. Merge your branch with git merge."],
    [/^Tidak ada yang digabung, karena kamu masih di (.+)\. Pindah ke main dulu\.$/, "Nothing was merged, because you're still on $1. Switch to main first."],
    [/^Belum ada yang disiapkan\. Pindah dulu ke (.+), lalu git add dan git commit di sana\.$/, "Nothing is staged yet. Switch to $1 first, then run git add and git commit there."],
    [/^Isi sup\.txt di folder belum masuk commit, jadi Git berhenti\. Pindah dulu ke (.+), lalu commit di sana\.$/, "sup.txt has uncommitted changes in the folder, so Git stopped. Switch to $1 first, then commit there."],
  ],
};

export default pack;
