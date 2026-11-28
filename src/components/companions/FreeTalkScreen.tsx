// Free talk: its own screen per companion, apart from the story chat (src/ai/freeTalk.ts).

import React from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, Image as ImageIcon, KeyRound, Send, UserPlus, X } from "lucide-react";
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
import { ArtView, type ArtViewImage } from "../ArtView";

/** Same fade as the story chat's illustration: solid at the top, gone well before the bottom. */
const FADE_MASK = "linear-gradient(to bottom, #000 0%, #000 54%, transparent 96%)";
import { sceneText } from "../ui/SceneText";
import { useWindowReady } from "../ui/useWindowReady";

interface Props {
  companion: Companion | null;
  game: GameState;
  alignmentLabel: string;
  setGame: React.Dispatch<React.SetStateAction<GameState>>;
  onClose: () => void;
  onOpenSettings: () => void;
}

// Header buttons: the same round dark buttons as the story chat (FullscreenDialogueModal).
const HEADER_SHELL =
  "pressable rounded-full border border-gold-2/35 bg-[#18191e]/86 text-[#f1eee6] shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-colors";
const HEADER_BTN = `${HEADER_SHELL} grid h-11 w-11 place-items-center`;
const HEADER_PILL = `${HEADER_SHELL} min-h-[40px] px-3.5 text-[12.5px] font-semibold`;

export const FreeTalkScreen: React.FC<Props> = ({ companion, game, alignmentLabel, setGame, onClose, onOpenSettings }) => {
  const [draft, setDraft] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [confirmAfresh, setConfirmAfresh] = React.useState(false);
  // The large illustration folds away while typing (more room for the talk) and opens again on tap.
  /** While writing, the conversation rises over the picture (more room above the keyboard). */
  const [writing, setWriting] = React.useState(false);
  /** The illustration on its own, conversation hidden. */
  const [artOnly, setArtOnly] = React.useState(false);
  // Group talk: up to two more companions invited in (their own thread for that set of people).
  const [guestIds, setGuestIds] = React.useState<string[]>([]);
  const [picking, setPicking] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  // Re-render when the key is added in Settings.
  usePref("geminiKey");
  const ready = freeTalkAvailable();
  // Escape, and Android's back button (utils/nativeApp.ts sends it as Escape): close what is on top first
  // (the whole-picture view handles its own), then the screen (the stability pass found it ignored back).
  React.useEffect(() => {
    if (!companion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || artOnly) return;
      if (picking) setPicking(false);
      else if (confirmAfresh) setConfirmAfresh(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [companion, artOnly, picking, confirmAfresh, onClose]);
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

  // Opens once the illustration is decoded (not on bare paper with the picture fading in after).
  const rootRef = React.useRef<HTMLDivElement>(null);
  const shown = useWindowReady(rootRef, { active: Boolean(c) });

  if (!c) return null;
  const him =isGroup ? "them" : c.gender === "male" ? "him" : "her";
  const names = members.map((m) => m.name);
  const namesText = names.length <= 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  const speaker = (m: FreeTalkMessage) => members.find((x) => x.id === m.speakerId) ?? game.companions.find((x) => x.id === m.speakerId) ?? c;
  // Who could join: companions in the sect, not already here, not estranged.
  const invitable = game.companions.filter(
    (x) => x.recruited && !x.strained && !x.staysInDomain && !members.some((m) => m.id === x.id)
  );
  // Same picker as the story chat: her latest mood and words, within what the bond has unlocked.
  const art = freeTalkIllustration(c, thread);
  // Each companion in the mood of their own latest line.
  const artImages: ArtViewImage[] = isGroup
    ? members.map((m) => {
        const mine = freeTalkIllustration(m, thread.filter((t) => t.role === "user" || t.speakerId === m.id));
        return { src: mine.portraitUrl, alt: m.name, filter: mine.imageFilter };
      })
    : [{ src: art.portraitUrl, alt: c.name, filter: art.imageFilter }];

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
    <div
      ref={rootRef}
      className={cx("fixed inset-0 z-[58] flex flex-col overflow-hidden", shown ? "anim-window-rise" : "opacity-0")}
      role="dialog"
      aria-label={`Free talk with ${c.name}`}
      style={{
        backgroundColor: "var(--paper)",
        backgroundImage: "var(--paper-noise), radial-gradient(120% 70% at 50% 100%, #fbfaf6 0%, var(--paper) 55%, #e4d3ae 100%)",
      }}
    >
      {/* The illustration fills the top and fades into the paper, like the story chat; it changes with
          the mood of the latest line (each companion their own in group talk). */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[68dvh] overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex">
          {artImages.map((img) => (
            <DaoImg
              key={img.src}
              src={img.src}
              alt=""
              className="h-full min-w-0 flex-1 animate-[uiFade_.5s_ease] object-cover object-top"
              style={{ filter: img.filter, WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#120e0a]/80 via-[#120e0a]/30 to-transparent" />
      </div>

      {/* Header: back, who and the mood, start afresh, invite, the whole picture. */}
      <header className="relative z-10 px-2" style={{ paddingTop: "calc(var(--safe-top) + 8px)" }}>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className={`${HEADER_BTN} shrink-0`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="min-w-0 flex-1 pl-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
            <h2 className={cx("truncate font-heading leading-tight text-[#fbfaf6]", isGroup ? "text-[17px]" : "text-[19px]")}>{namesText}</h2>
            <p className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-gold-2">
              {isGroup ? "Free talk together" : `Free talk · ${art.moodReason}`}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1">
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
                    className="pressable min-h-[40px] rounded-full border border-vermilion/60 bg-vermilion/90 px-3.5 text-[12.5px] font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
                  >
                    Clear it
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAfresh(false)}
                    className={`${HEADER_PILL}`}
                  >
                    Keep
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAfresh(true)}
                  className={`${HEADER_PILL}`}
                >
                  Start afresh
                </button>
              ))}
            {members.length < GROUP_MAX && invitable.length > 0 && (
              <button
                type="button"
                onClick={() => setPicking(true)}
                aria-label="Invite someone to join"
                className={`${HEADER_BTN}`}
              >
                <UserPlus className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setArtOnly(true)}
              aria-label="Show the whole illustration"
              title="Show the whole illustration"
              className={`${HEADER_BTN}`}
            >
              <ImageIcon className="h-5 w-5" />
            </button>
          </span>
        </div>
      </header>

      {/* Inviting someone to join. */}
      {picking && (
        <div className="absolute inset-0 z-30 flex items-end bg-[#14151a]/50" onClick={() => setPicking(false)}>
          <div
            className="max-h-[70dvh] w-full overflow-y-auto rounded-t-2xl bg-paper-2 px-3 pb-[calc(var(--safe-bottom-ui)+12px)] pt-3"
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

      {/* The conversation: starts below the face (higher while writing) and fades softly at its top. */}
      <div
        ref={listRef}
        className={cx(
          "smooth-scroll relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 pb-3 pt-6 transition-[margin] duration-300",
          writing ? "mt-[6dvh]" : "mt-[24dvh]"
        )}
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 42px)", maskImage: "linear-gradient(to bottom, transparent 0, #000 42px)" }}
      >
        <div className="mt-auto space-y-3">
        {thread.length === 0 && (
            <div className="mx-auto max-w-md rounded-xl border border-[color:var(--thread)] bg-paper-2/94 px-4 py-3 text-center shadow-[0_3px_12px_rgba(40,25,10,0.22)]">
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
              <div key={m.id} className="ml-10 rounded-xl rounded-tr-sm border border-jade/30 bg-[#e6f0e6]/94 px-3 py-2 text-[14px] leading-relaxed text-[#123d2d] shadow-[0_3px_12px_rgba(40,25,10,0.18)]">
                <span className="block font-heading text-[11.5px] font-bold text-jade">You</span>
                {m.text}
              </div>
            ) : (
              <div key={m.id} className="mr-6 rounded-xl rounded-tl-sm border border-[color:var(--thread)] bg-paper-2/94 px-3 py-2 text-[14px] leading-relaxed text-ink shadow-[0_3px_12px_rgba(40,25,10,0.22)]">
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
            <div className="mr-6 inline-flex items-center gap-1.5 rounded-xl bg-paper-2/94 px-3 py-2 text-[12.5px] italic text-ink-3 shadow-[0_3px_12px_rgba(40,25,10,0.18)]">
              {isGroup ? "They're thinking" : `${c.name} is thinking`}
              <span className="inline-flex gap-0.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1 w-1 animate-pulse rounded-full bg-ink-3" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </span>
            </div>
          )}
        </div>
      </div>

      {artOnly && <ArtView images={artImages} onClose={() => setArtOnly(false)} />}

      {/* Writing. */}
      <div className="relative z-10 border-t border-[color:var(--thread)] bg-paper-2/96 px-3 pb-[calc(var(--safe-bottom-ui)+10px)] pt-2 shadow-[0_-6px_18px_rgba(40,25,10,0.12)]">
        {/* Who's here (guests can be sent off again). */}
        {isGroup && (
          <div className="no-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1">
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
                onFocus={() => setWriting(true)}
                onBlur={() => setWriting(false)}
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
