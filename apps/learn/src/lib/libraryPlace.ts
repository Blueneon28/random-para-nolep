// Reading is local to this browser and independent of lesson progress.
const prefix = "rpn.learn.library.v1.";
const memory = new Map<string, string>();
export function recall(key: string) {
  if (memory.has(key)) return memory.get(key)!;
  try { return localStorage.getItem(prefix + key); } catch { return null; }
}
export function remember(key: string, value: string) {
  try {
    localStorage.setItem(prefix + key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
}
