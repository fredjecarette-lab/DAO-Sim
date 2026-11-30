// A reply option's line under its label: *actions* read as narration, speech in quotes, and a line that mixes the
// two ("*You lay your wrist on the table.* Thank you, Lin Yue.") shows both, with no stray asterisk (playtest).
export function promptPreview(prompt: string): string {
  const t = prompt.trim();
  if (/^\*[^*]+\*$/.test(t)) return t.slice(1, -1).trim();
  const lead = /^\*([^*]+)\*\s*(.+)$/.exec(t);
  if (lead) return `${lead[1].trim()} “${lead[2].replace(/\*/g, "").trim()}”`;
  const tail = /^(.+?)\s*\*([^*]+)\*$/.exec(t);
  if (tail) return `“${tail[1].replace(/\*/g, "").trim()}” ${tail[2].trim()}`;
  return `“${t.replace(/\*/g, "").trim()}”`;
}
