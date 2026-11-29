// Archive Pavilion › Collection: every Phase 7 item you have discovered (materials, dishes, tools, pets).
import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { GameState, ResourceKey } from "../../types/game";
import { RESOURCES } from "../../data/craftingData";
import { DISHES } from "../../data/skills/recipes";
import { TOOLS } from "../../data/skills/tools";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import { GATHERING_SKILLS, SKILL_DEFS } from "../../data/skills/skillDefs";
import { GATHERING_NODES } from "../../data/craftingData";
import { RARE_FIND } from "../../data/skills/nodes";
import { whereToFind, type ItemSource } from "../../data/itemSources";
import { SKILL_PLACE } from "../skills/skillPlaces";
import { useGameNav } from "../shell/navContext";
import { ItemIcon, Panel, ProgressBar, ScrollHeader, Sheet, Stagger, cx } from "../ui";
import type { ItemKind } from "../ui";

interface Entry {
  id: string;
  kind: ItemKind;
  key: string;
  name: string;
}

/** What the Archive knows of one entry: its lore, and where it comes from (also before it is found). */
function entryDetails(e: Entry): { line?: string; desc: string; sources: ItemSource[] } {
  if (e.kind === "resource") {
    const r = RESOURCES[e.key as ResourceKey];
    return { line: r ? `${r.category} · Grade ${r.tier}` : undefined, desc: r?.desc ?? "", sources: whereToFind("resource", e.key) };
  }
  if (e.kind === "dish") {
    const d = DISHES.find((x) => x.id === e.key);
    return { line: d ? `Spirit dish · Cooking Lv.${d.reqLevel}` : undefined, desc: d?.desc ?? "", sources: whereToFind("dish", e.key) };
  }
  if (e.kind === "tool") {
    const t = TOOLS.find((x) => x.id === e.key);
    if (!t) return { desc: "", sources: [] };
    const skill = t.skill === "farming" ? "Farming" : SKILL_DEFS[t.skill].name;
    const bonus = t.skill === "farming" ? `+${Math.round(t.speed * 60)}% growth` : `+${Math.round(t.speed * 100)}% speed`;
    return {
      line: `${skill} tool · ${bonus} · needs ${skill} Lv.${t.reqSkill}`,
      desc: t.desc,
      sources: [{ text: "Forged at the Artifact Forge.", need: `Forging Lv.${t.reqForging}`, tab: "sect", sub: "forge", cta: "To the Forge" }],
    };
  }
  const p = SPIRIT_PETS.find((x) => x.id === e.key);
  if (!p) return { desc: "", sources: [] };
  const place = SKILL_PLACE[p.skill];
  return {
    line: p.effectText,
    desc: p.desc,
    sources: [{ text: `Found by chance while you train ${SKILL_DEFS[p.skill].name}, or brought home from an expedition.`, tab: place?.tab, sub: place?.sub, cta: place?.cta }],
  };
}

const EntrySheet: React.FC<{ entry: Entry | null; known: boolean; onClose: () => void }> = ({ entry, known, onClose }) => {
  const nav = useGameNav();
  const info = entry ? entryDetails(entry) : null;
  return (
    <Sheet
      open={Boolean(entry)}
      onClose={onClose}
      title={entry ? (known ? entry.name : "Not yet found") : ""}
      subtitle={known ? info?.line : "The Archive keeps a blank page for it"}
    >
      {entry && info && (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-24 shrink-0">
              {known ? (
                <ItemIcon kind={entry.kind} itemKey={entry.key} size={96} bare />
              ) : (
                <span className="grid aspect-square w-full place-items-center rounded-lg border border-dashed border-ink-2/35 font-seal text-[34px] text-ink-3">?</span>
              )}
            </div>
            <p className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-ink-2">
              {known ? info.desc : "Find it once and its page fills in. Here is where to look."}
            </p>
          </div>
          {info.sources.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">Where to find it</p>
              <ul className="divide-y divide-[color:var(--hairline)]">
                {info.sources.map((s) => (
                  <li key={s.text}>
                    <button
                      type="button"
                      disabled={!s.tab || !nav}
                      onClick={() => {
                        if (!s.tab || !nav) return;
                        onClose();
                        nav.jump(s.tab, s.sub);
                      }}
                      className="pressable flex min-h-[48px] w-full items-center gap-2 py-2 text-left"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] leading-snug text-ink">{s.text}</span>
                        {s.need && <span className="block text-[11.5px] text-ink-3">{s.need}</span>}
                      </span>
                      {s.tab && nav && (
                        <span className="flex shrink-0 items-center text-[12px] font-semibold text-vermilion">
                          {s.cta ?? "Go"}
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Sheet>
  );
};

const Grid: React.FC<{ title: string; entries: Entry[]; found: Set<string>; onOpen: (e: Entry) => void }> = ({ title, entries, found, onOpen }) => {
  const n = entries.filter((e) => found.has(e.id)).length;
  return (
    <Panel>
      <ScrollHeader title={title} meta={`${n}/${entries.length}`} />
      <Stagger as="ul" className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5">
        {entries.map((e) => {
          const ok = found.has(e.id);
          return (
            <li key={e.id} className="min-w-0 text-center">
              <button type="button" onClick={() => onOpen(e)} aria-label={ok ? e.name : "Unknown: where to find it"} className="pressable block w-full">
              {ok ? (
                <ItemIcon kind={e.kind} itemKey={e.key} />
              ) : (
                <span className="grid aspect-square w-full place-items-center rounded-lg border border-dashed border-ink-2/35 font-seal text-[22px] text-ink-3">?</span>
              )}
              <span className={cx("mt-1 block truncate text-[11px] leading-tight", ok ? "font-medium text-ink-2" : "text-ink-3")}>
                {ok ? e.name : "Unknown"}
              </span>
              </button>
            </li>
          );
        })}
      </Stagger>
    </Panel>
  );
};

export const CollectionTab: React.FC<{ game: GameState }> = ({ game }) => {
  const [openEntry, setOpenEntry] = useState<Entry | null>(null);
  const found = new Set(game.discoveredIds);
  game.lifeSkills.pets.forEach((p) => found.add(`pet:${p}`));
  game.lifeSkills.toolsOwned.forEach((t) => found.add(`tool:${t}`));
  // Each find is listed once, under the skill it comes from: where it is a node's main yield, else the
  // first skill that turns it up (Spirit Quartz is a bonus find in both Mining and Woodcutting, and used to
  // show, and count, in both: playtest).
  const homeOf = new Map<ResourceKey, (typeof GATHERING_SKILLS)[number]>();
  GATHERING_NODES.forEach((n) => homeOf.set(n.primaryDrop.key, homeOf.get(n.primaryDrop.key) ?? n.skill));
  GATHERING_SKILLS.forEach((skill) => {
    const keys: ResourceKey[] = [RARE_FIND[skill].key];
    GATHERING_NODES.filter((n) => n.skill === skill).forEach((n) => {
      if (n.bonusDrop) keys.push(n.bonusDrop.key);
      n.extraDrops?.forEach((d) => d.key && (!d.kind || d.kind === "resource") && keys.push(d.key as ResourceKey));
    });
    keys.forEach((k) => homeOf.has(k) || homeOf.set(k, skill));
  });
  const materialsOf = (skill: (typeof GATHERING_SKILLS)[number]): Entry[] => {
    const keys = new Set<ResourceKey>();
    GATHERING_NODES.filter((n) => n.skill === skill).forEach((n) => {
      keys.add(n.primaryDrop.key);
      if (n.bonusDrop) keys.add(n.bonusDrop.key);
      n.extraDrops?.forEach((d) => d.key && (!d.kind || d.kind === "resource") && keys.add(d.key as ResourceKey));
    });
    keys.add(RARE_FIND[skill].key);
    return Array.from(keys)
      .filter((k) => RESOURCES[k] && homeOf.get(k) === skill)
      .map((k) => ({ id: `res:${k}`, kind: "resource" as const, key: k, name: RESOURCES[k]?.name ?? k }));
  };
  const sections: { title: string; entries: Entry[] }[] = [
    ...GATHERING_SKILLS.map((s) => ({ title: `${SKILL_DEFS[s].name} finds`, entries: materialsOf(s) })),
    { title: "Spirit dishes", entries: DISHES.map((d) => ({ id: `dish:${d.id}`, kind: "dish" as const, key: d.id, name: d.name })) },
    { title: "Gathering tools", entries: TOOLS.map((t) => ({ id: `tool:${t.id}`, kind: "tool" as const, key: t.id, name: t.name })) },
    { title: "Spirit pets", entries: SPIRIT_PETS.map((p) => ({ id: `pet:${p.id}`, kind: "pet" as const, key: p.id, name: p.name })) },
  ];
  const total = sections.reduce((s, x) => s + x.entries.length, 0);
  const have = sections.reduce((s, x) => s + x.entries.filter((e) => found.has(e.id)).length, 0);
  return (
    <div className="space-y-4">
      <Panel>
        <ScrollHeader title="Life Skills collection" meta={`${have}/${total}`} />
        <ProgressBar tone="gold" value={have / Math.max(1, total)} label="Collection progress" />
        <p className="mt-2 text-[12px] leading-snug text-ink-3">Everything you gather, cook and forge with your life skills is recorded here. Tap one to read its page.</p>
      </Panel>
      {sections.map((s) => (
        <Grid key={s.title} title={s.title} entries={s.entries} found={found} onOpen={setOpenEntry} />
      ))}
      <EntrySheet entry={openEntry} known={openEntry ? found.has(openEntry.id) : false} onClose={() => setOpenEntry(null)} />
    </div>
  );
};
