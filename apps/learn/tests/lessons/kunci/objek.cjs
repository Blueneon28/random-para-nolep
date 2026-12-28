/** The answers of "Kartu Moci", part by part. What each field means is in main.cjs. */
const { press, pick, write, then } = require("../gerak.cjs");
const { run, guess, said, tried, calm } = require("../program.cjs");

const part = (text) => pick(".options button", text), back = (text) => pick(".code .choice button", text);
/** Takes out what stands in the line, puts these pieces in, and hears what comes of it. */
const path = (pieces, reply) => async (page) => {
  while (await page.locator(".code .choice button").count()) await page.locator(".code .choice button").first().click();
  for (const one of pieces) await part(one)(page);
  await then(run, said(reply))(page);
};
const STOK = (line) => `let teh = { nama: "es teh", harga: 4000, stok: 10 };\n${line}\nconsole.log(teh.stok);`;
const LIST = "let nota = [\n  { harga: 4000, jumlah: 3 },\n  { harga: 15000, jumlah: 2 }\n];";
const NOTA = (body, end = "console.log(total);") => `${LIST}\nlet total = 0;\nfor (let i = 0; i < nota.length; i++) {\n  ${body}\n}\n${end}`, PAY = "total = total + nota[i].harga * nota[i].jumlah;";

module.exports = {
  resume: 3,
  parts: [
    { id: "kartu-moci", wrong: then(guess("3"), said("3 itu umur Moci yang lama"), guess("4"), said("4 masuk ke umur")), right: guess("5"), board: [["empat", guess("4")], ["benar", guess("5")]] },
    { id: "kontak-raka", hint: true, wrong: then(run, said("Itu menampilkan Raka"), part("kontak.umur"), run, said("Itu menampilkan 12"), part("kontak.alamat"), run, said("tidak ada alamat di kontak ini")),
      right: then(part("kontak.kota"), run), board: [["alamat", then(part("kontak.alamat"), run)], ["benar", then(part("kontak.kota"), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "harga-esteh", hint: true, wrong: then(part(".harga"), part("[1]"), run, said("Yang dipilih pertama harus objeknya")),
      right: then(calm(path([], "Itu seluruh array"), path(["[0]", ".harga"], "15000 itu harga bakso"), path(["[1]", ".nama"], "Objeknya sudah benar"), path(["[0]", ".nama"], "Itu nama di indeks 0"), path(["[1]"], "Itu satu objek utuh"),
        path([".harga"], "Array menu tidak punya properti itu"), path(["[0]", "[1]"], "Pilih satu indeks, lalu satu properti")), back("[0]"), part(".harga"), run),
      board: [["terbalik", then(part(".harga"), part("[1]"), run)], ["benar", then(back(".harga"), part(".harga"), run)]] },
    { id: "stok-esteh", hint: true, wrong: then(write("stok.js", STOK("teh.stok = 9;")), run, said("cuma kalau stok awalnya 10")),
      right: then(press("Ubah kode"), tried("stok.js", [STOK(""), "Stoknya masih 10"], [STOK("teh.stok - 1;"), "belum disimpan"], [STOK("teh.stok = teh.stok + 1;"), "malah bertambah"], [STOK("teh = teh - 1;"), "mengganti seluruh isi teh"],
        [STOK("stok = stok - 1;"), "stok ada di dalam teh"], [STOK("console.log(teh.stok - 1);"), "belum disimpan"], [STOK("teh.harga = teh.harga - 1;"), "Yang diganti teh.harga"], [STOK("teh.stok = teh.stok - 2;"), "Layar menampilkan 8, bukan 9"]), write("stok.js", STOK("teh.stok = teh.stok - 1;")), run),
      board: [["tanpa teh", then(write("stok.js", STOK("stok = stok - 1;")), run)], ["benar", then(write("stok.js", STOK("teh.stok = teh.stok - 1;")), run)]] },
    { id: "nota-dini", hint: true, wrong: then(write("nota.js", `${LIST}\nconsole.log(42000);`), run, said("Hitung dari isi nota")),
      right: then(press("Ubah kode"), tried("nota.js", ["console.log(42000);", "di array bernama nota"], [NOTA("total = total + nota[i].harga;"), "satu gelas dan satu mangkuk"], [NOTA("total = nota[i].harga * nota[i].jumlah;"), "bayaran belanjaan terakhir"],
        [NOTA("total = total + nota[i].harga * nota.jumlah;"), "NaN artinya"], [NOTA("total = total + nota.harga[i];"), "Pilih objeknya dulu"], [NOTA(`${PAY}\n  console.log(total);`, ""), "tampil dua kali"], [NOTA(PAY, ""), "Belum ada yang ditampilkan"],
        ["let nota = [{ harga: 42000, jumlah: 1 }];\nconsole.log(nota[0].harga * nota[0].jumlah);", "harus berisi dua objek"], [NOTA(PAY).replace("let i = 0", "let i = 1"), "30000 itu bakso saja"], [NOTA(PAY).replace("nota.length", "2"), "Pakai nota.length"], [NOTA("total = total + nota[i].jumlah;"), "Layar menampilkan 5, bukan 42000"]), write("nota.js", NOTA(PAY)), run),
      board: [["tanpa indeks", then(write("nota.js", NOTA("total = total + nota.harga[i];")), run)], ["benar", then(write("nota.js", NOTA(PAY)), run)]] },
    { id: "ingat-lagi", recall: { "Apa yang tampil": "hujan", "buku.halaman": "52", "Judul apa": "laut", "Tanda apa": "titik" } },
  ],
};
