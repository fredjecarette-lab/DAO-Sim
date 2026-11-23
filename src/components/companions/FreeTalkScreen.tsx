// Free talk: its own screen per companion, apart from the story chat (src/ai/freeTalk.ts).

import React from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, KeyRound, Send } from "lucide-react";
import type { Companion, GameState } from "../../types/game";
import {
  addFreeTalk,
  buildFreeTalkPrompt,
  freeTalkAvailable,
  needsSummary,
  requestFreeTalk,
  summariseFreeTalk,
  type FreeTalkMessage,
} from "../../ai/freeTalk";
import { usePref } from "../../game/prefs";
import { personalize } from "../../game/playerName";
import { Button, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { sceneText } from "../ui/SceneText";

interface Props {
  companion: Companion | null;
  game: GameState;
  alignmentLabel: string;
  setGame: React.Dispatch<React.SetStateAction<GameState>>;
  onClose: () => void;
  onOpenSettings: () => void;
}

export const FreeTalkScreen: React.FC<Props> = ({ companion, game, alignmentLabel, setGame, onClose, onOpenSettings }) => {
  const [draft, setDraft] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [confirmAfresh, setConfirmAfresh] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  // Re-render when the key is added in Settings.
  usePref("geminiKey");
  const ready = freeTalkAvailable();
  const c = companion;
  const thread = (c && game.freeTalk?.[c.id]) || [];

  React.useEffect(() => {
    setDraft("");
    setError(null);
    setSuggestions([]);
    setConfirmAfresh(false);
  }, [c?.id]);
  React.useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, sending]);

  if (!c) return null;
  const him = c.gender === "male" ? "him" : "her";

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || sending) return;
    setSending(true);
    setError(null);
    setSuggestions([]);
    const now = Date.now();
    const mine: FreeTalkMessage = { id: `ft_u_${now}`, role: "user", text: message, at: now };
    setDraft("");
    setGame((prev) => addFreeTalk(prev, c.id, [mine]));
    try {
      const prompt = buildFreeTalkPrompt(c, game, thread, message, { alignmentLabel });
      const r = await requestFreeTalk(prompt);
      const at = Date.now();
      const herLine: FreeTalkMessage = { id: `ft_c_${at}`, role: "companion", text: r.reply, thought: r.thought, at };
      setGame((prev) => addFreeTalk(prev, c.id, [herLine]));
      setSuggestions(r.suggestions);
      // Older talk slipping out of her word-for-word window is folded into her memory, quietly.
      const full = [...thread, mine, herLine];
      const memory = game.freeTalkMemory?.[c.id];
      if (needsSummary(full, memory)) {
        void summariseFreeTalk(c, game.protagonist?.name || "Mo Xuanye", full, memory).then((next) => {
          if (next) setGame((prev) => ({ ...prev, freeTalkMemory: { ...(prev.freeTalkMemory ?? {}), [c.id]: next } }));
        });
      }
    } catch (err) {
      // Her answer never came: take the line back so it can be sent again.
      setGame((prev) => ({
        ...prev,
        freeTalk: { ...(prev.freeTalk ?? {}), [c.id]: (prev.freeTalk?.[c.id] ?? []).filter((m) => m.id !== mine.id) },
      }));
      setDraft(message);
      setError(err instanceof Error ? err.message : "Gemini didn't answer.");
    } finally {
      setSending(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[58] flex flex-col bg-paper-2" role="dialog" aria-label={`Free talk with ${c.name}`}>
      {/* Header: who, and a way back to the story. */}
      <div className="relative flex items-center gap-3 border-b border-[color:var(--hairline)] bg-paper-3 px-2 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onClose} aria-label="Back" className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70">
          <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-[17px] leading-tight text-ink">{c.name}</span>
          <span className="block truncate text-[11.5px] text-ink-3">Free talk · away from the story</span>
        </span>
        {thread.length > 0 &&
          (confirmAfresh ? (
            <span className="flex shrink-0 items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setGame((prev) => ({
                    ...prev,
                    freeTalk: { ...(prev.freeTalk ?? {}), [c.id]: [] },
                    freeTalkMemory: Object.fromEntries(Object.entries(prev.freeTalkMemory ?? {}).filter(([id]) => id !== c.id)),
                  }));
                  setConfirmAfresh(false);
                  setSuggestions([]);
                }}
              >
                Clear it
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirmAfresh(false)}>
                Keep
              </Button>
            </span>
          ) : (
            <Button variant="ghost" size="sm" className="shrink-0" onClick={() => setConfirmAfresh(true)}>
              Start afresh
            </Button>
          ))}
      </div>

      {/* The conversation. */}
      <div ref={listRef} className="smooth-scroll min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4">
        {thread.length === 0 && (
          <div className="mx-auto max-w-md rounded-xl border border-[color:var(--thread)] bg-paper-4 px-4 py-3 text-center">
            <p className="text-[13.5px] leading-relaxed text-ink-2">
              A quiet moment with {c.name}, away from the story. Say whatever you like; {c.gender === "male" ? "he" : "she"} knows
              what you've been through together.
            </p>
            <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
              Nothing said here changes the story, your bond or anything else in the game.
            </p>
          </div>
        )}
        {thread.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="ml-10 rounded-xl rounded-tr-sm border border-jade/30 bg-[#e6f0e6] px-3 py-2 text-[14px] leading-relaxed text-[#123d2d]">
              <span className="block font-heading text-[11.5px] font-bold text-jade">You</span>
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="mr-6 rounded-xl rounded-tl-sm border border-[color:var(--thread)] bg-paper-4 px-3 py-2 text-[14px] leading-relaxed text-ink">
              <span className="block font-heading text-[11.5px] font-bold text-gold">{c.name}</span>
              <span className="whitespace-pre-wrap">{sceneText(personalize(m.text))}</span>
              {m.thought && (
                <span className="mt-1.5 block border-t border-[color:var(--hairline)] pt-1 text-[12.5px] italic text-[#593b8b]">
                  {personalize(m.thought)}
                </span>
              )}
            </div>
          )
        )}
        {sending && (
          <div className="mr-6 inline-flex items-center gap-1.5 rounded-xl bg-paper-4 px-3 py-2 text-[12.5px] italic text-ink-3">
            {c.name} is thinking
            <span className="inline-flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1 w-1 animate-pulse rounded-full bg-ink-3" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </span>
          </div>
        )}
      </div>

      {/* Writing. */}
      <div className="border-t border-[color:var(--hairline)] bg-paper-3 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        {!ready ? (
          <div className="space-y-2 py-1">
            <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
              <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                Free talk is answered by Gemini, Google's AI. Add your own Gemini API key in Settings once (it's free to get
                one at aistudio.google.com/apikey) and you can talk to {him} about anything.
              </span>
            </p>
            <Button variant="gold" block onClick={onOpenSettings}>
              Open Settings
            </Button>
          </div>
        ) : (
          <>
            {error && <p className="mb-2 rounded-md bg-vermilion/10 px-2.5 py-1.5 text-[12px] font-semibold text-vermilion">{error}</p>}
            {suggestions.length > 0 && !sending && (
              <div className="no-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="pressable shrink-0 rounded-full border border-ink/20 bg-paper-4 px-3 py-1.5 text-[12.5px] text-ink-2"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(draft);
              }}
            >
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(draft);
                  }
                }}
                rows={1}
                maxLength={500}
                placeholder={`Say something to ${c.name}…`}
                aria-label={`Message ${c.name}`}
                className={cx(
                  "max-h-28 min-h-[48px] min-w-0 flex-1 resize-none rounded-xl border border-ink/25 bg-paper-4 px-3.5 py-3 text-[16px] leading-snug text-ink",
                  "placeholder:text-ink-3 focus:border-gold focus:outline-none"
                )}
              />
              <Button type="submit" variant="primary" size="md" disabled={sending || !draft.trim()} aria-label="Send" className="w-12 shrink-0 px-0">
                <Send className="h-[18px] w-[18px]" />
              </Button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};
