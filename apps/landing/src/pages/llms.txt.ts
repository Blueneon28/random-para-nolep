import type { APIRoute } from "astro";
import { topics, topicsEn } from "../lib/topics";

export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => (site ? new URL(path, site).href : path);
  return new Response(`# Random Para Nolep

> Tempat belajar IT gratis dan non-profit berbahasa Indonesia & Inggris, buat orang yang lebih nyaman belajar dari kamar.
> Free, non-profit IT learning in Indonesian & English, for people who prefer learning from their room.

Contoh soal di halaman utama bisa dicoba tanpa akun. Progres disimpan di browser pengunjung.

## Halaman / Pages

- [Beranda (ID)](${link("/")}): peta belajar dan contoh soal
- [Tentang (ID)](${link("/tentang/")}): tujuan, cara dibuat, dan data pengunjung
- [Home (EN)](${link("/en/")}): learning map and sample exercises
- [About (EN)](${link("/en/about/")}): mission, how it is made, and visitor data

## Topik contoh soal / Sample topics

${topics.map((topic, i) => `- ${topic.name}: ${topic.concept} / ${topicsEn[i]!.concept}`).join("\n")}
`);
};
