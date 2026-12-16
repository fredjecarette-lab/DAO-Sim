// Character › Pets: every spirit pet and guardian cub in one place (owner, Dec 2026: “a dedicated place to see all
// spirit pets”). Skill pets turn up rarely while you work a skill; cubs trail out after a guardian falls. Found ones
// show their picture and what they give; the rest a dashed “?” tile that still says where to look.

import React, { useRef, useState } from "react";
import type { GameState, JumpTarget } from "../../types/game";
import { SPIRIT_PETS, type SpiritPetDef } from "../../data/skills/milestones";
import { GUARDIAN_CUBS, CUB_HUNT_ATTACK, CUB_ODDS, type GuardianCub } from "../../data/martial/guardianMarks";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { ZONES } from "../../data/martial/zones";
import { artFor } from "../../data/artRegistry";
import { getCollection } from "../../game/collectionLog";
import { SKILL_PLACE } from "../skills/skillPlaces";
import { ArtHero, ArtSeal, Button, ItemIcon, Panel, resolveItemArt, ScrollHeader, Seal, Sheet, Stagger, cx } from "../ui";

type Pick = { kind: "pet"; pet: SpiritPetDef } | { kind: "cub"; cub: GuardianCub };

const zoneOf = (cub: GuardianCub) => ZONES.find((z) => z.id === cub.zoneId);

/** A cub's picture once one is painted (cubs/<zoneId>), else its seal on a soft tile. */
const CubArt: React.FC<{ cub: GuardianCub; size?: number }> = ({ cub, size }) => {
  const src = artFor("cubs", cub.zoneId, size == null || size <= 96);
  return (
    <span
      className="relative grid aspect-square w-full shrink-0 place-items-center overflow-hidden rounded-lg border-2 border-gold bg-[radial-gradient(circle_at_50%_40%,var(--paper-2),var(--paper-3))]"
      style={size ? { width: size, height: size } : undefined}
    >
      {src ? <img src={src} alt="" decoding="async" className="h-full w-full object-contain" /> : <Seal glyph={cub.glyph} tone="gold" size={size ? Math.round(size * 0.55) : 30} />}
    </span>
  );
};

/** A slot not found yet: dashed, with the skill's own seal faint behind the question mark. */
const Unknown: React.FC<{ skill?: string; glyph?: string }> = ({ skill, glyph }) => (
  <span className="relative grid aspect-square w-full place-items-center rounded-lg border border-dashed border-ink-2/40 bg-paper-4/60">
    <span className="absolute inset-0 grid place-items-center opacity-25">
      {skill && <ArtSeal category="skills" id={skill} glyph={glyph ?? "?"} tone="muted" size={36} />}
    </span>
    <span className="relative font-seal text-[22px] text-ink-3">?</span>
  </span>
);

/** The large picture at the top of the sheet; one not found yet stands as a shadow, as an unmet creature does. */
const PickHero: React.FC<{ pick: Pick; found: boolean }> = ({ pick, found }) => {
  const src = pick.kind === "pet" ? resolveItemArt("pet", pick.pet.id).src : artFor("cubs", pick.cub.zoneId);
  const name = pick.kind === "pet" ? pick.pet.name : pick.cub.name;
  const fallback = found ? (
    pick.kind === "pet" ? (
      <ItemIcon kind="pet" itemKey={pick.pet.id} size={112} edgeColor="#b0832b" />
    ) : (
      <CubArt cub={pick.cub} size={112} />
    )
  ) : (
    <span className="block h-28 w-28">
      <Unknown skill={pick.kind === "pet" ? pick.pet.skill : undefined} glyph={pick.kind === "pet" ? SKILL_DEFS[pick.pet.skill].glyph : pick.cub.glyph} />
    </span>
  );
  return (
    <ArtHero
      src={src}
      alt={found ? name : "Not found yet"}
      glow={found ? undefined : "rgba(120,110,95,0.22)"}
      imgStyle={found ? undefined : { filter: "brightness(0) opacity(0.5)" }}
      fallback={fallback}
    />
  );
};

const Tile: React.FC<{ found: boolean; name: string; hint: string; onClick: () => void; children: React.ReactNode }> = ({ found, name, hint, onClick, children }) => (
  <li className="min-w-0">
    <button type="button" onClick={onClick} className="pressable block w-full text-center" aria-label={found ? name : `Not found yet: ${name}`}>
      {children}
      <span className={cx("mt-1 line-clamp-2 font-medium leading-tight [overflow-wrap:anywhere]", found ? "text-[11px] text-ink-2" : "text-[10px] text-ink-3")}>{found ? name : hint}</span>
    </button>
  </li>
);

export const PetsTab: React.FC<{ game: GameState; onJump: (tab: JumpTarget, sub?: string) => void }> = ({ game, onJump }) => {
  const [pick, setPick] = useState<Pick | null>(null);
  const last = useRef<Pick | null>(null);
  if (pick) last.current = pick;
  const shown = pick ?? last.current;

  const pets = game.lifeSkills?.pets ?? [];
  const got = getCollection(game).got;
  const hasCub = (c: GuardianCub) => (got[`cub:${c.zoneId}`] ?? 0) > 0;
  const petCount = SPIRIT_PETS.filter((p) => pets.includes(p.id)).length;
  const cubCount = GUARDIAN_CUBS.filter(hasCub).length;

  // What they give together, in one compact line.
  const gifts = [
    ...SPIRIT_PETS.filter((p) => pets.includes(p.id)).map((p) => p.effectText),
    ...(cubCount ? [`+${Math.round(cubCount * CUB_HUNT_ATTACK * 100)}% hunting attack`] : []),
  ];

  const go = (tab: JumpTarget, sub?: string) => {
    setPick(null);
    onJump(tab, sub);
  };

  const found = shown ? (shown.kind === "pet" ? pets.includes(shown.pet.id) : hasCub(shown.cub)) : false;

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Spirit pets" meta={`${petCount}/${SPIRIT_PETS.length}`} />
        {gifts.length > 0 && <p className="mb-3 text-[12px] font-semibold leading-snug text-jade">{gifts.join(" · ")}</p>}
        <Stagger as="ul" className="grid grid-cols-4 gap-x-2 gap-y-3 min-[400px]:grid-cols-5">
          {SPIRIT_PETS.map((p) => {
            const has = pets.includes(p.id);
            return (
              <Tile key={p.id} found={has} name={p.name} hint={SKILL_DEFS[p.skill].name} onClick={() => setPick({ kind: "pet", pet: p })}>
                {has ? <ItemIcon kind="pet" itemKey={p.id} edgeColor="#b0832b" /> : <Unknown skill={p.skill} glyph={SKILL_DEFS[p.skill].glyph} />}
              </Tile>
            );
          })}
        </Stagger>
      </Panel>

      <Panel>
        <ScrollHeader title="Guardian cubs" meta={`${cubCount}/${GUARDIAN_CUBS.length}`} />
        <ul className="grid grid-cols-4 gap-x-2 gap-y-3 min-[400px]:grid-cols-5">
          {GUARDIAN_CUBS.map((c) => {
            const has = hasCub(c);
            return (
              <Tile key={c.id} found={has} name={c.name} hint={zoneOf(c)?.name ?? "?"} onClick={() => setPick({ kind: "cub", cub: c })}>
                {has ? <CubArt cub={c} /> : <Unknown />}
              </Tile>
            );
          })}
        </ul>
      </Panel>

      <Sheet
        open={Boolean(pick)}
        onClose={() => setPick(null)}
        title={shown ? (found ? (shown.kind === "pet" ? shown.pet.name : shown.cub.name) : "Not found yet") : ""}
        subtitle={
          shown
            ? shown.kind === "pet"
              ? `Spirit pet · ${SKILL_DEFS[shown.pet.skill].name}`
              : `Guardian cub · ${zoneOf(shown.cub)?.name ?? ""}`
            : undefined
        }
      >
        {shown && <PickHero key={shown.kind === "pet" ? shown.pet.id : shown.cub.id} pick={shown} found={found} />}
        {shown?.kind === "pet" && (
          <>
            {found && <p className="text-[13px] italic leading-relaxed text-ink-2">{shown.pet.desc}</p>}
            <p className={cx("text-[12.5px] font-semibold text-jade", found && "mt-1.5")}>{shown.pet.effectText}</p>
            <p className="mt-1 text-[12px] text-ink-3">Turns up rarely while {SKILL_DEFS[shown.pet.skill].verb.toLowerCase()} · follows you for good</p>
            <Button
              variant="quiet"
              size="sm"
              className="-ml-3 mt-2"
              onClick={() => go(SKILL_PLACE[shown.pet.skill].tab, SKILL_PLACE[shown.pet.skill].sub)}
            >
              {SKILL_DEFS[shown.pet.skill].name} ›
            </Button>
          </>
        )}
        {shown?.kind === "cub" && (
          <>
            {found && <p className="text-[13px] italic leading-relaxed text-ink-2">{shown.cub.desc}</p>}
            <p className={cx("text-[12.5px] font-semibold text-jade", found && "mt-1.5")}>+{Math.round(CUB_HUNT_ATTACK * 100)}% hunting attack</p>
            <p className="mt-1 text-[12px] text-ink-3">
              Left by {zoneOf(shown.cub)?.boss.name ?? "its guardian"} · about 1 fall in {CUB_ODDS}
            </p>
            <Button variant="quiet" size="sm" className="-ml-3 mt-2" onClick={() => go("expeditions", "groves")}>
              Hunting grounds ›
            </Button>
          </>
        )}
      </Sheet>
    </div>
  );
};
