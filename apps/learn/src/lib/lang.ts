import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode, type RefObject, useEffect, useLayoutEffect, useSyncExternalStore } from "react";

export type Lang = "id" | "en";

const KEY = "rpn.learn.lang.v1";
const listeners = new Set<() => void>();
const packListeners = new Set<() => void>();

function initialLang(): Lang {
  if (typeof window === "undefined") return "id";
  // index.html has read `?lang=` and what was chosen before, ahead of the first paint.
  const fromDom = document.documentElement.dataset.lang;
  if (fromDom === "en" || fromDom === "id") return fromDom;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {}
  return "id";
}

let current: Lang = initialLang();
if (typeof document !== "undefined") {
  document.documentElement.lang = current;
  document.documentElement.dataset.lang = current;
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY) return;
    const next: Lang = event.newValue === "en" ? "en" : "id";
    if (next === current) return;
    current = next;
    document.documentElement.lang = next;
    document.documentElement.dataset.lang = next;
    listeners.forEach((listener) => listener());
  });
}

export const getLang = (): Lang => current;

export function setLang(next: Lang) {
  if (next === current) return;
  current = next;
  if (typeof document !== "undefined") {
    document.documentElement.lang = next;
    document.documentElement.dataset.lang = next;
  }
  try { localStorage.setItem(KEY, next); } catch {}
  listeners.forEach((listener) => listener());
}

export const useLang = (): Lang =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
    () => "id",
  );

export const bi = <T,>(id: T, en: T): T => (current === "en" ? en : id);

export function useBi() {
  const lang = useLang();
  return <T,>(id: T, en: T): T => (lang === "en" ? en : id);
}

/** Lazy-loaded per-scope English translation packs stored in src/lib/en/. */
export type PatternRule = readonly [pattern: RegExp, replace: string | ((...args: string[]) => string)];
export type Pack = {
  exact: Record<string, string>;
  patterns?: readonly PatternRule[];
};

let loaders: Record<string, () => Promise<{ default: Pack }>> = {};
// Vite writes the list in place of this call, and `import.meta.glob` itself never exists, so asking for it first finds nothing. `bun test` has no Vite.
try { loaders = import.meta.glob<{ default: Pack }>(["./en/**/*.ts", "!./en/meta.ts"]); } catch {}
const loaded = new Map<string, Pack>();
const loading = new Map<string, Promise<void>>();
let packVersion = 0;

const notifyPacks = () => {
  packVersion++;
  packListeners.forEach((listener) => listener());
};

export function registerPack(scope: string, pack: Pack) {
  const existing = loaded.get(scope);
  if (existing) {
    loaded.set(scope, {
      exact: { ...existing.exact, ...pack.exact },
      patterns: [...(existing.patterns ?? []), ...(pack.patterns ?? [])],
    });
  } else {
    loaded.set(scope, pack);
  }
  notifyPacks();
}

function keyFor(scope: string): string | undefined {
  const direct = `./en/${scope}.ts`;
  if (direct in loaders) return direct;
  const comic = `./en/comic/${scope}.ts`;
  if (comic in loaders) return comic;
  const lesson = `./en/lessons/${scope}.ts`;
  if (lesson in loaders) return lesson;
  return undefined;
}

export function loadPack(scope: string): Promise<void> {
  if (loaded.has(scope)) return Promise.resolve();
  const pending = loading.get(scope);
  if (pending) return pending;
  const path = keyFor(scope);
  if (!path) return Promise.resolve();
  const job = loaders[path]!()
    .then((mod) => {
      if (mod?.default) registerPack(scope, mod.default);
    })
    .catch(() => {})
    .finally(() => {
      loading.delete(scope);
    });
  loading.set(scope, job);
  return job;
}

/** Ensures the English translation packs for `scopes` (and `global`) are loaded when English is active. */
export function usePack(...scopes: (string | undefined)[]): number {
  const lang = useLang();
  const version = useSyncExternalStore(
    (listener) => {
      packListeners.add(listener);
      return () => packListeners.delete(listener);
    },
    () => packVersion,
    () => 0,
  );
  const wanted = scopes.filter(Boolean).join(" ");
  useEffect(() => {
    if (lang !== "en") return;
    for (const scope of ["global", ...wanted.split(" ").filter(Boolean)]) void loadPack(scope);
  }, [lang, wanted]);
  return version;
}

/** The lesson on the screen, for text that is drawn by a part that does not know which lesson it is in. Set by `useTranslateSubtree`. */
let open: string | undefined;

/** Only the pack of the lesson and the shared one. Another pack may say the same word differently, and which ones are loaded depends on what was opened before. */
function lookupExact(text: string, scope?: string): string | undefined {
  for (const name of [scope, "global"]) {
    const exact = name && loaded.get(name)?.exact;
    if (exact && Object.hasOwn(exact, text)) return exact[text];
  }
  return undefined;
}

function applyPatterns(text: string, scope?: string): string {
  const packs: Pack[] = [];
  if (scope && loaded.has(scope)) packs.push(loaded.get(scope)!);
  if (loaded.has("global")) packs.push(loaded.get("global")!);
  for (const pack of packs) {
    if (!pack.patterns) continue;
    for (const [pattern, replace] of pack.patterns) {
      if (pattern.test(text)) {
        return typeof replace === "function" ? text.replace(pattern, replace) : text.replace(pattern, replace);
      }
    }
  }
  return text;
}

/** Translates an Indonesian string to English when English is active. */
export function tx(text: string, scope: string | undefined = open): string {
  if (current !== "en" || !text) return text;
  const direct = lookupExact(text, scope);
  if (direct !== undefined) return direct;
  const trimmed = text.trim();
  if (trimmed && trimmed !== text) {
    const hit = lookupExact(trimmed, scope);
    if (hit !== undefined) {
      const lead = text.slice(0, text.indexOf(trimmed));
      const trail = text.slice(text.indexOf(trimmed) + trimmed.length);
      return `${lead}${hit}${trail}`;
    }
  }
  const byPattern = applyPatterns(text, scope);
  if (byPattern !== text) return byPattern;
  if (trimmed && trimmed !== text) {
    const byTrimmedPattern = applyPatterns(trimmed, scope);
    if (byTrimmedPattern !== trimmed) {
      const lead = text.slice(0, text.indexOf(trimmed));
      const trail = text.slice(text.indexOf(trimmed) + trimmed.length);
      return `${lead}${byTrimmedPattern}${trail}`;
    }
  }
  // Pieces put together from several sentences, such as a question and what was typed.
  if (text.includes("\n")) return text.split("\n").map((line) => tx(line, scope)).join("\n");
  return text;
}

const SKIP_TAGS = new Set(["code", "pre", "kbd", "script", "style"]);
const TX_PROPS = ["aria-label", "title", "placeholder", "alt"] as const;

/** Recursively translates text nodes and accessible string props inside a ReactNode when English is active. */
export function txNode(node: ReactNode, scope?: string): ReactNode {
  if (current !== "en" || node == null || typeof node === "boolean" || typeof node === "number") return node;
  if (typeof node === "string") return tx(node, scope);
  if (Array.isArray(node)) return node.map((item) => txNode(item, scope));
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<Record<string, unknown>>;
  if (typeof el.type === "string" && SKIP_TAGS.has(el.type)) return el;
  if ("data-no-tx" in el.props) return el;
  // Don't recurse into custom component children if they are code/syntax components or Istilah (which handles lang itself).
  const typeName = typeof el.type === "function" ? el.type.name : "";
  if (typeName === "Istilah" || typeName === "Js" || typeName === "Tag" || typeName === "Code") return el;

  const updates: Record<string, unknown> = {};
  let changed = false;
  for (const prop of TX_PROPS) {
    const val = el.props[prop];
    if (typeof val === "string") {
      const next = tx(val, scope);
      if (next !== val) {
        updates[prop] = next;
        changed = true;
      }
    }
  }
  if (el.type === Fragment || el.props.children !== undefined) {
    const children = el.props.children as ReactNode;
    // The same shape and keys as before: with others React starts the exercise over, and what was typed is gone when the language changes.
    if (children !== undefined) return cloneElement(el, updates, ...(Array.isArray(children) ? children.map((child) => txNode(child, scope)) : [txNode(children, scope)]));
  }
  return changed ? cloneElement(el, updates) : el;
}

const origText = new WeakMap<Text, string>();
const lastEn = new WeakMap<Text, string>();
const origAttr = new WeakMap<Element, Map<string, string>>();
const lastEnAttr = new WeakMap<Element, Map<string, string>>();
const SKIP_SELECTOR = "code, pre, kbd, script, style, textarea, [data-no-tx]";

function skipNode(el: Element | null): boolean {
  return !!el && !!el.closest(SKIP_SELECTOR);
}

function translateText(node: Text, scope?: string) {
  const parent = node.parentNode instanceof Element ? node.parentNode : null;
  if (skipNode(parent)) return;
  const currentVal = node.data;
  if (!currentVal || !currentVal.trim()) return;
  const prevEn = lastEn.get(node);
  const base = prevEn === currentVal ? (origText.get(node) ?? currentVal) : currentVal;
  if (prevEn !== currentVal) origText.set(node, currentVal);
  const translated = tx(base, scope);
  if (translated !== currentVal) {
    lastEn.set(node, translated);
    node.data = translated;
  }
}

function restoreText(node: Text) {
  const orig = origText.get(node);
  if (orig !== undefined && lastEn.get(node) === node.data) {
    node.data = orig;
  }
  lastEn.delete(node);
}

function translateAttrs(el: Element, scope?: string) {
  if (el.closest("[data-no-tx]")) return;
  for (const attr of TX_PROPS) {
    const val = el.getAttribute(attr);
    if (!val || !val.trim()) continue;
    let origMap = origAttr.get(el);
    let enMap = lastEnAttr.get(el);
    const prevEn = enMap?.get(attr);
    const base = prevEn === val ? (origMap?.get(attr) ?? val) : val;
    if (prevEn !== val) {
      if (!origMap) { origMap = new Map(); origAttr.set(el, origMap); }
      origMap.set(attr, val);
    }
    const translated = tx(base, scope);
    if (translated !== val) {
      if (!enMap) { enMap = new Map(); lastEnAttr.set(el, enMap); }
      enMap.set(attr, translated);
      el.setAttribute(attr, translated);
    }
  }
}

function restoreAttrs(el: Element) {
  const origMap = origAttr.get(el);
  const enMap = lastEnAttr.get(el);
  if (!origMap || !enMap) return;
  for (const [attr, prevEn] of enMap) {
    const orig = origMap.get(attr);
    if (orig !== undefined && el.getAttribute(attr) === prevEn) {
      el.setAttribute(attr, orig);
    }
  }
  enMap.clear();
}

function walkSubtree(root: Node, fn: (node: Node) => void) {
  fn(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let next = walker.nextNode();
  while (next) {
    fn(next);
    next = walker.nextNode();
  }
}

/**
 * Translates any Indonesian text nodes and accessible attributes inside nested components (including SVG drawings)
 * when English is active, and restores exact original Indonesian text when switching back to ID.
 * `shown` is for a part that is not always there, such as a dialog: it is looked at again each time it appears.
 */
export function useTranslateSubtree(ref: RefObject<HTMLElement | null>, scope?: string, shown = true) {
  const lang = useLang();
  const version = usePack(scope);
  // While rendering, so that it is there before the parts inside are drawn.
  open = scope;

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (lang !== "en") {
      walkSubtree(root, (node) => {
        if (node.nodeType === Node.TEXT_NODE) restoreText(node as Text);
        else if (node.nodeType === Node.ELEMENT_NODE) restoreAttrs(node as Element);
      });
      return;
    }

    const applyNode = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) translateText(node as Text, scope);
      else if (node.nodeType === Node.ELEMENT_NODE) translateAttrs(node as Element, scope);
    };

    walkSubtree(root, applyNode);

    const observer = new MutationObserver((records) => {
      for (const rec of records) {
        if (rec.type === "characterData" && rec.target.nodeType === Node.TEXT_NODE) {
          translateText(rec.target as Text, scope);
        } else if (rec.type === "attributes" && rec.target.nodeType === Node.ELEMENT_NODE) {
          translateAttrs(rec.target as Element, scope);
        } else if (rec.type === "childList") {
          rec.addedNodes.forEach((added) => walkSubtree(added, applyNode));
        }
      }
    });

    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TX_PROPS],
    });
    return () => observer.disconnect();
  }, [ref, lang, scope, version, shown]);
}
