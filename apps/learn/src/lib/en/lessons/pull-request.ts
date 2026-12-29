import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Membuka pull request langsung mengubah main": "Opening a pull request changes main right away",
    "main berubah sesudah pull request digabung": "main changes after the pull request is merged",
    "Judul usul sudah cukup untuk menilai isinya": "The proposal's title is enough to judge what's in it",
    "Yang diperiksa tiap baris yang berubah": "What gets reviewed is every changed line",
    "Perubahan yang diusulkan dibuat di main": "Proposed changes are made on main",
    "Usul dibuat di branch sendiri, supaya main tidak ikut berubah": "A proposal is made on its own branch, so main stays unchanged",
    // dapur.ts
    "Laptop Raka": "Raka's laptop",
    "Laptop Dini": "Dini's laptop",
    "Laptopmu": "Your laptop",

    // pull-request.tsx - AboutIt
    "Yang ada di GitHub": "What's on GitHub",
    "Pilih jawabanmu": "Pick your answer",

    // pull-request.tsx - StillOpen
    "Usul dari Raka": "Raka's proposal",
    "Raka membuka pull request, yaitu usul untuk menggabungkan branch cabai ke main. main baru berubah sesudah usulnya digabung.": "Raka opened a pull request, a proposal to merge branch cabai into main. main only changes after the proposal is merged.",
    "Tebak isi sup.txt di main sekarang, waktu usulnya masih terbuka.": "Guess what's in sup.txt on main right now, while the proposal is still open.",
    "Sudah ada cabai 5": "Already has cabai 5",
    "Membuka pull request baru mengusulkan. Yang mengubah main itu penggabungannya.": "Opening a pull request only proposes it. Merging is what changes main.",
    "Belum ada cabai": "No chili yet",
    "sup.txt hilang sampai usulnya digabung": "sup.txt disappears until the proposal is merged",
    "main belum berubah sama sekali, jadi sup.txt masih seperti kemarin.": "main hasn't changed at all, so sup.txt is still just like before.",
    "Pas.": "Spot on.",
    "Cabainya masih di branch cabai. main menunggu keputusan.": "The chili is still on branch cabai. main is waiting for a decision.",

    // pull-request.tsx - ReadIt
    "Judulnya cuma cabai": "The title only says chili",
    "Judul usul Raka cuma menyebut cabai. Kamu diminta memeriksa baris yang berubah sebelum usulnya digabung.": "The title of Raka's proposal only mentions chili. You're asked to inspect the changed lines before merging it.",
    "Pilih baris baru yang tidak disebut di judulnya.": "Pick the new line that isn't mentioned in the title.",
    "Bandingkan tiap baris bertanda + dengan judul usulnya.": "Compare each line marked with + against the proposal title.",
    "Baris itu sesuai judulnya. Cari baris bertanda + yang lain.": "That line matches the title. Look for another line marked with +.",
    "Teliti.": "Sharp eye.",
    "Raka mengaku angka 0-nya terpencet. Karena ketahuan sekarang, main tidak sempat berubah.": "Raka admits he hit an extra 0 by mistake. Because you caught it now, main stayed safe.",

    // pull-request.tsx - ProposalTheory
    "Susun perintah": "Order commands",

    // pull-request.tsx - Ready
    "Kirim branch-nya": "Push the branch",
    "Raka sudah menulis cabai 5 dan masih berada di main. Commit-nya harus ada di branch cabai saja, di laptop dan di GitHub.": "Raka already wrote cabai 5 and is still on main. The commit should only be on branch cabai, both on his laptop and on GitHub.",
    "Susun perintahnya sampai branch cabai siap diusulkan.": "Put the commands in order until branch cabai is ready to propose.",
    "Buat branch-nya sebelum commit.": "Create the branch before committing.",
    "git push paling akhir.": "git push goes last.",
    "Branch cabai ada di GitHub dan berisi cabai 5": "Branch cabai is on GitHub and has cabai 5",
    "main tetap tanpa cabai": "main stays without chili",
    "Branch cabai belum ada, jadi tidak ada yang bisa dikirim.": "Branch cabai doesn't exist yet, so there's nothing to push.",
    "Staging masih kosong di baris itu, jadi Git menolak.": "Staging is still empty at that line, so Git rejects it.",
    "Waktu commit jalan, Raka masih di main. Cabainya masuk ke main di laptopnya.": "When commit ran, Raka was still on main. The chili went onto main on his laptop.",
    "Branch-nya terkirim, tapi cabainya belum jadi commit.": "The branch was pushed, but the chili isn't committed yet.",
    "Masih ada perintah yang belum dipakai.": "There's still a command you haven't used.",
    "Siap diusulkan.": "Ready to propose.",
    "Di GitHub, Raka tinggal membuka pull request dari branch cabai.": "On GitHub, Raka just needs to open a pull request from branch cabai.",

    // pull-request.tsx - NowGetIt
    "Sudah digabung, kok belum ada?": "It's merged, so why isn't it here?",
    "Usul Raka sudah digabung ke main di GitHub. Dini sudah berada di main, tapi sup.txt di laptopnya belum berisi cabai.": "Raka's proposal has been merged into main on GitHub. Dini is already on main, but sup.txt on her laptop doesn't have the chili yet.",
    "Tulis satu perintah supaya cabainya sampai ke laptop Dini.": "Write one command so the chili reaches Dini's laptop.",
    "Commit-nya ada di main GitHub.": "The commit is on main on GitHub.",
    "Ambil ke laptop.": "Pull it down to the laptop.",
    "Cabai ada di main laptop Dini": "Chili is on main on Dini's laptop",
    "Branch cabai belum ada di laptop Dini. Lagi pula penggabungannya sudah selesai di GitHub.": "Branch cabai isn't on Dini's laptop yet. Besides, the merge is already done on GitHub.",
    "Dini tidak punya commit baru untuk dikirim. Yang baru ada di GitHub.": "Dini has no new commits to push. The new commit is on GitHub.",
    "Yang dicari cabai di main, dan main di GitHub sudah punya.": "What you want is the chili on main, and main on GitHub already has it.",
    "Sampai.": "Delivered.",
    "Yang digabung di GitHub baru ada di laptop sesudah diambil.": "Changes merged on GitHub only reach your laptop after you pull them.",

    // pull-request.tsx - YourOwn
    "Nenek:": "Grandma:",
    "Nah, ini pas. Silakan digabung.": "Now that's just right. Go ahead and merge it.",
    "Boleh. Tapi tambah juga garamnya jadi 2 sendok, biar tidak hambar.": "Looks good. Also bump the salt up to 2 spoons so it's not bland.",
    "Buka pull request": "Open pull request",
    "Usul pertamamu": "Your first proposal",
    "Usulkan jumlah air yang baru untuk sup Nenek. Nenek akan membaca usulmu dan memberi tanggapan.": "Propose a new water amount for Grandma's soup. Grandma will review your proposal and leave feedback.",
    "Kirim branch-mu, buka pull request, perbaiki sesuai tanggapan, lalu gabungkan.": "Push your branch, open a pull request, update it from feedback, then merge.",
    "Mulai dengan git switch -c coba-air, lalu ubah airnya.": "Start with git switch -c coba-air, then change the water.",
    "Sesudah commit: git push -u origin coba-air, lalu Buka pull request.": "After committing: git push -u origin coba-air, then Open pull request.",
    "Ubah garamnya, add, commit, dan push lagi di branch yang sama.": "Change the salt, add, commit, and push again on the same branch.",
    "Pull request terbuka": "Pull request opened",
    "Permintaan Nenek ada di usul yang sama": "Grandma's request is in the same proposal",
    "Usulnya sudah digabung ke main": "Proposal is merged into main",
    "Commit-nya masuk ke main di laptopmu. Buat branch-nya dulu.": "The commit went onto main on your laptop. Create your branch first.",
    "Nenek belum bisa melihatnya. Kirim dengan git push.": "Grandma can't see it yet. Send it with git push.",
    "Nenek minta garamnya 2 sendok.": "Grandma asked for 2 spoons of salt.",
    "Usul pertamamu masuk.": "Your first proposal is in.",
    "Kirim, ditanggapi, diperbaiki, lalu digabung. Alur ini juga dipakai tim yang membuat aplikasi.": "Push, get feedback, revise, then merge. Real app teams follow this exact workflow.",

    // resep.ts - besideMain
    "Belum ada yang disiapkan. Buat dulu branch-mu, lalu git add dan git commit di sana.": "Nothing is staged yet. Create your branch first, then run git add and git commit there.",
    "Isi sup.txt di folder belum masuk commit, jadi Git berhenti. Buat dulu branch-mu, lalu commit di sana.": "sup.txt has uncommitted changes in the folder, so Git stopped. Create your branch first, then commit there.",
    "Isi sup.txt di folder belum masuk commit dan akan tertimpa, jadi Git berhenti. Kembalikan dulu isinya seperti di main, baru pindah.": "sup.txt has uncommitted changes that would be overwritten, so Git stopped. Restore it to match main first, then switch.",

    // teori-pull-request.tsx
    "Mengusulkan": "Proposing",
    "Pull request adalah usul di GitHub untuk menggabungkan satu": "A pull request is a proposal on GitHub to merge one",
    "ke main. Kirim dulu branch-nya, lalu buka usulnya di GitHub.": "into main. Push the branch first, then open the proposal on GitHub.",
    "itu nama pendek untuk alamat repo di GitHub. Tulisan": "is the short name for the repo's URL on GitHub. Writing",
    "dipakai di push pertama sebuah branch. Sesudah itu cukup": "is used on a branch's first push. After that, just run",
    "Isi main": "What's on main",
    "Usulnya terbuka": "Proposal is open",
    "Usulnya digabung": "Proposal is merged",
    "Isi main:": "On main:",
    "Belum berubah.": "Unchanged.",
    "Berisi commit dari branch cabai.": "Has the commits from branch cabai.",
    "Ditanggapi": "Getting feedback",
    "Orang lain melakukan": "Someone else does a",
    ", yaitu membaca baris yang berubah lalu menyetujui atau meminta perbaikan.": ", reading the changed lines and either approving or asking for changes.",
    "Perbaiki di branch yang sama. Commit barunya otomatis muncul di pull request yang sama.": "Make fixes on the same branch. New commits automatically appear on the same pull request.",
    "Isi pull request": "In the pull request",
    "Sebelum push": "Before push",
    "Sesudah push": "After push",
    "commit:": "commit(s):",
    "Digabung": "Merging",
    "Tombol Merge pull request menjalankan": "The Merge pull request button runs a",
    "di GitHub. Laptop semua orang belum berubah sampai mereka menjalankan": "on GitHub. Nobody's laptop changes until they run",
    "Mulai usul berikutnya dari main yang sudah di-pull.": "Start your next proposal from a freshly pulled main.",
    "main di laptopmu, sesudah usulnya digabung": "main on your laptop, after the proposal is merged",
    "Sebelum git pull": "Before git pull",
    "Sesudah git pull": "After git pull",
    "Belum ada cabai.": "No chili yet.",
    "Ada cabai.": "Chili is there.",

    // proposalQuestions
    "Pull request-nya terbuka dan belum digabung. Berapa commit dari usul itu yang sudah ada di main?": "The pull request is open and not merged yet. How many commits from that proposal are on main?",
    "main menunggu usulnya digabung": "main waits for the proposal to be merged",
    "nol": "zero",
    "belumada": "noneyet",
    "tidakada": "none",
    "kosong": "empty",
    "Nenek minta perbaikan untuk usul ini. Commit perbaikannya dikirim ke branch apa?": "Grandma asked for changes on this proposal. Which branch should the fix commit be pushed to?",
    "perbaikan masuk ke branch yang sama": "fixes go to the same branch",
    "Usulmu sudah digabung di GitHub. Lengkapi perintah supaya main di laptopmu ikut baru.": "Your proposal was merged on GitHub. Complete the command so main on your laptop updates too.",
    "laptop perlu mengambil": "your laptop needs to pull",
    "Lengkapi perintah untuk push pertama branch cabai.": "Complete the command for the first push of branch cabai.",
    "push pertama sebuah branch": "first push of a branch",
  },
  patterns: [
    [/^Kamu sudah menggabungkan (.+) sendiri di laptop\. Biarkan main, dan gabungkan lewat pull request di GitHub\.$/, "You already merged $1 locally on your laptop. Leave main alone and merge it through the pull request on GitHub."],
    [/^Commit-nya masuk ke main di laptopmu, karena kamu masih di sana\. Pindah dulu ke (.+), baru commit\.$/, "The commit went onto main on your laptop because you were still there. Switch to $1 first, then commit."],
    [/^Commit ini ada di branch (.+), sedangkan pull request-nya dari (.+)\. Pindah ke (.+), lalu commit di sana\.$/, "This commit is on branch $1, while the pull request is from $2. Switch to $3, then commit there."],
    [/^Belum ada yang disiapkan\. Pindah dulu ke (.+), lalu git add dan git commit di sana\.$/, "Nothing is staged yet. Switch to $1 first, then run git add and git commit there."],
    [/^Isi sup\.txt di folder belum masuk commit, jadi Git berhenti\. Pindah dulu ke (.+), lalu commit di sana\.$/, "sup.txt has uncommitted changes in the folder, so Git stopped. Switch to $1 first, then commit there."],
  ],
};

export default pack;
