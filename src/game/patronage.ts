// Court patronage: fund each companion's own venture with Spirit Stones (the big late-game sink).
// Three tiers per venture; each opens a scene, raises affection and adds a permanent bonus (summed into the life
// bonuses in src/data/skills/bonuses.ts). A few hours after the first tier, trouble comes (data/patronage/
// ventureTroubles.ts): the second tier waits until you answer it, and how you answered colours the rest of the
// story. The third tier is a grand opening with a keepsake of its own. Funded ventures send goods back
// (game/ventureReturns.ts, kept apart so this file stays light enough for bonuses.ts to import).

import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { PatronageVenture, TroubleChoice, TroubleOption, VentureState, VentureStory } from "../types/patronage";
import { VENTURES } from "../data/patronage/ventures";
import { VENTURE_STORIES } from "../data/patronage/ventureTroubles";

export const PATRONAGE_RULES = {
  /** Spirit Stones for tier 1 / 2 / 3. */
  costs: [60_000, 250_000, 900_000] as const,
  /** She has to trust you with her dream first. */
  minAffection: 40,
  /** Affection gained per tier funded. */
  affection: 4,
  /** A funded venture sends a delivery this often (offline too). */
  returnEveryHours: 8,
  /** Each good's amount at tier 1 / 2 / 3. */
  returnMult: [1, 2, 4] as const,
  /** Deliveries that wait in Messages for you before her storeroom is full and the venture waits too. */
  maxWaiting: 3,
  /** Every third delivery carries a note from her. */
  noteEvery: 3,
  /** Trouble comes this many hours after the first tier (from…to, fixed per venture). */
  troubleHours: [3, 8] as const,
  /** One trouble at a time: the next comes no sooner than this many hours after the last was answered (owner,
   *  Dec 2026: fifteen ventures funded together brought fifteen setbacks in a row). */
  troubleGapHours: 6,
  /** Paying the trouble off. */
  troublePay: 40_000,
  /** Leaning on your name needs this much Dread or Renown, and adds this much more. */
  fameNeed: 25,
  fameGain: 10,
  /** Settling it with steel is a real duel (game/ventureDuel.ts): the trouble-maker's champion stands this many
   *  levels above your Combat Level. */
  duelLevelAbove: 1,
  /** Leaving it to her. */
  trustAffection: 6,
  trustTrust: 5,
  /** A trouble paid off leaves the roads greased: this venture's deliveries are larger. */
  payReturnsMult: 1.5,
};

const HOUR = 3600 * 1000;

/** What each answer leaves behind, beyond its story (shown on the option and in the venture panel). */
export const TROUBLE_EXTRA: Record<TroubleChoice, { effects?: BuffEffects; text: string }> = {
  pay: { text: "Deliveries +50%" },
  dread: { effects: { powerMult: 0.02 }, text: `+${PATRONAGE_RULES.fameGain} Dread · +2% combat power` },
  renown: { effects: { qiMult: 0.02 }, text: `+${PATRONAGE_RULES.fameGain} Renown · +2% idle Qi` },
  duel: { effects: { huntAttack: 0.04 }, text: "+4% hunting attack" },
  trust: { text: `+${PATRONAGE_RULES.trustAffection} bond · +${PATRONAGE_RULES.trustTrust} trust` },
};
/** The answer's extra in words, “Affection” or “Brotherhood” for the trust answer. */
export const troubleExtraText = (kind: TroubleChoice, male: boolean): string =>
  kind === "trust" ? `+${PATRONAGE_RULES.trustAffection} ${male ? "Brotherhood" : "Affection"} · +${PATRONAGE_RULES.trustTrust} trust` : TROUBLE_EXTRA[kind].text;

const BY_ID = new Map(VENTURES.map((v) => [v.companionId, v]));

export function ventureFor(id: string): PatronageVenture | undefined {
  return BY_ID.get(id);
}

export function ventureStory(id: string): VentureStory | undefined {
  return VENTURE_STORIES[id];
}

/** Tiers funded so far (0–3). */
export function patronageTier(state: GameState, id: string): number {
  return Math.max(0, Math.min(3, state.patronage?.[id] ?? 0));
}

export function ventureState(state: GameState, id: string): VentureState | undefined {
  return state.ventures?.[id];
}

/** Recruited, or a sovereign of an allied court who likes you enough. */
export function canSponsor(c: Companion): boolean {
  return (c.recruited || Boolean(c.staysInDomain)) && c.affection >= PATRONAGE_RULES.minAffection;
}

/** Ventures are worth a button once one is funded, or someone trusts you with her dream and the first is within
 *  reach of your purse (the ledger's only row cost 60,000 Stones to a new player holding 1,300). */
export function venturesKnown(state: GameState): boolean {
  if (Object.values(state.patronage ?? {}).some((t) => t > 0)) return true;
  return state.stones >= PATRONAGE_RULES.costs[0] / 2 && state.companions.some((c) => BY_ID.has(c.id) && canSponsor(c));
}

export function nextPatronageCost(state: GameState, id: string): number | null {
  const t = patronageTier(state, id);
  return t >= 3 ? null : PATRONAGE_RULES.costs[t];
}

/** The next tier waits while the trouble is at the door, or still on its way in its own first hours. A trouble
 *  that is only waiting its turn behind another venture's holds nothing up. */
export function troubleBlocks(state: GameState, id: string, now = Date.now()): boolean {
  const t = state.ventures?.[id]?.trouble;
  return Boolean(t && !t.choice && (t.open || now < t.dueAt));
}

/** The trouble has arrived and waits for your answer. */
export function troubleOpen(state: GameState, id: string): boolean {
  const t = state.ventures?.[id]?.trouble;
  return Boolean(t && t.open && !t.choice);
}

/** The option you chose for this venture's trouble, if any. */
export function troubleAnswer(state: GameState, id: string): TroubleOption | undefined {
  const choice = state.ventures?.[id]?.trouble?.choice;
  return choice ? ventureStory(id)?.trouble.options.find((o) => o.kind === choice) : undefined;
}

/** Hours (from…to) after the first tier, fixed per venture so tests and replays agree. */
export function troubleDelayMs(id: string): number {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const [lo, hi] = PATRONAGE_RULES.troubleHours;
  return (lo + (h % (hi - lo + 1))) * HOUR;
}

export function fundVenture(state: GameState, id: string, now = Date.now()): GameState {
  const v = ventureFor(id);
  const c = state.companions.find((x) => x.id === id);
  const cost = nextPatronageCost(state, id);
  if (!v || !c || cost === null || !canSponsor(c) || state.stones < cost || troubleBlocks(state, id, now)) return state;
  const tier = patronageTier(state, id);
  const prevV = state.ventures?.[id];
  const vs: VentureState = {
    ...(prevV ?? {}),
    lastReturnAt: prevV?.lastReturnAt ?? now,
    deliveries: prevV?.deliveries ?? 0,
    // The first tier sets the story going: trouble comes a few hours later (a story only, for tiers funded
    // before troubles existed: their saves never get one).
    ...(tier === 0 && ventureStory(id) ? { trouble: { dueAt: now + troubleDelayMs(id) } } : {}),
  };
  return {
    ...state,
    stones: state.stones - cost,
    patronage: { ...(state.patronage ?? {}), [id]: tier + 1 },
    ventures: { ...(state.ventures ?? {}), [id]: vs },
    companions: state.companions.map((x) =>
      x.id === id ? { ...x, affection: Math.min(100, x.affection + PATRONAGE_RULES.affection) } : x
    ),
    log: [`Day ${state.day}: You funded ${v.name}: ${v.tiers[tier].title}.`, ...state.log].slice(0, 30),
  };
}

/** Can you answer with this option now? `need` names what is missing, compactly. */
export function troubleOptionReady(state: GameState, kind: TroubleChoice, combatLv: number): { ok: boolean; need?: string } {
  const R = PATRONAGE_RULES;
  if (kind === "pay") return state.stones >= R.troublePay ? { ok: true } : { ok: false, need: `${R.troublePay.toLocaleString()}◆` };
  if (kind === "dread") return (state.fame?.dread ?? 0) >= R.fameNeed ? { ok: true } : { ok: false, need: `Dread ${R.fameNeed}` };
  if (kind === "renown") return (state.fame?.renown ?? 0) >= R.fameNeed ? { ok: true } : { ok: false, need: `Renown ${R.fameNeed}` };
  // Steel is a real duel (game/ventureDuel.ts): one fight at a time.
  if (kind === "duel") return state.activeCombat ? { ok: false, need: "the duel at hand to end" } : { ok: true };
  return { ok: true };
}

/** Answer the trouble. `combatLv` comes from the caller (martialEngine is too heavy to import here). The duel
 *  answer is given only by winning its fight (`won`, game/ventureDuel.ts). */
export function answerTrouble(state: GameState, id: string, kind: TroubleChoice, combatLv: number, now = Date.now(), won = false): GameState {
  const vs = state.ventures?.[id];
  const story = ventureStory(id);
  const opt = story?.trouble.options.find((o) => o.kind === kind);
  if (!vs?.trouble || !vs.trouble.open || vs.trouble.choice || !opt) return state;
  if (kind === "duel" ? !won : !troubleOptionReady(state, kind, combatLv).ok) return state;
  const R = PATRONAGE_RULES;
  let next: GameState = {
    ...state,
    ventures: { ...(state.ventures ?? {}), [id]: { ...vs, trouble: { ...vs.trouble, seen: true, choice: kind, answeredAt: now } } },
    log: [`Day ${state.day}: ${opt.memory}.`, ...state.log].slice(0, 30),
  };
  if (kind === "pay") next = { ...next, stones: next.stones - R.troublePay };
  if (kind === "dread" || kind === "renown") next = { ...next, fame: { ...next.fame, [kind]: (next.fame?.[kind] ?? 0) + R.fameGain } };
  if (kind === "trust")
    next = {
      ...next,
      companions: next.companions.map((c) =>
        c.id === id ? { ...c, affection: Math.min(100, c.affection + R.trustAffection), trust: Math.min(100, (c.trust ?? 0) + R.trustTrust) } : c
      ),
    };
  return next;
}

/** The trouble card has been shown (it pops up once; after that it waits on her page and in the ledger). */
export function markTroubleSeen(state: GameState, id: string): GameState {
  const vs = state.ventures?.[id];
  if (!vs?.trouble || vs.trouble.seen) return state;
  return { ...state, ventures: { ...(state.ventures ?? {}), [id]: { ...vs, trouble: { ...vs.trouble, seen: true } } } };
}

/** The first trouble that has arrived and not yet been shown as a card. */
export function troubleToAnnounce(state: GameState): string | null {
  for (const [id, vs] of Object.entries(state.ventures ?? {})) if (vs.trouble?.open && !vs.trouble.seen && !vs.trouble.choice) return id;
  return null;
}

/** A fixed shuffle of the ventures, so which trouble comes first is not always the same companion's. */
const troubleOrder = (id: string): number => {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
};

/** Opens a trouble whose time has come (offline included), one at a time: none while another waits for an answer,
 *  and none within `troubleGapHours` of the last answer. Also starts the record of ventures funded before deliveries
 *  existed (old saves: deliveries start now, and they never get a trouble). */
export function stepTroubles(state: GameState, now = Date.now()): GameState {
  let changed = false;
  const ventures = { ...(state.ventures ?? {}) };
  for (const [id, n] of Object.entries(state.patronage ?? {})) {
    if (!n || !BY_ID.has(id) || ventures[id]) continue;
    ventures[id] = { lastReturnAt: now, deliveries: 0 };
    changed = true;
  }
  const waiting = Object.entries(ventures).filter(([, vs]) => vs.trouble?.open && !vs.trouble.choice);
  // A save from before this rule can hold several open at once: one stays, the rest go back to wait their turn.
  if (waiting.length > 1) {
    const keep = (waiting.find(([, vs]) => vs.trouble?.seen) ?? waiting[0])[0];
    for (const [id, vs] of waiting) {
      if (id === keep || !vs.trouble) continue;
      const { open: _open, seen: _seen, ...rest } = vs.trouble;
      ventures[id] = { ...vs, trouble: rest };
      changed = true;
    }
  }
  if (waiting.length === 0) {
    let lastAnswer = 0;
    for (const vs of Object.values(ventures)) lastAnswer = Math.max(lastAnswer, vs.trouble?.answeredAt ?? 0);
    if (now - lastAnswer >= PATRONAGE_RULES.troubleGapHours * HOUR) {
      const due = Object.entries(ventures)
        .filter(([id, vs]) => state.patronage?.[id] && vs.trouble && !vs.trouble.open && !vs.trouble.choice && now >= vs.trouble.dueAt)
        .sort((a, b) => troubleOrder(a[0]) - troubleOrder(b[0]));
      if (due.length > 0) {
        const [id, vs] = due[0];
        ventures[id] = { ...vs, trouble: { ...vs.trouble!, open: true } };
        changed = true;
      }
    }
  }
  return changed ? { ...state, ventures } : state;
}

/** Every funded tier's permanent bonus, the grand opening's keepsake, and what your answer to the trouble left. */
export function patronageEffects(state: GameState): BuffEffects[] {
  const out: BuffEffects[] = [];
  for (const [id, n] of Object.entries(state.patronage ?? {})) {
    const v = BY_ID.get(id);
    if (!v) continue;
    for (let i = 0; i < Math.min(3, n); i++) out.push(v.tiers[i].effects);
    if (n >= 3) out.push(v.special.effects);
    const choice = state.ventures?.[id]?.trouble?.choice;
    const extra = choice ? TROUBLE_EXTRA[choice].effects : undefined;
    if (extra) out.push(extra);
  }
  return out;
}

/** Scene text for a tier: the second tier opens with the echo of how you answered the trouble. */
export function tierScene(state: GameState, id: string, tierIndex: number): string {
  const v = ventureFor(id);
  if (!v) return "";
  const scene = v.tiers[tierIndex]?.scene ?? "";
  if (tierIndex !== 1) return scene;
  const echo = troubleAnswer(state, id)?.echo;
  return echo ? `${echo}\n\n${scene}` : scene;
}

/** The grand opening (tier 3) as paragraphs: the crowd, the guests who are with you, the rival's comeuppance (when
 *  there was a trouble), then her own scene. */
export function grandOpening(state: GameState, id: string): string[] {
  const v = ventureFor(id);
  const story = ventureStory(id);
  if (!v) return [];
  if (!story) return [v.tiers[2].scene];
  const here = new Set(state.companions.filter((c) => c.recruited || c.staysInDomain).map((c) => c.id));
  const out = [story.opening.crowd];
  for (const g of story.opening.guests) if (here.has(g.id)) out.push(g.line);
  if (state.ventures?.[id]?.trouble?.choice) out.push(story.opening.comeuppance);
  out.push(v.tiers[2].scene);
  return out;
}
