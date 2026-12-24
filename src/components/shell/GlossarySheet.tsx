// The glossary as a list (Menu › Names & lore): every name the player has met so far (game/glossary.ts), browsable and
// searchable, so a name from the story can be looked up without finding it again in the text (owner, Dec 2026). The
// same entries the tappable names open; items stay in Find an item. A tap opens the lore sheet (shell/LoreSheet.tsx).
import React, { useContext, useMemo, useState } from "react";
import type { GlossaryEntry, GlossaryKind } from "../../game/glossary";
import { KIND_LABEL } from "../../game/glossary";
import { personalize } from "../../game/playerName";
import { openLore } from "../../utils/loreInfo";
import { GlossaryContext } from "../ui/LoreText";
import { FilterChips, InkIcon, Seal, Sheet } from "../ui";
import type { SealTone } from "../ui/Seal";
import { skipWhileClosed } from "../../utils/closedSheet";

type Group = "all" | "people" | "places" | "lore";

const GROUPS: { id: Group; label: string }[] = [
  { id: "all", label: "All" },
  { id: "people", label: "People" },
  { id: "places", label: "Places" },
  { id: "lore", label: "Lore" },
];

const KIND_GROUP: Record<Exclude<GlossaryKind, "item">, Exclude<Group, "all">> = {
  companion: "people",
  person: "people",
  foe: "people",
  realm: "places",
  city: "places",
  region: "places",
  place: "places",
  faction: "lore",
  lore: "lore",
  artifact: "lore",
};

const KIND_SEAL: Record<Exclude<GlossaryKind, "item">, { glyph: string; tone: SealTone }> = {
  companion: { glyph: "伴", tone: "vermilion" },
  person: { glyph: "人", tone: "ink" },
  foe: { glyph: "敵", tone: "vermilion" },
  realm: { glyph: "域", tone: "gold" },
  city: { glyph: "城", tone: "jade" },
  region: { glyph: "地", tone: "jade" },
  place: { glyph: "處", tone: "jade" },
  faction: { glyph: "宗", tone: "ink" },
  lore: { glyph: "典", tone: "gold" },
  artifact: { glyph: "寶", tone: "gold" },
};

interface Row {
  e: GlossaryEntry;
  kind: Exclude<GlossaryKind, "item">;
  name: string;
  title: string;
  q: string;
}

const SHOWN = 80;

/** A lower-case story term (“villain of Cloudpeak”) heads its row capitalised, as on its card. */
const cap = (s: string) => s.replace(/^\p{Ll}/u, (c) => c.toUpperCase());

const GlossarySheetView: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const g = useContext(GlossaryContext);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Group>("all");

  const rows = useMemo<Row[]>(() => {
    if (!g) return [];
    const out: Row[] = [];
    for (const e of g.entries.values()) {
      if (e.kind === "item" || e.item) continue;
      const name = cap(personalize(e.name));
      out.push({ e, kind: e.kind, name, title: e.title ? personalize(e.title) : "", q: name.toLowerCase() });
    }
    return out.sort((a, b) => a.name.localeCompare(b.name));
  }, [g]);

  const q = query.trim().toLowerCase();
  const found = rows.filter((r) => (group === "all" || KIND_GROUP[r.kind] === group) && (!q || r.q.includes(q)));
  const shown = found.slice(0, SHOWN);

  return (
    <Sheet open={open} onClose={onClose} title="Names & lore" subtitle={`${rows.length} names`}>
      <label className="relative mb-3 block">
        <span className="sr-only">Name</span>
        <InkIcon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="A person, a place…"
          autoComplete="off"
          className="h-11 w-full rounded-lg border border-ink-2/20 bg-paper-4 pl-10 pr-3 text-[14px] text-ink placeholder:text-ink-3 focus:border-gold focus:outline-none"
        />
      </label>
      <FilterChips label="Kind of name" options={GROUPS} value={group} onChange={setGroup} />
      {shown.length === 0 ? (
        <p className="py-6 text-center text-[13px] text-ink-3">Nothing by that name yet</p>
      ) : (
        <ul className="divide-y divide-[color:var(--hairline)]">
          {shown.map((r) => {
            const seal = KIND_SEAL[r.kind];
            return (
              <li key={r.e.id}>
                <button
                  type="button"
                  onClick={() => openLore(r.e.id)}
                  className="pressable flex min-h-[52px] w-full items-center gap-3 py-1.5 text-left"
                >
                  <Seal glyph={seal.glyph} tone={seal.tone} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold text-ink">{r.name}</span>
                    <span className="block truncate text-[11.5px] text-ink-3">
                      {[KIND_LABEL[r.kind], r.title].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {found.length > SHOWN && <p className="pt-3 text-center text-[12px] text-ink-3">{found.length - SHOWN} more · search to narrow</p>}
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const GlossarySheet = React.memo(GlossarySheetView, skipWhileClosed);
