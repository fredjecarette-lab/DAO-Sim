// Free talk: its own screen per companion, apart from the story chat (src/ai/freeTalk.ts).

import React from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronLeft, ChevronUp, KeyRound, Send, UserPlus, X } from "lucide-react";
import type { Companion, GameState } from "../../types/game";
import {
  addFreeTalk,
  buildFreeTalkPrompt,
  clampMood,
  freeTalkAvailable,
  freeTalkIllustration,
  needsSummary,
  requestFreeTalk,
  summariseFreeTalk,
  type FreeTalkMessage,
} from "../../ai/freeTalk";
import { usePref } from "../../game/prefs";
import { GROUP_MAX, addGroupTalk, buildGroupTalkPrompt, groupKey, requestGroupTalk } from "../../ai/groupTalk";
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
  // The large illustration folds away while typing (more room for the talk) and opens again on tap.
  const [artFolded, setArtFolded] = React.useState(false);
  // Group talk: up to two more companions invited in (their own thread for that set of people).
  const [guestIds, setGuestIds] = React.useState<string[]>([]);
  const [picking, setPicking] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  // Re-render when the key is added in Settings.
  usePref("geminiKey");
  const ready = freeTalkAvailable();
  const c = companion;
  const members = c
    ? [c, ...guestIds.map((id) => game.companions.find((x) => x.id === id)).filter((x): x is Companion => Boolean(x))]
    : [];
  const isGroup = members.length > 1;
  const key = groupKey(members.map((m) => m.id));
  const thread = (c && (isGroup ? game.groupTalk?.[key] : game.freeTalk?.[c.id])) || [];

  React.useEffect(() => {
    setDraft("");
    setError(null);
    setSuggestions([]);
    setConfirmAfresh(false);
    setGuestIds([]);
    setPicking(false);
  }, [c?.id]);
  React.useEffect(() => {
    setSuggestions([]);
    setError(null);
    setConfirmAfresh(false);
  }, [key]);
  React.useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, sending]);

  if (!c) return null;
  const him = isGroup ? "them" : c.gender === "male" ? "him" : "her";
  const names = members.map((m) => m.name);
  const namesText = names.length <= 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  const speaker = (m: FreeTalkMessage) => members.find((x) => x.id === m.speakerId) ?? game.companions.find((x) => x.id === m.speakerId) ?? c;
  // Who could join: companions in the sect, not already here, not estranged.
  const invitable = game.companions.filter(
    (x) => x.recruited && !x.strained && !x.staysInDomain && !members.some((m) => m.id === x.id)
  );
  // Same picker as the story chat: her latest mood and words, within what the bond has unlocked.
  const art = freeTalkIllustration(c, thread);

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || sending) return;
    setSending(true);
    setError(null);
    setSuggestions([]);
    const now = Date.now();
    const mine: FreeTalkMessage = { id: `ft_u_${now}`, role: "user", text: message, at: now };
    setDraft("");
    if (isGroup) {
      setGame((prev) => addGroupTalk(prev, key, [mine]));
      try {
        const r = await requestGroupTalk(buildGroupTalkPrompt(members, game, thread, message, { alignmentLabel }), members, game);
        const at = Date.now();
        const lines: FreeTalkMessage[] = r.lines.map((l, i) => ({
          id: `ft_g_${at}_${i}`,
          role: "companion",
          speakerId: l.speakerId,
          text: l.text,
          thought: l.thought,
          mood: l.mood,
          at: at + i,
        }));
        setGame((prev) => addGroupTalk(prev, key, lines));
        setSuggestions(r.suggestions);
      } catch (err) {
        setGame((prev) => ({
          ...prev,
          groupTalk: { ...(prev.groupTalk ?? {}), [key]: (prev.groupTalk?.[key] ?? []).filter((m) => m.id !== mine.id) },
        }));
        setDraft(message);
        setError(err instanceof Error ? err.message : "Gemini didn't answer.");
      } finally {
        setSending(false);
      }
      return;
    }
    setGame((prev) => addFreeTalk(prev, c.id, [mine]));
    try {
      const prompt = buildFreeTalkPrompt(c, game, thread, message, { alignmentLabel });
      const r = await requestFreeTalk(prompt);
      const at = Date.now();
      const herLine: FreeTalkMessage = {
        id: `ft_c_${at}`,
        role: "companion",
        text: r.reply,
        thought: r.thought,
        mood: clampMood(c, game, r.mood),
        at,
      };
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
      {/* Header: her illustration (changes with her mood, like the story chat), who, and a way back. */}
      <div
        className={cx(
          "relative shrink-0 overflow-hidden bg-[#17181d] transition-[height] duration-300 ease-out",
          artFolded ? "h-[calc(64px+env(safe-area-inset-top))]" : "h-[38dvh] max-h-[400px] min-h-[220px]"
        )}
      >
        {isGroup ? (
          // Everyone side by side, each in the mood of their own latest line.
          <div className="absolute inset-0 flex">
            {members.map((m) => {
              const mine = freeTalkIllustration(m, thread.filter((t) => t.role === "user" || t.speakerId === m.id));
              return (
                <DaoImg
                  key={`${m.id}_${mine.portraitUrl}`}
                  src={mine.portraitUrl}
                  alt={m.name}
                  className={cx("h-full min-w-0 flex-1 animate-[uiFade_.5s_ease] object-cover", artFolded ? "object-[50%_18%]" : "object-top")}
                  style={mine.imageFilter ? { filter: mine.imageFilter } : undefined}
                />
              );
            })}
          </div>
        ) : (
          <DaoImg
            key={art.portraitUrl}
            src={art.portraitUrl}
            alt={c.name}
            className={cx("absolute inset-0 h-full w-full animate-[uiFade_.5s_ease] object-cover", artFolded ? "object-[50%_18%]" : "object-top")}
            style={art.imageFilter ? { filter: art.imageFilter } : undefined}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a]/90 via-[#14151a]/10 to-[#14151a]/40" />
        <div className="absolute inset-x-0 top-0 flex items-center gap-1 px-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#14151a]/55 text-[#f1eee6]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          {artFolded && (
            <span className="min-w-0 flex-1 truncate pl-1 font-heading text-[17px] text-[#fbfaf6]">{namesText}</span>
          )}
          <span className={cx("flex shrink-0 items-center gap-1", !artFolded && "ml-auto")}>
            {thread.length > 0 &&
              (confirmAfresh ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setGame((prev) =>
                        isGroup
                          ? { ...prev, groupTalk: { ...(prev.groupTalk ?? {}), [key]: [] } }
                          : {
                              ...prev,
                              freeTalk: { ...(prev.freeTalk ?? {}), [c.id]: [] },
                              freeTalkMemory: Object.fromEntries(Object.entries(prev.freeTalkMemory ?? {}).filter(([id]) => id !== c.id)),
                            }
                      );
                      setConfirmAfresh(false);
                      setSuggestions([]);
                    }}
                    className="pressable min-h-[40px] rounded-lg bg-vermilion/90 px-3 text-[12.5px] font-semibold text-white"
                  >
                    Clear it
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAfresh(false)}
                    className="pressable min-h-[40px] rounded-lg bg-[#14151a]/55 px-3 text-[12.5px] font-semibold text-[#f1eee6]"
                  >
                    Keep
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAfresh(true)}
                  className="pressable min-h-[40px] rounded-lg bg-[#14151a]/55 px-3 text-[12.5px] font-semibold text-[#f1eee6]"
                >
                  Start afresh
                </button>
              ))}
            {members.length < GROUP_MAX && invitable.length > 0 && (
              <button
                type="button"
                onClick={() => setPicking(true)}
                aria-label="Invite someone to join"
                className="pressable grid h-11 w-11 place-items-center rounded-lg bg-[#14151a]/55 text-[#f1eee6]"
              >
                <UserPlus className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setArtFolded((v) => !v)}
              aria-label={artFolded ? "Show her picture" : "Fold the picture away"}
              className="pressable grid h-11 w-11 place-items-center rounded-lg bg-[#14151a]/55 text-[#f1eee6]"
            >
              {artFolded ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
            </button>
          </span>
        </div>
        {!artFolded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-2">
              {isGroup ? "Free talk together" : `Free talk · ${art.moodReason}`}
            </p>
            <h2 className={cx("font-heading leading-tight text-[#fbfaf6]", isGroup ? "text-[19px]" : "text-[24px]")}>{namesText}</h2>
            <p className="text-[12px] text-[#e7e2d6]">Away from the story</p>
          </div>
        )}
      </div>

      {/* Who's here (guests can be sent off again). */}
      {isGroup && (
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[color:var(--hairline)] bg-paper-3 px-3 py-1.5">
          {members.map((m, i) => (
            <span key={m.id} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-paper-4 py-0.5 pl-0.5 pr-2 text-[12px] font-semibold text-ink-2">
              <span className="h-6 w-6 overflow-hidden rounded-full">
                <DaoImg src={m.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
              </span>
              {m.name}
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => setGuestIds((g) => g.filter((id) => id !== m.id))}
                  aria-label={`${m.name} leaves`}
                  className="pressable -mr-1 grid h-7 w-7 place-items-center rounded-full text-ink-3"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Inviting someone to join. */}
      {picking && (
        <div className="absolute inset-0 z-10 flex items-end bg-[#14151a]/50" onClick={() => setPicking(false)}>
          <div
            className="max-h-[70dvh] w-full overflow-y-auto rounded-t-2xl bg-paper-2 px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="px-1 pb-2 font-heading text-[16px] text-ink">Who joins you?</p>
            <ul className="divide-y divide-[color:var(--hairline)]">
              {invitable.map((x) => (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setGuestIds((g) => [...g, x.id].slice(0, GROUP_MAX - 1));
                      setPicking(false);
                    }}
                    className="pressable flex min-h-[52px] w-full items-center gap-3 px-1 py-2 text-left"
                  >
                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
                      <DaoImg src={x.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold text-ink">{x.name}</span>
                      <span className="block truncate text-[11.5px] text-ink-3">{x.title}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* The conversation. */}
      <div ref={listRef} className="smooth-scroll min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4">
        {thread.length === 0 && (
          <div className="mx-auto max-w-md rounded-xl border border-[color:var(--thread)] bg-paper-4 px-4 py-3 text-center">
            <p className="text-[13.5px] leading-relaxed text-ink-2">
              {isGroup
                ? `A quiet moment with ${namesText}, away from the story. Say whatever you like; they know what each of them has been through with you, and how they feel about each other.`
                : `A quiet moment with ${c.name}, away from the story. Say whatever you like; ${c.gender === "male" ? "he" : "she"} knows what you've been through together.`}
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
              <span className="block font-heading text-[11.5px] font-bold text-gold">{speaker(m).name}</span>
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
            {isGroup ? "They're thinking" : `${c.name} is thinking`}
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
                onFocus={() => setArtFolded(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(draft);
                  }
                }}
                rows={1}
                maxLength={500}
                placeholder={isGroup ? "Say something to them all…" : `Say something to ${c.name}…`}
                aria-label={`Message ${namesText}`}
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
