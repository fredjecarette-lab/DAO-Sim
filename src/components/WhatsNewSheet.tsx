import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { WHATS_NEW, type NewsItem } from "../data/whatsNew";
import { setPref, getPref, usePref } from "../game/prefs";
import { NEWS_LATEST, newsStatus, type NewsGo, type NewsStatus } from "../game/whatsNew";
import type { GameState } from "../types/game";
import { openGameTable } from "../utils/gameTableOpen";
import { openUndertaking } from "../utils/undertakingOpen";
import { openVisit } from "../utils/visitOpen";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { rich } from "./GameplayGuideModal";
import { GameNavContext } from "./shell/navContext";
import { Button, FilterChips, ScrollHeader, Seal, SmoothCollapse, cx } from "./ui";
import { Tag } from "./world/parts";

/** Something came in since What's new was last opened on this device. */
export const useNewsWaiting = (): boolean => usePref("newsSeen") !== NEWS_LATEST;

/** The small mark beside What's new in the Menu and Settings. */
export const NewsDot: React.FC = () =>
  useNewsWaiting() ? <span role="img" aria-label="Not read yet" className="h-2 w-2 shrink-0 rounded-full bg-[var(--fill-vermilion)]" /> : null;

const NewsRow: React.FC<{ item: NewsItem; status: NewsStatus; open: boolean; onToggle: () => void; onGo: (go: NewsGo) => void }> = ({ item, status, open, onToggle, onGo }) => {
  const needs = !status.open && (status.opens ?? item.needs);
  return (
    <li className="py-1">
      <button type="button" onClick={onToggle} aria-expanded={open} className="pressable flex min-h-[48px] w-full items-center gap-3 rounded-md py-1.5 text-left">
        <Seal glyph={item.glyph} tone={open ? "vermilion" : "ink"} size={34} />
        <span className="min-w-0 flex-1 font-heading text-[15px] font-bold leading-snug text-ink">{item.title}</span>
        {!status.open ? (
          <Tag>Later</Tag>
        ) : status.tried === false ? (
          <Tag tone="gold">Try it</Tag>
        ) : status.tried ? (
          <Check role="img" aria-label="Tried" className="h-4 w-4 shrink-0 text-jade" />
        ) : null}
        <ChevronDown aria-hidden className={cx("h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <SmoothCollapse open={open}>
        <div className="space-y-2 pb-3 pl-[46px] pr-1">
          <p className="text-[13px] leading-relaxed text-ink-2">{rich(item.what)}</p>
          {item.how && (
            <ul className="space-y-1">
              {item.how.map((h) => (
                <li key={h} className="relative pl-3.5 text-[13px] leading-relaxed text-ink-2">
                  <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full bg-vermilion/70" />
                  {rich(h)}
                </li>
              ))}
            </ul>
          )}
          {needs ? <p className="text-[12px] font-semibold text-ink-3">Needs · {needs}</p> : null}
          {status.open && status.go && (
            <Button variant="gold" size="sm" onClick={() => onGo(status.go!)}>
              {status.go.label}
              {status.waits ? ` · ${status.waits}` : ""}
            </Button>
          )}
        </div>
      </SmoothCollapse>
    </li>
  );
};

type Show = "all" | "untried";

const Body: React.FC<{ game: GameState; onGo: (go: NewsGo) => void }> = ({ game, onGo }) => {
  const [show, setShow] = useState<Show>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  // Read as the window opens: a list you are reading does not change under your eyes with the game's ticks.
  const status = useMemo(() => {
    const now = Date.now();
    return new Map(WHATS_NEW.flatMap((u) => u.items.map((x) => [x.id, newsStatus(game, x, now)] as const)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fresh = (x: NewsItem) => status.get(x.id)!.open && status.get(x.id)!.tried === false;
  const untried = WHATS_NEW.reduce((n, u) => n + u.items.filter(fresh).length, 0);
  const updates = WHATS_NEW.map((u) => ({ ...u, items: show === "untried" ? u.items.filter(fresh) : u.items })).filter((u) => u.items.length > 0);
  return (
    <div className="space-y-4">
      {untried > 0 && (
        <FilterChips<Show>
          label="Which to show"
          value={show}
          onChange={setShow}
          options={[
            { id: "all", label: "All" },
            { id: "untried", label: "Not tried yet", count: untried },
          ]}
        />
      )}
      {updates.map((u) => (
        <section key={u.id}>
          <ScrollHeader title={u.title} meta={u.date} level={4} />
          <ul className="divide-y divide-[color:var(--hairline)]">
            {u.items.map((x) => (
              <NewsRow key={x.id} item={x} status={status.get(x.id)!} open={openId === x.id} onToggle={() => setOpenId((c) => (c === x.id ? null : x.id))} onGo={onGo} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

/** What each update added, how to begin it, and a button that takes you there (Settings and the Menu). */
const WhatsNewSheetView: React.FC<{ open: boolean; game: GameState; onClose: () => void }> = ({ open, game, onClose }) => {
  const nav = useContext(GameNavContext);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (open && getPref("newsSeen") !== NEWS_LATEST) setPref("newsSeen", NEWS_LATEST);
  }, [open]);
  const go = (to: NewsGo) => {
    close.current();
    if (to.kind === "jump") nav?.jump(to.tab, to.sub);
    else if (to.kind === "visit") openVisit(to.id);
    else if (to.kind === "table") openGameTable(to.id);
    else openUndertaking(to.id, "work");
  };
  return (
    <ParchmentDialog open={open} onClose={onClose} title="What’s new" closeLabel="Close What’s new" leading={<Seal glyph="新" tone="vermilion" size={30} />}>
      <Body game={game} onGo={go} />
    </ParchmentDialog>
  );
};

/** Closed, it skips the game's ticks. */
export const WhatsNewSheet = React.memo(WhatsNewSheetView, (a, b) => !a.open && !b.open);
