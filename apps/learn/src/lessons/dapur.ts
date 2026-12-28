/** One recipe in two kitchens: a repo on the site, and laptops that each have their own. */
import { newWorld, put, withHub, type World } from "../toys/git/repo";
import { play } from "../toys/git/run";
import { SOUP } from "./resep";

export const URL = "https://github.com/dini/resep.git";
export const run = (world: World, who: string, ...lines: string[]) => play(world, who, ...lines);
export const soupAt = (world: World, who: string) => world.desks[who]!.files["sup.txt"] ?? "";
export const edit = (world: World, who: string, how: (text: string) => string) => put(world, who, "sup.txt", how(soupAt(world, who)));
/** What a branch on the site holds. */
export const soupOnline = (world: World, branch = "main") => { const { commits, branches } = world.hubs[URL]!, id = branches[branch]; return id ? commits[id]!.files["sup.txt"]! : ""; };
const online = play(withHub(newWorld({ dini: { path: "/home/dini/resep", files: { "sup.txt": SOUP } }, raka: { path: "/home/raka/proyek" }, kamu: { path: "/home/kamu/proyek" } }), URL), "dini", "git init", "git add .", 'git commit -m "Resep sup Nenek"', `git remote add origin ${URL}`, "git push -u origin main");
export const shared = run(online, "raka", `git clone ${URL}`);
export const LAPTOPS: Record<"raka" | "hub" | "dini" | "kamu", [string, string]> = { raka: ["raka", "Laptop Raka"], hub: ["hub", "GitHub"], dini: ["dini", "Laptop Dini"], kamu: ["kamu", "Laptopmu"] };
