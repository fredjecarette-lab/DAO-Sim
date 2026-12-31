import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import "../reign/reign.css";
import "./visit.css";
import { aiReady } from "../../ai/transport";
import { artFor } from "../../data/artRegistry";
import { getDomainCourtByCompanion, shortName } from "../../data/domains";
import type { TableTalk } from "../../data/tables/types";
import { visitOf, type Tone, type VisitAnswer, type VisitFavour, type VisitTopic } from "../../data/visits";
import { bondLine } from "../../game/bond";
import { tableDress, tableProgress, tableSeat } from "../../game/gameTable";
import { personalize } from "../../game/playerName";
import { usePref } from "../../game/prefs";
import { undertakingNow, undertakingWaits } from "../../game/undertakings";
import { answerTelling, answerVisit, came, doneFavour, favourGives, favourNow, nextFavour, takeFavour, VISIT_TUNING, visitHello, visitProgress, visitScene, visitSpent, visitTelling, visitTopics, type FavourNow } from "../../game/visits";
import type { GameState } from "../../types/game";
import { haptic } from "../../utils/haptics";
import { claimEscape } from "../../utils/windowNav";
import { ArtView } from "../ArtView";
import { BOOK_THEMES, capClass, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { MaidenProse } from "../companions/MaidenScene";
import { CONCORD_STYLE } from "../concord/ConcordScene";
import { TONE_SEAL } from "../concord/concordView";
import { placeArt } from "../reign/reignView";
import { NeedChip } from "../sect/SectParts";
import { TableFigure, type FigureAct } from "../table/TableFigure";
import { needIcon, needName } from "../undertakings/undertakingView";
import { Button, InkIcon, cx, useSceneLayer } from "../ui";
import { LoreScope } from "../ui/LoreText";
import { sceneText } from "../ui/SceneText";

const PAPER = BOOK_THEMES.chronicle;
const nth = <X,>(list: readonly X[], n: number): X => list[n % list.length];

/** What is on the paper now. `talk`: the floor is yours, with what you just said and what came of it. */
type View =
  | { k: "talk"; said?: string; text: string; gain?: string; /** Told, not spoken. */ prose?: boolean }
  | { k: "scene" }
  | { k: "topic"; t: VisitTopic }
  | { k: "tell"; t: TableTalk }
  | { k: "ask"; f: VisitFavour }
  | { k: "made"; x: FavourNow };

/**
 * You have gone to them: where they are and what they are at, then what you choose to bring up, one thing leading to the
 * next (game/visits.ts). The place painted behind, their figure in it, their words on paper.
 */
export const VisitScene: React.FC<{
  game: GameState;
  id: string;
  setGame: React.Dispatch<React.SetStateAction<GameState>>;
  onClose: () => void;
  /** Off to something the two of you can do. */
  onGo: (to: "table" | "work" | "free" | "undertaking") => void;
}> = ({ game, id, setGame, onClose, onGo }) => {
  const w = visitOf(id)!;
  const c = game.companions.find((x) => x.id === id)!;
  const name = shortName(c.name);
  const showNumbers = usePref("showChoiceEffects");
  // As it stood when you came in.
  const [came0] = useState(() => {
    const now = Date.now();
    const scene = visitScene(game, id, now);
    const p = visitProgress(game, id);
    const t = tableProgress(game, id);
    // The dress they made for themselves stays on for the day; else a different one each time you come.
    const fresh = p.favourAt && now - p.favourAt < VISIT_TUNING.favourRestMs;
    const d = tableDress(fresh ? game : { ...game, tables: { ...(game.tables ?? {}), [id]: { ...t, wear: undefined } } }, c, now, tableSeat(game, id) + p.n);
    const h = new Date(now).getHours();
    return { now, scene, n: p.n, dress: { url: d.url, cut: d.slot ? `${id}_${d.slot}` : undefined }, dark: h >= 18 || h < 6, hello: visitHello(game, id, now), spent: visitSpent(game, id, now) };
  });
  const { scene } = came0;
  const [view, setView] = useState<View>(() => (scene ? { k: "scene" } : { k: "talk", text: came0.spent ? nth(w.enough, came0.n) : came0.hello }));
  const [turn, setTurn] = useState(0);
  const { dress } = came0;
  const [painting, setPainting] = useState<string | null>(null);
  const [look, setLook] = useState<string>();
  const [full, setFull] = useState(false);
  const [bye, setBye] = useState(false);
  const [act, setAct] = useState<{ kind: FigureAct; n: number } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const { sceneClass, leave } = useSceneLayer(onClose);
  useEffect(() => claimEscape(60, leave, true), [leave]);
  useEffect(() => {
    haptic.meet();
    setGame((prev) => came(prev, id, Date.now()));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [turn]);
  useEffect(() => {
    if (!bye) return;
    const t = window.setTimeout(leave, 1700);
    return () => window.clearTimeout(t);
  }, [bye, leave]);

  const place = scene?.place ?? w.home;
  const paint = placeArt(place.art);
  const show = (v: View, kind?: FigureAct) => {
    setView(v);
    setTurn((n) => n + 1);
    if (kind) setAct({ kind, n: Date.now() });
  };
  const move = (i: number): FigureAct => (["nod", "laugh", "lean"] as const)[i % 3];
  const gain = (b: Parameters<typeof bondLine>[1], favour = 0) => [bondLine(c, b), favour ? `+${favour} favour` : ""].filter(Boolean).join(" · ");

  const now = Date.now();
  const spent = visitSpent(game, id, now);
  const hand = favourNow(game, id);
  const talking = view.k === "talk";
  // What you could say next: what was just said leads on, then new things, and what is on their own mind.
  const say = useMemo(() => {
    if (!talking || spent) return [];
    const topics = visitTopics(game, id);
    const fav = visitProgress(game, id).n > 0 || came0.n > 0 ? nextFavour(game, id, now) : undefined;
    const tell = visitTelling(game, id, now);
    const out: { key: string; label: string; go: () => void }[] = topics.slice(0, fav || hand ? 2 : 3).map((t) => ({ key: t.id, label: t.ask, go: () => show({ k: "topic", t }, "nod") }));
    if (fav) out.splice(Math.min(1, out.length), 0, { key: fav.id, label: fav.ask, go: () => show({ k: "ask", f: fav }, "sulk") });
    if (tell && out.length < 4) out.push({ key: "tell", label: nth(TELL, came0.n + turn), go: () => show({ k: "tell", t: tell }, "lean") });
    return out;
  }, [talking, spent, turn, game.visits, game.tables]); // eslint-disable-line react-hooks/exhaustive-deps

  const answers: { label: string; tone?: Tone; go: () => void }[] =
    view.k === "scene"
      ? scene!.answers.map((a, i) => ({ label: a.label, tone: a.tone, go: () => {
          setGame((prev) => answerVisit(prev, id, scene!.id, i, Date.now()));
          show({ k: "talk", said: a.label, text: a.reply, prose: true, gain: gain(VISIT_TUNING.sceneBond) }, move(i));
        } }))
      : view.k === "topic"
        ? view.t.replies.map((r, i) => ({ label: r.say, go: () => {
            setGame((prev) => answerVisit(prev, id, view.t.id, i, Date.now()));
            show({ k: "talk", said: r.say, text: r.back, gain: gain(VISIT_TUNING.topicBond) }, move(i + turn));
          } }))
        : view.k === "tell"
          ? view.t.replies.map((r, i) => ({ label: r.say, go: () => {
              setGame((prev) => answerTelling(prev, id, view.t.id, i, Date.now()));
              show({ k: "talk", said: r.say, text: r.back, gain: gain({ affection: 1 }) }, move(i + turn));
            } }))
          : view.k === "ask"
            ? view.f.answers.map((a, i) => ({ label: a.label, tone: a.tone, go: () => {
                setGame((prev) => takeFavour(prev, id, view.f.id, i));
                show({ k: "talk", said: a.label, text: a.reply, prose: true }, move(i));
              } }))
            : view.k === "made"
              ? view.x.f.thanks.map((a: VisitAnswer, i) => ({ label: a.label, tone: a.tone, go: () => {
                  setGame((prev) => doneFavour(prev, id, i, Date.now()));
                  haptic.fanfare();
                  show({ k: "talk", said: a.label, text: a.reply, prose: true, gain: gain(VISIT_TUNING.favourBond, favourGives(id)) }, move(i));
                } }))
              : say.map((s) => ({ label: s.label, go: s.go }));
  const bring = () => {
    if (!hand?.ready) return;
    setLook(hand.f.look);
    setPainting((hand.f.look && artFor("looks", `${id}_${hand.f.look}`, "mid")) || null);
    haptic.confirm();
    show({ k: "made", x: hand }, "proud");
  };

  const text =
    view.k === "scene" ? scene!.find : view.k === "topic" || view.k === "tell" ? view.t.line : view.k === "ask" ? view.f.asked : view.k === "made" ? view.x.f.made[view.x.answer] : bye ? nth(w.bye, came0.n) : view.text;
  const asked = view.k === "topic" ? view.t.ask : view.k === "ask" ? view.f.ask : view.k === "talk" && !bye ? view.said : undefined;
  const title = view.k === "ask" ? undefined : view.k === "made" ? view.x.f.title : undefined;
  const opening = turn === 0 || Boolean(title);
  const spoken = bye || view.k === "topic" || view.k === "tell" || (view.k === "talk" && !view.prose);
  const under = undertakingWaits(game, id, now) ? undertakingNow(game, id) : null;

  return createPortal(
    <LoreScope>
      <div role="dialog" aria-modal="true" aria-label={`With ${name}`} className={cx("concord campaign-scene book-ink fixed inset-0 z-[60] overflow-clip bg-[#0d0b09]", sceneClass)} style={CONCORD_STYLE}>
        {paint && <img src={paint} alt="" decoding="async" className="cs-paint absolute inset-0 h-full w-full object-cover" />}
        <div aria-hidden className={cx("absolute inset-0 rt-stage-shade", came0.dark && "vs-dusk")} />
        <div className="rt-stage absolute inset-x-0 top-0 z-0">
          {painting ? (
            // What they made, in its own painting: whole, and melting into the room below.
            <img key={painting} src={painting} alt={`${c.name}: ${hand?.f.title ?? "what they made"}`} decoding="async" className="vs-made absolute inset-0 h-full w-full object-cover object-top" />
          ) : (
            <div className="rt-figure rt-in-2 absolute inset-x-0 bottom-0">
              <TableFigure url={dress.url} cut={dress.cut} alt={c.name} share={0.26} act={act} className="absolute inset-0" />
            </div>
          )}
        </div>
        <button type="button" onClick={leave} aria-label="Close" data-haptic="none" className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full round-lacquer">
          <InkIcon name="close" size={18} />
        </button>

        <div className="cs-window absolute inset-0 z-[1] flex flex-col" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "var(--safe-bottom)" }}>
          <div ref={scroller} className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="flex min-h-full flex-col">
              <div className="min-h-[38vh] flex-1" />
              <section className={cx("cs-card book-paper book-themed book-ink relative mx-3 mb-3 flex flex-col", capClass(PAPER))}>
                <ThemeFrame theme={PAPER} />
                <div className="relative px-5 pb-2 pt-5">
                  {opening ? (
                    <>
                      <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--book-ink)]">{place.name}</p>
                      <h2 className="mt-1 text-center font-heading text-[21px] leading-tight text-ink">{title ?? name}</h2>
                      <ThemeDivider theme={PAPER} small className="mt-2" />
                    </>
                  ) : (
                    <p className="text-center font-heading text-[16px] leading-tight text-[color:var(--book-ink)]">{name}</p>
                  )}
                  <div key={turn + (bye ? "b" : "")} className="vs-say mt-3 space-y-2.5" aria-live="polite">
                    {asked && <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(asked)}</p>}
                    {spoken ? <p className="text-[15px] leading-[1.65] text-ink">{sceneText(personalize(text), "text-ink-3")}</p> : <MaidenProse text={personalize(text)} />}
                    {showNumbers && view.k === "talk" && view.gain && !bye && <p className="text-[11.5px] font-semibold tabular-nums text-jade">{view.gain}</p>}
                    {painting && (view.k === "made" || view.k === "talk") && !bye && (
                      <button type="button" onClick={() => setFull(true)} className="pressable flex min-h-[40px] items-center gap-1.5 text-[13px] font-semibold text-[color:var(--book-ink)]">
                        Look at {c.gender === "male" ? "him" : "her"} properly
                        <InkIcon name="chevronRight" size={15} />
                      </button>
                    )}
                  </div>
                </div>
                {!bye && (
                  <div key={`f${turn}`} className="cs-foot vs-foot relative">
                    {talking && hand?.ready && <Hand x={hand} onBring={bring} className="mb-3" />}
                    <div className="space-y-2">
                      {answers.map((a, i) => {
                        const tone = a.tone ? TONE_SEAL[a.tone] ?? TONE_SEAL.neutral : undefined;
                        return (
                          <button key={`${i}${a.label}`} type="button" onClick={() => { if (view.k !== "made") haptic.confirm(); a.go(); }} data-haptic="none" className="answer pressable">
                            <span aria-hidden className={cx("font-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] text-[17px] leading-none", tone ? cx("shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]", tone.seal) : "answer-mark")}>{tone ? tone.glyph : "言"}</span>
                            <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
                          </button>
                        );
                      })}
                    </div>
                    {talking && (
                      <>
                        {hand && !hand.ready && <Hand x={hand} onBring={bring} className={answers.length ? "mt-3" : undefined} />}
                        <div className={cx("grid-fill-3 grid grid-cols-3 gap-2", (answers.length > 0 || hand) && "mt-3")}>
                          {under && <Do glyph={under.u.thing.glyph} label="Your work" onClick={() => onGo("undertaking")} />}
                          <Do glyph={getDomainCourtByCompanion(id) ? "棋" : "樂"} label={getDomainCourtByCompanion(id) ? "A game" : "Together"} onClick={() => onGo("table")} />
                          <Do glyph="伴" label="Work" onClick={() => onGo("work")} />
                          {!under && aiReady() && <Do glyph="談" label="Free talk" onClick={() => onGo("free")} />}
                          {!under && !aiReady() && <Do glyph="別" label="Until later" onClick={() => setBye(true)} />}
                        </div>
                        {(under || aiReady()) && (
                          <button type="button" onClick={() => setBye(true)} className="pressable mt-1 min-h-[40px] w-full text-[13px] font-semibold text-ink-2">
                            Until later
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
                {bye && <div className="h-5" />}
              </section>
            </div>
          </div>
        </div>
        {full && painting && <ArtView images={[{ src: artFor("looks", `${id}_${look}`) ?? painting }]} onClose={() => setFull(false)} />}
      </div>
    </LoreScope>,
    document.body
  );
};

/** You leave the floor to them. */
const TELL = ["“What’s on your mind?”", "“Tell me something.”", "“What have I missed?”", "“You first.”"];

/** The small thing they asked: what it still wants, or the moment you hand it over. */
const Hand: React.FC<{ x: FavourNow; onBring: () => void; className?: string }> = ({ x, onBring, className }) => (
  <div className={cx("cs-choice rounded-lg p-3", className)}>
    <p className="flex items-center gap-2 text-[13px] font-semibold leading-tight text-ink">
      <span aria-hidden className="font-heading text-[16px] leading-none text-[color:var(--book-ink)]">{x.f.glyph}</span>
      {x.f.title}
    </p>
    <div className="mt-2 flex flex-wrap gap-1.5">
      {x.needs.map(({ need, have, qty }) => (
        <NeedChip key={need.key} kind={needIcon(need)} itemKey={need.key} label={needName(need)} have={have} need={qty} />
      ))}
    </div>
    {x.ready && (
      <Button variant="primary" block className="mt-3" data-haptic="none" onClick={onBring}>
        {x.f.bring}
      </Button>
    )}
  </div>
);

const Do: React.FC<{ glyph: string; label: string; onClick: () => void }> = ({ glyph, label, onClick }) => (
  <button type="button" onClick={onClick} className="vs-do pressable flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5">
    <span aria-hidden className="font-heading text-[17px] leading-none text-[color:var(--book-ink)]">{glyph}</span>
    <span className="text-[11.5px] font-semibold leading-none text-ink-2">{label}</span>
  </button>
);
