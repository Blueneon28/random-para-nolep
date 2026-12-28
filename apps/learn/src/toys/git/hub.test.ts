import { expect, test } from "bun:test";
import { accept, commitsIn, propose, sidesOf } from "./hub";
import { newWorld, put, withHub } from "./repo";
import { play } from "./run";

const URL = "https://github.com/dini/resep.git", SOUP = "Sup Nenek\nair 2 liter\nwortel 2\nkentang 3\ngaram 1 sendok";
test("a proposal changes main only once it is merged, and takes in what is pushed later", () => {
  let world = play(withHub(newWorld({ dini: { files: { "sup.txt": SOUP } }, raka: {} }), URL), "dini", "git init", "git add .", 'git commit -m "Resep"', `git remote add origin ${URL}`, "git push -u origin main");
  world = play(put(play(world, "raka", `git clone ${URL}`, "git switch -c coba-air"), "raka", "sup.txt", SOUP.replace("air 2", "air 4")), "raka", "git add .", 'git commit -m "Ubah air"', "git push -u origin coba-air");
  world = propose(world, "coba-air", "Ubah air");
  const main = () => { const hub = world.hubs[URL]!; return hub.commits[hub.branches.main!]!; };
  expect([commitsIn(world, URL, "coba-air").map(({ message }) => message), main().message]).toEqual([["Ubah air"], "Resep"]);
  world = play(put(world, "raka", "sup.txt", SOUP.replace("air 2", "air 4").replace("garam 1", "garam 2")), "raka", "git add .", 'git commit -m "Tambah garam"', "git push");
  // Someone else moved main in the meantime.
  world = play(put(world, "dini", "belanja.txt", "wortel"), "dini", "git add .", 'git commit -m "Belanja"', "git push");
  expect(sidesOf(world, URL, "coba-air").map((files) => files["sup.txt"]!.includes("garam 2"))).toEqual([false, true]);
  world = accept(world, URL, 1, { name: "Dini", mail: "dini@rumah.example", account: "dini" });
  expect([main().message, main().parents.length, main().files["sup.txt"]!.includes("air 4 liter"), main().files["belanja.txt"], commitsIn(world, URL, "coba-air").length, world.asks![0]!.merged]).toEqual(["Merge pull request #1 from dini/coba-air", 2, true, "wortel\n", 0, main().id]);
  expect(play(world, "dini", "git pull").desks.dini!.files["sup.txt"]).toContain("garam 2 sendok");
});
