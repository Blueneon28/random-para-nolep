import { useEffect, useState } from "react";
import { slugs } from "./slugs";

/**
 * Addresses. Inside the app a screen is a route such as "skill", "penjawab" or "ulang/penjawab". `to` gives its address,
 * and `routeOf` reads one. Nobody else writes an address by hand.
 */
const ids = Object.fromEntries(Object.entries(slugs).map(([id, slug]) => [slug, id]));
const own = <T,>(from: Record<string, T>, key: string) => (Object.hasOwn(from, key) ? from[key] : undefined);

export function to(route: string) {
  const [first, ...rest] = route.split("/"), slug = own(slugs, route);
  if (slug) return `/materi/${slug}`;
  if (first === "ulang" && rest[0]) return `/ulang/${own(slugs, rest[0]) ?? rest[0]}`;
  // The key to a new password stays behind the #, which a browser never sends, so it ends up in no log.
  if (first === "atur-ulang") return `/#/${route}`;
  return `/${route.replace(/^ujian-/, "ujian/").replace(/^peta$/, "skill")}`;
}
export function routeOf(path: string) {
  const [first = "", second = "", ...rest] = path.split("/").filter(Boolean);
  if (first === "materi" && !rest.length) return own(ids, second) ?? (own(slugs, second) ? second : path.slice(1));
  if (first === "ulang" && second) return `ulang/${own(ids, second) ?? second}`;
  if (first === "ujian" && second) return `ujian-${second}`;
  return [first, second, ...rest].filter(Boolean).join("/");
}

/** Addresses from before, such as /#/penjawab, and the two that still live behind the #. */
const OLD = /^#\/(.*)$/, KEPT = /^(atur-ulang\/|gaya$)/;
const behind = () => OLD.exec(location.hash)?.[1];
export const here = () => location.pathname + location.hash;
const CHANGED = "rpn:route";

/** Goes to an address made by `to`, without loading the page again. */
export function go(path: string, { replace, state = null }: { replace?: boolean; state?: unknown } = {}) {
  if (path === here() && !replace) return;
  history[replace ? "replaceState" : "pushState"](state, "", path);
  dispatchEvent(new Event(CHANGED));
}
/** The route of the address that is open. An old one, or one with the id of a lesson, is written the new way first. */
export function current() {
  const old = behind();
  if (old !== undefined && KEPT.test(old)) return old;
  const route = old ?? routeOf(decodeURI(location.pathname)), path = to(route);
  if (path !== here()) history.replaceState(history.state, "", path + (old === undefined ? location.hash : ""));
  return route === "peta" ? "skill" : route;
}
export function useRoute() {
  const [route, read] = useState(current);
  useEffect(() => {
    const look = () => read(current());
    const names = ["popstate", "hashchange", CHANGED];
    for (const name of names) addEventListener(name, look);
    return () => { for (const name of names) removeEventListener(name, look); };
  }, []);
  return route;
}

/** Links stay real links, so they can be copied and opened in a new tab. A plain press on one stays in the page. */
export function followLinks() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
    // The API answers for itself, and a name with a dot is a file.
    if (link.pathname.startsWith("/api/") || /\.\w+$/.test(link.pathname) || link.hash) return;
    event.preventDefault();
    go(link.pathname);
  });
}
