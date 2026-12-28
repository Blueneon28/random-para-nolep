/**
 * The number of a commit, worked out the way Git does it, so that a practice repo shows the same numbers as a real one
 * with the same content. The browser has SHA-1 too, but only as a promise, and a command here answers at once.
 */
export type Files = Record<string, string>;
export type Written = { files: Files; parents: string[]; name: string; mail: string; at: number; message: string };

const bytes = (text: string) => new TextEncoder().encode(text);
const joined = (parts: Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) { out.set(part, at); at += part.length; }
  return out;
};
const turn = (word: number, by: number) => (word << by) | (word >>> (32 - by));

function sha1(data: Uint8Array) {
  const size = ((data.length + 8) >> 6) * 64 + 64, view = new DataView(new ArrayBuffer(size));
  data.forEach((byte, i) => view.setUint8(i, byte));
  view.setUint8(data.length, 0x80);
  view.setUint32(size - 4, data.length * 8);
  const sum = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0], words = new Int32Array(80);
  for (let block = 0; block < size; block += 64) {
    for (let i = 0; i < 80; i++) words[i] = i < 16 ? view.getInt32(block + i * 4) : turn(words[i - 3]! ^ words[i - 8]! ^ words[i - 14]! ^ words[i - 16]!, 1);
    let [a, b, c, d, e] = sum as [number, number, number, number, number];
    for (let i = 0; i < 80; i++) {
      const mix = i < 20 ? ((b & c) | (~b & d)) + 0x5a827999 : i < 40 ? (b ^ c ^ d) + 0x6ed9eba1 : i < 60 ? ((b & c) | (b & d) | (c & d)) + 0x8f1bbcdc : (b ^ c ^ d) + 0xca62c1d6;
      [a, b, c, d, e] = [(turn(a, 5) + mix + e + words[i]!) | 0, a, turn(b, 30), c, d];
    }
    [a, b, c, d, e].forEach((word, i) => { sum[i] = (sum[i]! + word) | 0; });
  }
  return sum.map((word) => (word >>> 0).toString(16).padStart(8, "0")).join("");
}
const idOf = (kind: string, body: Uint8Array) => sha1(joined([bytes(`${kind} ${body.length}\0`), body]));

export const fileId = (text: string) => idOf("blob", bytes(text));
const treeId = (files: Files) => idOf("tree", joined(Object.keys(files).sort().flatMap((name) => [
  bytes(`100644 ${name}\0`), Uint8Array.from(fileId(files[name]!).match(/../g)!, (pair) => parseInt(pair, 16)),
])));
export function commitId({ files, parents, name, mail, at, message }: Written) {
  const who = `${name} <${mail}> ${at} +0700`;
  return idOf("commit", bytes([`tree ${treeId(files)}`, ...parents.map((one) => `parent ${one}`), `author ${who}`, `committer ${who}`, "", `${message}\n`].join("\n")));
}
