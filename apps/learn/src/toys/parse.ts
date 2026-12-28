/**
 * Reads the JavaScript of the programming lessons into statements. What it does not know it names, with what to write
 * instead: a learner meets these sentences far more often than a program that works at once.
 */
export type Token = { kind: "number" | "text" | "word" | "sign" | "end"; is: string; /** What a text says, without its quotes. */ says?: string; line: number; from: number; to: number };
/** `text` is the piece of the program itself, as it was written. */
export type Expr = { line: number; text: string } & (
  | { kind: "value"; value: number | string | boolean | null | undefined }
  | { kind: "name"; name: string }
  | { kind: "sum"; sign: string; left: Expr; right: Expr }
  | { kind: "both"; sign: "&&" | "||"; left: Expr; right: Expr }
  | { kind: "not" | "minus" | "group"; of: Expr }
  | { kind: "call"; of: Expr; args: Expr[] }
  | { kind: "part"; of: Expr; key: Expr; dot: boolean }
  | { kind: "array"; items: Expr[] }
  | { kind: "object"; items: [key: string, value: Expr][] }
);
/** `end` is the line of the closing brace. */
export type Body = { list: Statement[]; end: number };
export type Statement = { line: number } & (
  | { kind: "let"; name: string; fixed: boolean; value?: Expr }
  /** `by` is the sign in front of =, as in i += 1. For i++ it is ++ and there is no value. */
  | { kind: "set"; to: Expr; by: string; value?: Expr }
  | { kind: "loose"; value: Expr }
  | { kind: "if"; test: Expr; then: Body; other?: Body; /** The line that else is on. */ otherLine?: number }
  | { kind: "while"; test: Expr; body: Body }
  | { kind: "for"; first?: Statement; test?: Expr; then?: Statement; body: Body }
  | { kind: "function"; name: string; params: string[]; body: Body; text: string }
  | { kind: "return"; value?: Expr }
  | { kind: "break" }
  | { kind: "block"; body: Body }
);
/** Where a name is made, to tell someone who uses it elsewhere. */
export type Made = { name: string; line: number; /** The function around it. */ within?: string; /** The if, else or loop with the braces around it, innermost. */ block?: { what: string; line: number }; /** In the head of a for. */ loop?: boolean };

/** `real` is what a browser says for the same program. It is left out when the program is fine there, and only not used here. */
export class Fault extends Error { unused = false; constructor(readonly line: number, text: string, readonly real?: string, readonly endless?: boolean) { super(text); } }
/** For what a browser would run. */
export const unused = (line: number, text: string) => Object.assign(new Fault(line, text), { unused: true });

const KNOWN = ["let", "const", "if", "else", "while", "for", "break", "function", "return", "true", "false", "null", "undefined"];
/** Words of the language that no lesson uses. */
const LATER = ["var", "do", "switch", "case", "continue", "class", "new", "this", "typeof", "instanceof", "in", "of", "try", "catch", "throw", "import", "export", "async", "await", "delete", "void", "yield"];
const VALUES: Record<string, boolean | null | undefined> = { true: true, false: false, null: null, undefined: undefined };
const isWord = (token: Token, ...words: string[]) => token.kind === "word" && words.includes(token.is);
const SHAPE = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(\d{1,3}(?:[.,]\d{3})+(?!\d))|(\d+(?:\.\d+)?)|((["'])(?:[^"'\\\n]|\\.|(?!\5)["'])*(\5?))|([\p{L}_$][\p{L}\d_$]*)|(===|!==|=>|==|!=|<=|>=|&&|\|\||\+\+|--|\*\*|\.\.\.|[-+*/%]=|\S)/gu;
const ESCAPED: Record<string, string> = { n: "\n", t: "\t" };
const SIGNS = ["=", "===", "!==", "<", ">", "<=", ">=", "&&", "||", "!", "+", "-", "*", "/", "%", "++", "--", "+=", "-=", "*=", "/=", "%=", "(", ")", "[", "]", "{", "}", ",", ";", ".", ":"];
const INSTEAD: Record<string, string> = {
  "==": "Untuk membandingkan, pakai === dengan tiga tanda sama dengan. Tanda == kadang menganggap sama dua nilai yang jenisnya beda.",
  "!=": "Untuk memeriksa bahwa dua nilai berbeda, pakai !== dengan dua tanda sama dengan.",
  "=>": "Untuk membandingkan, tulis >= dengan tanda = di belakang. Fungsi yang memakai => belum dipakai di sini.",
  "&": "Tulis && dengan dua tanda.", "|": "Tulis || dengan dua tanda.",
  "`": 'Tanda ` belum dipakai di sini. Pakai tanda kutip biasa, misalnya "Dini".',
  "“": 'Tanda kutipnya miring. Pakai yang lurus, misalnya "Dini".',
};
for (const one of "”‘’„") INSTEAD[one] = INSTEAD["“"]!;
const ONE = "Satu = itu mengisi. Untuk menanyakan sama atau tidak, tulis ===.";
const BROKEN = "SyntaxError: Invalid or unexpected token";

export function tokensOf(code: string): Token[] {
  const out: Token[] = [], find = new RegExp(SHAPE);
  let line = 1, seen = 0, inside = 0;
  for (let hit; (hit = find.exec(code));) {
    let [is, comment, thousands, number] = hit;
    const [, , , , text, , closed, word] = hit;
    for (; seen < hit.index; seen++) if (code[seen] === "\n") line++;
    if (comment) continue;
    if (thousands) {
      // In a list 100,200 is two numbers. A number cannot start with 0, so 10,000 is one wherever it stands.
      const list = inside > 0 && !/[.]|,0/.test(is);
      // 10.000 is ten to JavaScript. Nobody here means that. 0.125 is what it says.
      if (!list && !/^0\.\d+$/.test(is)) throw (/^\d+\.\d+$/.test(is) ? unused : (at: number, text: string) => new Fault(at, text))(line, `Tulis ${is.replace(/[.,]/g, "")}, tanpa titik atau koma. Di kode, titik berarti koma desimal.`);
      if (list) { is = is.split(",")[0]!; find.lastIndex = hit.index + is.length; }
      number = is;
    }
    const to = hit.index + is.length;
    if (number && /^0\d/.test(is)) throw new Fault(line, `Angka tidak boleh diawali 0. Tulis ${Number(is)}.`);
    if (number && /[\p{L}_$]/u.test(code[to] ?? "")) throw new Fault(line, "Nama tidak boleh diawali angka. Taruh hurufnya di depan.", BROKEN);
    if (text && !closed) throw new Fault(line, `Teksnya belum ditutup. Tambahkan ${text[0]} di ujungnya.`, BROKEN);
    if (!number && !text && !word && !SIGNS.includes(is)) throw /[“”‘’„@#\\]/.test(is) ? new Fault(line, INSTEAD[is] ?? `Tanda ${is} belum dipakai di sini.`, BROKEN) : unused(line, INSTEAD[is] ?? `Tanda ${is} belum dipakai di sini.`);
    if ("([".includes(is)) inside++;
    if (")]".includes(is)) inside--;
    out.push({ kind: number ? "number" : text ? "text" : word ? "word" : "sign", is, line, from: hit.index, to, ...(text && { says: text.slice(1, -1).replace(/\\([\s\S])/g, (_, one: string) => ESCAPED[one] ?? one) }) });
  }
  return [...out, { kind: "end", is: "", line: out.at(-1)?.line ?? 1, from: code.length, to: code.length }];
}

/** The words of V8, which Chrome and Node run on. Firefox and Safari have others for the same mistakes. */
const unexpected = (token: Token) => `SyntaxError: ${token.kind === "end" ? "Unexpected end of input" : token.kind === "number" ? "Unexpected number" : token.kind === "text" ? "Unexpected string"
  : token.kind === "word" && !KNOWN.slice(2, 12).includes(token.is) ? `Unexpected identifier '${token.is}'` : `Unexpected token '${token.is}'`}`;

export function parse(code: string): { list: Statement[]; made: Made[] } {
  const tokens = tokensOf(code), made: Made[] = [];
  let at = 0, within: string | undefined, loops = 0, /** The last if or loop without a brace, which a brace without its pair may belong to. */ bare: { what: string; line: number } | undefined;
  /** What is made between the braces around this spot, innermost last. */
  const around: Map<string, number>[] = [new Map()];
  /** What those braces belong to. Nothing for the outside and for a function. */
  const blocks: Made["block"][] = [undefined];
  const now = () => tokens[at]!, after = () => tokens[at + 1] ?? tokens.at(-1)!, next = () => tokens[at++]!, last = () => tokens[at - 1] ?? now();
  const is = (sign: string) => now().kind === "sign" && now().is === sign;
  const want = (sign: string, line: number, text: string, /** Null when the browser says something else there. */ real: string | null = unexpected(now())) => { if (!is(sign)) throw new Fault(line, text, real ?? undefined); at++; };
  const cut = (from: number) => code.slice(tokens[from]!.from, last().to);

  function name(line: number, example: string): string {
    const token = now();
    if (token.kind !== "word") throw new Fault(line, example);
    if (KNOWN.includes(token.is) || LATER.includes(token.is)) throw new Fault(line, `${token.is} sudah punya arti sendiri di JavaScript, jadi tidak bisa dipakai sebagai nama.`);
    at++;
    return token.is;
  }
  function declare(one: string, line: number, isFunction = false) {
    const here = around.at(-1)!, was = here.get(one);
    if (was && isFunction) throw unused(line, `${one} sudah dibuat di baris ${was}. Beri nama lain.`);
    if (was) throw new Fault(line, `${one} sudah dibuat di baris ${was}. Untuk mengganti isinya, tulis tanpa let.`, `SyntaxError: Identifier '${one}' has already been declared`);
    here.set(one, line);
    made.push({ name: one, line, within, block: blocks.at(-1) });
  }

  // Expressions, from what binds loosest to what binds tightest.
  const LEVELS = [["||"], ["&&"], ["===", "!=="], ["<", ">", "<=", ">="], ["+", "-"], ["*", "/", "%"]];
  function expr(line: number, level = 0): Expr {
    if (level === LEVELS.length) return unary(line);
    const from = at;
    let left = expr(line, level + 1);
    while (now().kind === "sign" && LEVELS[level]!.includes(now().is)) {
      const token = next(), { is: sign } = token;
      if (is("=") && (sign === "<" || sign === ">") && now().from >= token.to) throw new Fault(token.line, `Tulis ${sign}= rapat, tanpa spasi.`, unexpected(now()));
      const right = expr(line, level + 1), text = cut(from);
      left = sign === "&&" || sign === "||" ? { kind: "both", sign, left, right, line: token.line, text } : { kind: "sum", sign, left, right, line: token.line, text };
    }
    return left;
  }
  function unary(line: number): Expr {
    const from = at, token = now();
    if (is("-") || is("!")) { at++; const of = unary(line); return { kind: token.is === "-" ? "minus" : "not", of, line: token.line, text: cut(from) }; }
    let one = part(line);
    for (;;) {
      const { line: here } = now();
      if (is(".")) {
        at++;
        const key = next();
        if (key.kind !== "word") { at--; throw new Fault(here, "Sesudah titik harus ada nama, misalnya nilai.length.", unexpected(key)); }
        one = { kind: "part", of: one, key: { kind: "value", value: key.is, line: key.line, text: key.is }, dot: true, line: key.line, text: cut(from) };
      } else if (is("[")) {
        at++;
        if (is("]")) throw new Fault(here, "Di antara [ dan ] harus ada nomornya, misalnya nilai[0].", unexpected(now()));
        const key = expr(here);
        want("]", here, "Kurung [ belum ditutup. Tambahkan ].");
        one = { kind: "part", of: one, key, dot: false, line: here, text: cut(from) };
      } else if (is("(")) {
        at++;
        const args = listed(")", here, "Kurung ( belum ditutup. Tambahkan ).", "SyntaxError: missing ) after argument list");
        one = { kind: "call", of: one, args, line: here, text: cut(from) };
      } else return one;
    }
  }
  /** What stands between brackets with a comma after each. */
  function listed(end: string, line: number, open: string, real?: string): Expr[] {
    const out: Expr[] = [];
    while (!is(end)) {
      if (now().kind === "end" || is(";")) throw new Fault(line, open, unexpected(now()));
      out.push(expr(line));
      if (is("=") && ["name", "part"].includes(out.at(-1)!.kind)) throw after().is === "=" ? new Fault(line, ONE, unexpected(after())) : unused(line, ONE);
      if (!is(",")) break;
      at++;
    }
    if (!is(end) && now().line === last().line && ["number", "text", "word"].includes(now().kind)) throw new Fault(now().line, `Sebelum ${now().is} kurang koma atau tanda hitung.`, real ?? unexpected(now()));
    want(end, line, open, real ?? unexpected(now()));
    return out;
  }
  function part(line: number): Expr {
    const from = at, token = next(), here = token.line;
    if (token.kind === "number") return { kind: "value", value: Number(token.is), line: here, text: token.is };
    if (token.kind === "text") return { kind: "value", value: token.says!, line: here, text: token.is };
    if (token.kind === "word" && token.is in VALUES && Object.hasOwn(VALUES, token.is)) return { kind: "value", value: VALUES[token.is], line: here, text: token.is };
    if (isWord(token, "function")) throw unused(here, "Di sini fungsi dibuat di barisnya sendiri, misalnya function sapa() { }.");
    if (isWord(token, ...LATER)) throw unused(here, `${token.is} belum dipakai di sini.`);
    if (token.kind === "word" && !KNOWN.includes(token.is)) return { kind: "name", name: token.is, line: here, text: token.is };
    if (token.is === "(") { const of = expr(line); want(")", here, "Kurung ( belum ditutup. Tambahkan )."); return { kind: "group", of, line: here, text: cut(from) }; }
    if (token.is === "[") { const items = listed("]", here, "Kurung [ belum ditutup. Tambahkan ]."); return { kind: "array", items, line: here, text: cut(from) }; }
    if (token.is === "{") {
      const items: [string, Expr][] = [];
      while (!is("}")) {
        const key = next();
        if (!["word", "text", "number"].includes(key.kind)) { at--; throw new Fault(key.kind === "end" ? here : key.line, key.kind === "end" ? "Kurung { belum ditutup. Tambahkan }." : `Ada ${key.is} yang tidak pada tempatnya. Isi objek ditulis nama: nilai.`, unexpected(key)); }
        want(":", key.line, `Sesudah ${key.is} harus ada titik dua dan isinya, misalnya ${key.is}: 5.`, is(",") || is("}") ? null : unexpected(now()));
        items.push([key.says ?? key.is, expr(key.line)]);
        if (!is(",")) break;
        at++;
      }
      if (["word", "text"].includes(now().kind)) throw new Fault(last().line, `Sebelum ${now().is} kurang koma.`, unexpected(now()));
      want("}", here, "Kurung { belum ditutup. Tambahkan }.");
      return { kind: "object", items, line: here, text: cut(from) };
    }
    at--;
    const before = tokens[at - 1], named = tokens.slice(0, at).reverse().find((one) => one.kind === "word" && one.line === here && !KNOWN.includes(one.is));
    if (/^([<>]=?|[=!]==)$/.test(token.is) && before && (before.is === "&&" || before.is === "||")) throw new Fault(here, `Sesudah ${before.is} harus ada perbandingan yang lengkap, misalnya ${named?.is ?? "uang"} ${token.is} ${after().kind === "number" ? after().is : 10}.`, unexpected(token));
    if (is("=") || is("<") || is(">")) throw new Fault(here, `Ada ${token.is} yang tidak pada tempatnya. Tanda pembanding ditulis rapat: ===, <= atau >=.`, unexpected(token));
    throw new Fault(token.kind === "end" || here > last().line ? last().line : here, token.kind === "end" || token.is === ";" || here > last().line ? "Barisnya belum selesai. Masih ada yang kurang di ujungnya." : `Ada ${token.is} yang tidak pada tempatnya.`, unexpected(token));
  }

  /** A statement ends at ; or, as in JavaScript, where the next one starts on a new line. */
  function close(line: number) {
    if (is(";")) { at++; return; }
    if (now().kind === "end" || is("}") || now().line > last().line) return;
    if (is(",")) throw unused(line, "Satu baris untuk satu nama. Akhiri dengan ; lalu tulis yang berikutnya di baris baru.");
    if (is("=") && after().is === "<") throw new Fault(line, "Tulis <= dengan tanda = di belakang.", "SyntaxError: Invalid left-hand side in assignment");
    throw new Fault(line, is("=") ? "Tanda = cuma boleh sesudah satu nama." : `Ada ${now().is} yang tidak pada tempatnya. Mungkin kurang tanda ; atau tanda hitung.`, is("=") ? "SyntaxError: Invalid left-hand side in assignment" : unexpected(now()));
  }
  /** Between braces, or the one statement that JavaScript allows without them. */
  function body(what: string, line: number, names: string[] = []): Body {
    if (!is("{")) {
      if (isWord(now(), "let", "const")) throw new Fault(now().line, `Isi ${what} ditulis di antara { dan }.`, "SyntaxError: Lexical declaration cannot appear in a single-statement context");
      if (is(";")) throw unused(line, `Tanda ; ini memutus ${what} dari isinya. Hapus ; sesudah kurung.`);
      if (now().kind === "end") throw new Fault(line, `Isi ${what} belum ada. Tulis di antara { dan }.`, unexpected(now()));
      bare = { what, line };
      const only = statement();
      return { list: only ? [only] : [], end: last().line };
    }
    const open = next();
    around.push(new Map(names.map((one) => [one, line])));
    blocks.push(what === "fungsi" ? undefined : { what, line });
    const list: Statement[] = [];
    while (!is("}")) {
      if (now().kind === "end") throw new Fault(open.line, `Kurung { di baris ${open.line} belum ditutup. Tambahkan }.`, unexpected(now()));
      const one = statement();
      if (one) list.push(one);
    }
    around.pop();
    blocks.pop();
    return { list, end: next().line };
  }
  /** The condition between ( and ). */
  function test(what: string, line: number): Expr {
    want("(", line, `Syaratnya ditulis di dalam kurung, misalnya ${what} (uang > 5).`);
    if (is(")")) throw new Fault(line, `Di dalam kurung ${what} belum ada syaratnya.`, unexpected(now()));
    const one = expr(line);
    if (is("=")) { const wrong = ONE, place = one.kind === "name" || one.kind === "part"; throw place && after().is !== "=" ? unused(line, wrong) : new Fault(line, wrong, place ? unexpected(after()) : "SyntaxError: Invalid left-hand side in assignment"); }
    want(")", line, `Kurung ( sesudah ${what} belum ditutup. Tambahkan ).`);
    return one;
  }
  /** `i = 0`, `i++` or `i += 1`, without the end of the line. Anything else is only worked out. */
  function change(line: number): Statement {
    if (is("++") || is("--")) throw unused(line, `Tulis ${now().is} di belakang namanya, misalnya i${now().is}.`);
    const to = expr(line), sign = now();
    const settable = to.kind === "name" || to.kind === "part";
    if (sign.kind === "sign" && settable && (sign.is === "++" || sign.is === "--") && sign.line === last().line) { at++; return { kind: "set", to, by: sign.is, line }; }
    if (sign.kind === "sign" && settable && /^[-+*/%]?=$/.test(sign.is) && !(sign.is === "=" && after().is === "<")) {
      at++;
      if (is("=")) throw new Fault(line, "Untuk membandingkan, tulis === rapat, tanpa spasi.", unexpected(now()));
      return { kind: "set", to, by: sign.is.slice(0, -1), value: value(line), line };
    }
    if (is("++") || is("--")) throw new Fault(line, `Tanda ${sign.is} cuma boleh sesudah satu nama.`, "SyntaxError: Invalid left-hand side expression in postfix operation");
    return { kind: "loose", value: to, line };
  }
  /** What stands on the right of =. */
  function value(line: number): Expr {
    const one = expr(line);
    if (is("++") || is("--")) throw unused(line, `Tulis ${one.text}${now().is} di barisnya sendiri.`);
    if (is("=") && after().is !== "<" && (one.kind === "name" || one.kind === "part")) throw unused(line, "Satu baris cuma boleh punya satu tanda =. Untuk membandingkan, pakai ===.");
    return one;
  }
  function makingName(line: number): Statement {
    const word = next().is, fixed = word === "const";
    const one = name(line, `Sesudah ${word} harus ada nama, misalnya ${word} uang = 10000;`);
    declare(one, line);
    if (is("=")) { at++; if (is("=")) throw new Fault(line, "Untuk memasukkan nilai, cukup satu tanda =.", unexpected(now())); return { kind: "let", name: one, fixed, value: value(line), line }; }
    const ends = is(";") || is("}") || now().kind === "end" || now().line > last().line;
    if (fixed && ends) throw new Fault(line, `Sesudah ${one} belum ada tanda = dan isinya. const harus langsung diisi.`, "SyntaxError: Missing initializer in const declaration");
    if (!ends) throw new Fault(line, now().kind === "word" ? `Nama tidak boleh pakai spasi. Sambung saja, misalnya ${one}${now().is[0]!.toUpperCase()}${now().is.slice(1)}.` : `Sesudah ${one} belum ada tanda = dan isinya.`, is(",") ? undefined : unexpected(now()));
    return { kind: "let", name: one, fixed, line };
  }

  function statement(): Statement | undefined {
    const first = now(), { line } = first;
    if (is(";")) { at++; return; }
    if (is("{")) return { kind: "block", body: body("blok", line), line };
    if (is("}")) throw new Fault(line, bare ? `Ada } yang belum punya pasangan. Tambahkan { di ujung baris ${bare.line}, sesudah ${bare.what}.` : "Ada } yang belum punya pasangan. Hapus, atau tambahkan { di atasnya.", unexpected(first));
    if (first.kind !== "word") { const one = change(line); close(line); return one; }
    const small = first.is.toLowerCase(), follows = after();
    if (small !== first.is && KNOWN.slice(0, 9).includes(small) && follows.line === line && (follows.kind === "word" || follows.is === "(" || follows.is === "{" || small === "return")) {
      // The browser takes If (...) for a call, and only stumbles over what comes after it.
      let end = at + 1;
      if (follows.is === "(") for (let open = 0; tokens[end]!.kind !== "end"; end++) { open += tokens[end]!.is === "(" ? 1 : tokens[end]!.is === ")" ? -1 : 0; if (!open) { end++; break; } }
      const odd = tokens[end]!, real = odd.line === line && (odd.is === "{" || ["number", "text"].includes(odd.kind) || odd.kind === "word" && !KNOWN.includes(odd.is)) ? unexpected(odd) : undefined;
      throw new Fault(line, `${small} ditulis dengan huruf kecil semua, bukan ${first.is}.`, real);
    }
    if (isWord(first, "let", "const")) { const one = makingName(line); close(line); return one; }
    if (first.is === "var") throw unused(line, "var belum dipakai di sini. Pakai let.");
    if (first.is === "else") throw new Fault(line, "else harus persis sesudah } dari sebuah if.", unexpected(first));
    if (first.is === "if") {
      at++;
      const one = test("if", line), then = body("if", line);
      if (!isWord(now(), "else")) return { kind: "if", test: one, then, line };
      const { line: otherLine } = next(), from = at;
      if (is("(")) {
        expr(otherLine);
        if (is("{")) throw new Fault(otherLine, "else tidak punya syarat. Kalau perlu syarat, tulis else if (...).", unexpected(now()));
        at = from;
      }
      return { kind: "if", test: one, then, other: body("else", otherLine), otherLine, line };
    }
    if (first.is === "while") { at++; const one = test("while", line); loops++; const inner = body("while", line); loops--; return { kind: "while", test: one, body: inner, line }; }
    if (first.is === "for") return counted(line);
    if (first.is === "break") {
      at++;
      if (!loops) throw new Fault(line, "break cuma boleh di dalam loop.", "SyntaxError: Illegal break statement");
      close(line);
      return { kind: "break", line };
    }
    if (first.is === "function") return makingFunction(line);
    if (first.is === "return") {
      at++;
      if (!within) throw new Fault(line, "return cuma boleh di dalam fungsi.", "SyntaxError: Illegal return statement");
      const empty = is(";") || is("}") || now().kind === "end" || now().line > line, one = empty ? undefined : value(line);
      close(line);
      return { kind: "return", value: one, line };
    }
    if (LATER.includes(first.is)) throw unused(line, `${first.is} belum dipakai di sini.`);
    if (follows.kind === "word" && follows.line === line) throw new Fault(line, `${first.is} belum dikenal. Kalau mau membuat nama baru, awali dengan let.`, unexpected(follows));
    const one = change(line);
    if (one.kind === "loose" && one.value.text === "console.log" && now().kind !== "end" && now().line === line && !is(";")) throw new Fault(line, "Sesudah console.log harus ada kurung, misalnya console.log(uang);", unexpected(now()));
    close(line);
    return one;
  }
  function counted(line: number): Statement {
    at++;
    want("(", line, "Sesudah for harus ada kurung, misalnya for (let i = 0; i < 3; i++).");
    around.push(new Map());
    const apart = (what: string) => {
      want(";", line, is(",") ? "Di dalam for, pemisahnya titik koma, bukan koma." : `Di dalam for, sesudah ${what} harus ada titik koma.`, is(",") ? null : unexpected(now()));
    };
    if (isWord(now(), "let", "const") && isWord(tokens[at + 2] ?? now(), "of", "in")) throw unused(line, `for ... ${tokens[at + 2]!.is} belum dipakai di sini. Pakai for (let i = 0; i < 3; i++).`);
    const first = is(";") ? undefined : isWord(now(), "let", "const") ? makingName(line) : change(line);
    if (first?.kind === "let") Object.assign(made.at(-1)!, { block: undefined, loop: true });
    apart("awalnya");
    const one = is(";") ? undefined : expr(line);
    apart("syaratnya");
    const then = is(")") ? undefined : change(line);
    want(")", line, "Kurung ( sesudah for belum ditutup. Tambahkan ).", is(",") || is(";") && !then ? null : unexpected(now()));
    loops++;
    const inner = body("for", line);
    loops--;
    around.pop();
    return { kind: "for", first, test: one, then, body: inner, line };
  }
  function makingFunction(line: number): Statement {
    const from = at++;
    if (is("(")) throw new Fault(line, "Fungsinya belum punya nama, misalnya function sapa() { }.", "SyntaxError: Function statements require a function name");
    const one = name(line, "Sesudah function harus ada nama, misalnya function sapa() { }.");
    declare(one, line, true);
    want("(", line, `Sesudah ${one} harus ada kurung, misalnya function ${one}() { }.`);
    const params: string[] = [];
    while (!is(")")) {
      if (now().kind !== "word") throw new Fault(line, is("{") || now().kind === "end" ? "Kurung ( belum ditutup. Tambahkan )." : "Di dalam kurung sesudah nama fungsi cuma boleh ada nama, dipisah koma.", is("{") || is("[") ? undefined : unexpected(now()));
      const param = name(line, "");
      if (params.includes(param)) throw new Fault(line, `${param} ditulis dua kali di dalam kurung. Beri nama yang berbeda.`, "SyntaxError: Duplicate parameter name not allowed in this context");
      params.push(param);
      if (is("=")) throw unused(line, "Di dalam kurung ini cukup namanya. Isinya diberikan waktu fungsinya dipanggil.");
      if (!is(",")) break;
      at++;
    }
    want(")", line, now().kind === "word" ? "Nama di dalam kurung dipisah dengan koma." : "Kurung ( belum ditutup. Tambahkan ).");
    if (!is("{")) throw new Fault(line, "Isi fungsi ditulis di antara { dan }.", unexpected(now()));
    const outer = within, had = loops;
    within = one; loops = 0;
    for (const param of params) made.push({ name: param, line, within });
    const inner = body("fungsi", line, params);
    within = outer; loops = had;
    return { kind: "function", name: one, params, body: inner, text: cut(from), line };
  }

  const list: Statement[] = [];
  while (now().kind !== "end") { const one = statement(); if (one) list.push(one); }
  return { list, made };
}
