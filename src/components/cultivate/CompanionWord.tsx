// Word from your companions after a big moment (a breakthrough or a failed one, a guardian beaten,
// coming home after days away): a large pop-up with her illustration, one note at a time, then a
// card on the Cultivate dashboard until you put it away. Playtest (Nov 2026): the notes used to land
// in the chat log, on top of a talk that was waiting, and were easy to miss; the chat is for talks
// you answer.

import React from "react";
import type { Companion } from "../../types/game";
import type { CompanionWord } from "../../game/livingTogether";
import { getCompanionArtByStage } from "../../data/companionIllustrations";
import { personalize } from "../../game/playerName";
import { ParchmentDialog } from "./ParchmentDialog";
import { lacquerOf } from "../companions/lacquer";
import { Button, InkIcon, Panel, ScrollHeader, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { sceneText } from "../ui/SceneText";

/** A warm, everyday pose that grows with the bond (never the candlelit one). */
const warmPortrait = (c: Companion) => getCompanionArtByStage(c, Math.min(3, Math.floor(Math.max(0, c.affection) / 25)));

const heading = (w: CompanionWord) =>
  w.event === "breakthrough"
    ? `Word of your ${w.realm}`
    : w.event === "breakthroughFailed"
    ? "After the failed attempt"
    : w.event === "guardianWon"
    ? "Word of your victory"
    : "Welcome home";

export const CompanionWordModal: React.FC<{
  open: boolean;
  word: CompanionWord | null;
  companions: Companion[];
  onClose: () => void;
  onVisit: (companionId: string) => void;
}> = ({ open, word, companions, onClose, onVisit }) => {
  const [i, setI] = React.useState(0);
  // Keep the last word while the dialog animates out.
  const lastRef = React.useRef<CompanionWord | null>(word);
  if (word) lastRef.current = word;
  const w = word ?? lastRef.current;
  React.useEffect(() => {
    if (open) setI(0);
  }, [open, w?.at]);
  if (!w) return null;
  const notes = w.notes.filter((n) => companions.some((c) => c.id === n.companionId));
  const note = notes[Math.min(i, notes.length - 1)];
  const c = note ? companions.find((x) => x.id === note.companionId) : undefined;
  if (!note || !c) return null;
  const last = i >= notes.length - 1;
  const him = c.gender === "male" ? "him" : "her";

  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      placement="center"
      width="lg"
      z={60}
      bare
      title={heading(w)}
      hero={
        <div className="relative h-[46dvh] max-h-[460px] min-h-[260px] w-full overflow-hidden bg-[#17181d]">
          <DaoImg key={c.id} src={warmPortrait(c)} alt={c.name} className="h-full w-full animate-[uiFade_.35s_ease] object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a]/90 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-2">{heading(w)}</p>
            <h2 className="font-heading text-[24px] leading-tight text-[#fbfaf6]">{c.name}</h2>
            <p className="text-[12.5px] text-[#e7e2d6]">{c.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pressable absolute right-2.5 top-2.5 grid h-11 w-11 place-items-center rounded-full round-lacquer"
            style={lacquerOf(c.id)}
          >
            <InkIcon name="close" size={18} />
          </button>
        </div>
      }
      footer={
        <div className="space-y-2.5">
          {notes.length > 1 && (
            <div className="flex items-center justify-center gap-2">
              {notes.map((n, k) => {
                const who = companions.find((x) => x.id === n.companionId);
                return (
                  <button
                    key={n.companionId}
                    type="button"
                    onClick={() => setI(k)}
                    aria-label={who?.name}
                    className={cx(
                      "pressable h-9 w-9 overflow-hidden rounded-full transition",
                      k === i ? "ring-2 ring-gold" : "opacity-60 ring-1 ring-ink/20"
                    )}
                  >
                    {who && <DaoImg src={who.portraitUrl} alt="" className="h-full w-full object-cover object-top" />}
                  </button>
                );
              })}
            </div>
          )}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="md" onClick={() => onVisit(c.id)}>
              Go to {him}
            </Button>
            <Button variant="gold" fx="shimmer" size="md" className="flex-1" onClick={last ? onClose : () => setI(i + 1)}>
              {last ? "Keep these words" : "Next"}
            </Button>
          </div>
        </div>
      }
    >
      <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{sceneText(personalize(note.text))}</p>
      {note.thought && (
        <p className="mt-3 border-l-2 border-[#593b8b]/50 pl-3 text-[12.5px] italic leading-relaxed text-[#593b8b]">
          {personalize(note.thought)}
        </p>
      )}
    </ParchmentDialog>
  );
};

/** The same words, waiting on the Cultivate dashboard after the pop-up, until put away. */
export const CompanionWordCard: React.FC<{
  word: CompanionWord;
  companions: Companion[];
  onOpen: () => void;
  onPutAway: () => void;
}> = ({ word, companions, onOpen, onPutAway }) => {
  const who = word.notes.map((n) => companions.find((c) => c.id === n.companionId)).filter(Boolean) as Companion[];
  if (!who.length) return null;
  const first = word.notes[0];
  const names = who.map((c) => c.name);
  return (
    <Panel animate className="overflow-hidden p-0">
      <button type="button" onClick={onOpen} className="pressable flex w-full items-stretch text-left">
        <span className="relative h-[104px] w-[84px] shrink-0 overflow-hidden bg-[#17181d]">
          <DaoImg src={warmPortrait(who[0])} alt="" className="h-full w-full object-cover object-top" />
        </span>
        <span className="min-w-0 flex-1 px-3 py-2.5">
          <ScrollHeader title={heading(word)} className="mb-1" />
          <span className="line-clamp-2 block text-[12.5px] leading-snug text-ink-2">
            {personalize(first.text).replace(/\*/g, "")}
          </span>
          <span className="mt-1 flex items-center gap-1.5">
            {who.slice(1).map((c) => (
              <span key={c.id} className="h-5 w-5 overflow-hidden rounded-full ring-1 ring-gold/60">
                <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
              </span>
            ))}
            <span className="truncate text-[11px] font-semibold text-[#8a6418]">
              {names.length === 1 ? `From ${names[0]}` : `From ${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`}
            </span>
          </span>
        </span>
      </button>
      <div className="flex justify-end border-t border-[color:var(--hairline)] px-2 py-1">
        <Button variant="ghost" size="sm" onClick={onPutAway}>
          Put away
        </Button>
      </div>
    </Panel>
  );
};
