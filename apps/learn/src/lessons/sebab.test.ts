import { expect, test } from "bun:test";
import { startOf, unlike, writtenAs } from "./sebab";

test("a function is told apart from the program around it, also with braces inside", () => {
  const code = "let n = 5; // function f(x) {\nfunction f(a, b) {\n  if (a) { return 1; }\n  return b;\n}\nf(1, 2);";
  expect(writtenAs(code, "f")).toEqual({ params: ["a", "b"], body: "\n  if (a) { return 1; }\n  return b;\n", rest: "let n = 5; \n\nf(1, 2);" });
  expect([writtenAs(code, "g"), startOf(code, "n"), startOf("let n = m;", "n")]).toEqual([undefined, 5, undefined]);
  expect([startOf("let n = 70 + 10;\nn = 5;", "n"), startOf("function f() {\n  let n = 1;\n}\nlet n = 2;\nf();", "n")]).toEqual([80, 2]);
});
test("a value that differs from the task is named, and a number in quotes is called a text", () => {
  expect([unlike(["skor", 80, 80]), unlike(["skor", 50, 80], ["bintang", 20, 2]), unlike(["skor", "80", 80])]).toEqual([undefined, "isi awalnya belum cocok. skor harusnya 80, dan bintang 2.", '"80" pakai tanda kutip itu teks. Isi skor harusnya 80, tanpa tanda kutip.']);
});
