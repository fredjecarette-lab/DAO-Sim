// The Sovereign's name, as chosen in character creation (Session 7).
//
// Story text never spells the name out. It uses three variables:
//   {fullName}  the Dao name as typed, e.g. "Mo Xuanye"
//   {name}      the given name, what companions call him in private: "Xuanye"
//   {surname}   the family name, used with a title: "Sect Master {surname}" → "Sect Master Mo"
// The family name comes first, as in Chinese; a one-word name is used for all three.
//
// `installNameVariables` turns every string that carries a variable into a getter that reads the
// current name, so every view shows the chosen name without knowing about it, and a later rename
// updates them all. Functions that build text (`text: (s) => …`, e.g. dispatches) are wrapped.

export interface NameParts {
  full: string;
  given: string;
  surname: string;
}

export const DEFAULT_PLAYER_NAME = "Mo Xuanye";

export function nameParts(full: string): NameParts {
  const words = (full || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return nameParts(DEFAULT_PLAYER_NAME);
  if (words.length === 1) return { full: words[0], given: words[0], surname: words[0] };
  return { full: words.join(" "), surname: words[0], given: words.slice(1).join(" ") };
}

let current: NameParts = nameParts(DEFAULT_PLAYER_NAME);

/** Set the name the story uses (call when the save loads and when the player renames). */
export function setPlayerName(full: string): void {
  current = nameParts(full);
}

export function playerName(): NameParts {
  return current;
}

const VARIABLE = /\{(name|fullName|surname)\}/;
// Text saved before Session 7 (chat history) still has the old literal name in it.
const LEGACY = /\bMo Xuanye\b|\bXuanye\b|\b(Sect Master|Big Brother|Young Master|Sovereign) Mo\b/;

/** Fill in the name variables (and, for old saved text, the old literal name). */
export function personalize(text: string, p: NameParts = current): string {
  if (!text || (!VARIABLE.test(text) && !LEGACY.test(text))) return text;
  return text
    .replace(/\{fullName\}/g, p.full)
    .replace(/\{name\}/g, p.given)
    .replace(/\{surname\}/g, p.surname)
    .replace(/\bMo Xuanye\b/g, p.full)
    .replace(/\bXuanye\b/g, p.given)
    .replace(/\b(Sect Master|Big Brother|Young Master|Sovereign) Mo\b/g, `$1 ${p.surname}`);
}

const installed = new WeakSet<object>();
const TEXT_FUNCTION_KEYS = new Set(["text"]);

/** Make every string under `root` that carries a name variable read the current name. */
export function installNameVariables(root: unknown): void {
  const walk = (node: unknown, depth: number) => {
    if (!node || typeof node !== "object" || depth > 12 || installed.has(node as object)) return;
    installed.add(node as object);
    const obj = node as Record<string | number, unknown>;
    for (const key of Object.keys(obj)) {
      const desc = Object.getOwnPropertyDescriptor(obj, key);
      if (!desc || !("value" in desc) || !desc.writable) continue;
      const v = desc.value;
      if (typeof v === "string") {
        if (VARIABLE.test(v)) {
          Object.defineProperty(obj, key, { get: () => personalize(v), set: undefined, enumerable: desc.enumerable, configurable: true });
        }
      } else if (typeof v === "function") {
        if (TEXT_FUNCTION_KEYS.has(key)) {
          const fn = v as (...args: unknown[]) => unknown;
          obj[key] = (...args: unknown[]) => {
            const out = fn(...args);
            return typeof out === "string" ? personalize(out) : out;
          };
        }
      } else if (v && typeof v === "object") {
        walk(v, depth + 1);
      }
    }
  };
  walk(root, 0);
}
