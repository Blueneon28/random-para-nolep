import { expect, test } from "bun:test";
import { lessons } from "../lessons";
import { examId, exams } from "../lessons/kasus-ujian";
import { routeOf, to } from "./route";
import { slugs } from "./slugs";

test("every lesson has an address of its own that says what it is about", () => {
  expect(Object.keys(slugs).sort()).toEqual(lessons.map((lesson) => lesson.id).sort());
  expect(new Set(Object.values(slugs)).size).toBe(lessons.length);
  for (const slug of Object.values(slugs)) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
});
test("an address leads back to the screen it was made for", () => {
  const routes = [...lessons.flatMap(({ id }) => [id, `ulang/${id}`]), ...Object.keys(exams).map(examId), "", "skill", "catatan", "kamus", "ulang", "akun", "masuk", "masuk/google-gagal", "admin/nyangkut", "proyek/frontend", "library", "library/internet/foto/3"];
  for (const route of routes) expect([route, routeOf(to(route))]).toEqual([route, route]);
  expect([to("penjawab"), to("ujian-tampilan"), to("ulang/nyasar"), to("")]).toEqual(["/materi/server", "/ujian/tampilan", "/ulang/alamat-ip", "/"]);
});
test("the id of a lesson still finds it, and a word every object knows does not", () => {
  expect(routeOf("/materi/penjawab")).toBe("penjawab");
  expect(routeOf("/materi/constructor")).toBe("materi/constructor");
  expect(routeOf("/materi/server/")).toBe("penjawab");
});
test("the key to a new password is never part of what a browser sends", () => { expect(to("atur-ulang/rahasia")).toBe("/#/atur-ulang/rahasia"); });
