/** The answers of "Raka boleh main?", part by part. What each field means is in main.cjs. */
const { pick, press, then } = require("../gerak.cjs"), { run, guess, code, pieces, tried } = require("../program.cjs");

const rule = (text) => then(pick(".options button", text), run);
const KERETA = (text) => code("kereta.js", `let tinggi = 120;\nconsole.log(${text});`);
const BOLEH = (text, pr = "true") => `let hari = "Sabtu";\nlet pr = ${pr};\nconsole.log(${text});`, NONTON = (text) => code("nonton.js", BOLEH(text));
const DUA = '(hari === "Sabtu" || hari === "Minggu")';

module.exports = {
  resume: 3,
  parts: [
    { id: "boleh-main", wrong: guess("true"), right: guess("false"), board: [["salah", guess("true false")], ["benar", guess("false")]] },
    { id: "tunai-kupon", hint: true, wrong: then(press("Ganti tunai jadi false"), run), right: then(press("Ganti kupon jadi false"), run) },
    { id: "teori", cards: 3, next: "Pilih barisnya" },
    { id: "dapur-nenek", hint: true, wrong: rule("nenek || !basah"), right: rule("(nenek && !basah") },
    { id: "kereta-mini", hint: true, wrong: KERETA("110 <= tinggi <= 150"), right: pieces("kereta.js", "let tinggi = 120;\n", "console.log( )", "tinggi", "lebih dari atau sama dengan", { type: "110" }, "dan", "tinggi", "kurang dari atau sama dengan", { type: "150" }),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah", KERETA("tinggi >= 110 || tinggi <= 150")], ["benar", KERETA("tinggi >= 110 && tinggi <= 150")]] },
    { id: "nonton-dini", hint: true, wrong: NONTON('pr && hari === "Sabtu" || hari === "Minggu"'),
      right: then(press("Ubah kode"), tried("nonton.js", [BOLEH('hari === "Sabtu" || hari === "Minggu" && pr'), "masih boleh di hari Sabtu"], [BOLEH('hari === "Sabtu" || "Minggu" && pr'), 'karena "Minggu" belum dibandingkan'], [BOLEH("hari && pr"), "Bandingkan hari dengan Sabtu"], [BOLEH("hari"), "layar menampilkan Senin"], [BOLEH(`${DUA} && pr`, '"true"'), "pakai tanda kutip itu teks"]),
        pieces("nonton.js", "", "let", { type: "hari" }, "sama dengan", "tanda kutip", { type: "Sabtu" }, "Ke tempat kosong berikutnya", "titik koma", "Baris baru", "let", { type: "pr" }, "sama dengan", "true", "titik koma", "Baris baru",
        "console.log( )", "pr", "dan", "kurung", "hari", "sama persis dengan", "tanda kutip", { type: "Sabtu" }, "Ke tempat kosong berikutnya", "atau", "hari", "sama persis dengan", "tanda kutip", { type: "Minggu" })),
      board: [["kurungnya", NONTON('hari === "Sabtu" || hari === "Minggu" && pr')], ["kutipnya", code("nonton.js", BOLEH(`${DUA} && pr`, '"true"'))], ["salah", NONTON('pr && (hari === "Sabtu" || "Minggu")')], ["benar", NONTON('pr && (hari === "Sabtu" || hari === "Minggu")')]] },
    { id: "ingat-lagi", recall: { "Apa yang tampil": "true", "Tulis yang ditampilkan": "false", "n paling besar": "5", "Tulis tanda": "&&" } },
  ],
};
