// Archive Pavilion › Collection: every Phase 7 item you have discovered (materials, dishes, tools, pets).
import React from "react";
import type { GameState, ResourceKey } from "../../types/game";
import { RESOURCES } from "../../data/craftingData";
import { DISHES } from "../../data/skills/recipes";
import { TOOLS } from "../../data/skills/tools";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import { GATHERING_SKILLS, SKILL_DEFS } from "../../data/skills/skillDefs";
import { GATHERING_NODES } from "../../data/craftingData";
import { RARE_FIND } from "../../data/skills/nodes";
import { ItemIcon, Panel, ProgressBar, ScrollHeader, Stagger, cx } from "../ui";
import type { ItemKind } from "../ui";

interface Entry {
  id: string;
  kind: ItemKind;
  key: string;
  name: string;
}

const Grid: React.FC<{ title: string; entries: Entry[]; found: Set<string> }> = ({ title, entries, found }) => {
  const n = entries.filter((e) => found.has(e.id)).length;
  return (
    <Panel>
      <ScrollHeader title={title} meta={`${n}/${entries.length}`} />
      <Stagger as="ul" className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5">
        {entries.map((e) => {
          const ok = found.has(e.id);
          return (
            <li key={e.id} className="min-w-0 text-center">
              {ok ? (
                <ItemIcon kind={e.kind} itemKey={e.key} />
              ) : (
                <span className="grid aspect-square w-full place-items-center rounded-lg border border-dashed border-ink-2/35 font-seal text-[22px] text-ink-3">?</span>
              )}
              <span className={cx("mt-1 block truncate text-[10.5px] leading-tight", ok ? "font-medium text-ink-2" : "text-ink-3")}>
                {ok ? e.name : "Unknown"}
              </span>
            </li>
          );
        })}
      </Stagger>
    </Panel>
  );
};

export const CollectionTab: React.FC<{ game: GameState }> = ({ game }) => {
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
        <p className="mt-2 text-[12px] leading-snug text-ink-3">Everything you gather, cook and forge with your life skills is recorded here.</p>
      </Panel>
      {sections.map((s) => (
        <Grid key={s.title} title={s.title} entries={s.entries} found={found} />
      ))}
    </div>
  );
};
