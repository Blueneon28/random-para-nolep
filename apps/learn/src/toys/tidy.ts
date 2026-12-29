import { bi } from "../lib/lang";

const VOID = new Set(["img", "br", "hr", "input", "meta", "link"]);
const tagsOf = (html: string) => [...html.replace(/<!--[\s\S]*?(-->|$)/g, "").matchAll(/<(\/?)([a-z][\w-]*)(?:"[^"]*"|'[^']*'|[^>"'])*(>?)/gi)].map(([, close, name, end]) => ({ close: !!close, name: name!.toLowerCase(), end: !!end }));

/** Sets every line at the depth its braces or tags put it. Only spaces change. */
export function tidy(file: string, text: string) {
  let depth = 0;
  return text.split("\n").map((raw) => {
    const line = raw.trim();
    let change = 0, lowest = 0;
    const steps = /\.(css|js)$/.test(file)
      ? [...line.matchAll(/[{}]/g)].map(([brace]) => (brace === "{" ? 1 : -1))
      : tagsOf(line).filter(({ name }) => !VOID.has(name)).map(({ close }) => (close ? -1 : 1));
    for (const step of steps) { change += step; lowest = Math.min(lowest, change); }
    const at = Math.max(0, depth + lowest);
    depth = Math.max(0, depth + change);
    return line && "  ".repeat(at) + line;
  }).join("\n");
}

/** What is still half written, in words, or null when the code is whole. */
export function unfinished(file: string, text: string): string | null {
  if (!file.endsWith(".css")) {
    const open: string[] = [];
    for (const { close, name, end } of tagsOf(text)) {
      if (!end) return bi(`Penanda ${name} belum ditutup tanda >`, `Tag ${name} is missing its closing >`);
      if (VOID.has(name)) continue;
      if (!close) open.push(name);
      else if (open.pop() !== name) return bi(`Ada </${name}> yang tidak cocok dengan pembukanya`, `Found </${name}> without a matching opening tag`);
    }
    return open.length ? bi(`<${open.at(-1)}> belum punya penutup`, `<${open.at(-1)}> is missing its closing tag`) : null;
  }
  const css = text.replace(/\/\*[\s\S]*?(\*\/|$)/g, "");
  if (css.split("{").length !== css.split("}").length) return bi("Jumlah { dan } belum sama", "The number of { and } doesn't match");
  for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
    for (const part of body!.split(";").map((one) => one.trim()).filter(Boolean)) {
      const [name, ...rest] = part.split(":"), value = rest.join(":").trim();
      if (!rest.length) return bi(`"${part}" belum jadi aturan lengkap`, `"${part}" isn't a complete rule yet`);
      if (!value) return bi(`${name!.trim()} belum ada isinya. Isi, atau hapus barisnya`, `${name!.trim()} has no value yet. Fill it in or remove the line`);
      if (!CSS.supports(name!.trim(), value.replace(/!important$/, "").trim())) return bi(`Browser tidak mengerti "${part.replace(/\s+/g, " ")}"`, `The browser doesn't understand "${part.replace(/\s+/g, " ")}"`);
    }
  }
  return null;
}
