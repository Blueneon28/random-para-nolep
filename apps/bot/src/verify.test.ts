import { expect, spyOn, test } from "bun:test";
import { OPEN, verifier } from "./verify";

/** One person pressing buttons, with only the parts of Discord that verify.ts touches. */
function visit({ fails = false, greetFails = false } = {}) {
  const roles = new Set<string>(), said: string[] = [], greeted: string[] = [];
  const answer = verifier({ role: "member", start: "1", ask: "2", welcome: async (text) => { if (greetFails) throw new Error("no"); greeted.push(text); } });
  const press = (customId: string, locale = "id") => answer({
    customId, locale, user: { id: "9" },
    member: { roles: { cache: roles, add: async (role: string) => { await Bun.sleep(1); if (fails) throw new Error("no"); roles.add(role); } } },
    reply: async ({ content }: { content: string }) => said.push(content),
    editReply: async ({ content }: { content: string }) => said.push(content),
    deferUpdate: async () => {},
  } as never);
  return { roles, said, greeted, press };
}

test("the right answer opens the server and greets once, also when pressed twice", async () => {
  const { roles, said, greeted, press } = visit();
  await press(OPEN);
  await Promise.all([press("verify:cat"), press("verify:cat")]);
  await press("verify:cat");
  expect([...roles]).toEqual(["member"]);
  expect(greeted).toEqual(["Selamat datang, <@9>! Mulai dari <#1>, dan tanya di <#2> kalau bingung.\n*Welcome! Start at <#1>, and ask in <#2> if you get stuck.*"]);
  expect(said.at(-1)).toContain("sudah masuk");
});

test("a wrong answer gives nothing, and the right one right after it has to wait", async () => {
  const { roles, said, greeted, press } = visit();
  await press("verify:dog");
  await press("verify:cat");
  expect(roles.size + greeted.length).toBe(0);
  expect(said.at(-1)).toContain("Tunggu");
});

test("without the role nobody is greeted, and without a greeting the role still counts", async () => {
  const log = spyOn(console, "error").mockImplementation(() => {});
  const stuck = visit({ fails: true }), quiet = visit({ greetFails: true });
  await stuck.press("verify:cat");
  await quiet.press("verify:cat", "en-US");
  log.mockRestore();
  expect(stuck.greeted).toEqual([]);
  expect(stuck.said).toEqual(["Jawabanmu benar, tapi aku gagal membukakan pintunya. Tolong kabari admin."]);
  expect(quiet.roles.has("member")).toBe(true);
  expect(quiet.said[0]).toStartWith("Right!");
});
