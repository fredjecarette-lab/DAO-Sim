import React, { createContext, useContext, useMemo } from "react";
import { loreSegments, type Glossary } from "../../game/glossary";
import { openLore } from "../../utils/loreInfo";
import { openItemInfo } from "../../utils/itemInfo";
import { usePref } from "../../game/prefs";

/**
 * Names you can tap (the glossary, game/glossary.ts). App provides the glossary; a story surface opts in with
 * `<LoreScope>` (the main story, the books, maiden windows, talks), so flavour text elsewhere stays plain.
 * sceneText (SceneText.tsx) runs its words through `<LoreLinked>`; inside a scope, each name is linked at its first
 * mention in a passage.
 */
export const GlossaryContext = createContext<Glossary | null>(null);

interface Scope {
  on: boolean;
  skip?: ReadonlySet<string>;
}
const ScopeContext = createContext<Scope>({ on: false });

/** Names in here are taps. `skip`: entries never linked here (the companion whose book or talk it is: “c:<id>”). */
export const LoreScope: React.FC<{ skip?: string[]; children: React.ReactNode }> = ({ skip, children }) => {
  const key = skip?.join(",") ?? "";
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const value = useMemo<Scope>(() => ({ on: true, skip: skip?.length ? new Set(skip) : undefined }), [key]);
  return <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>;
};

/** The id of a companion's own entry, for `skip`. */
export const companionLoreId = (id: string) => `c:${id}`;

/** `before`: the passage's text ahead of this part; names already met there are not linked again. */
export const LoreLinked: React.FC<{ text: string; before?: string }> = ({ text, before }) => {
  const g = useContext(GlossaryContext);
  const scope = useContext(ScopeContext);
  const enabled = usePref("loreLinks") !== false;
  const segs = useMemo(() => {
    if (!g || !scope.on || !enabled) return [text];
    const seen = new Set<string>();
    if (before) loreSegments(before, g, scope.skip, seen);
    return loreSegments(text, g, scope.skip, seen);
  }, [g, scope, enabled, text, before]);
  if (segs.length === 1 && typeof segs[0] === "string") return <>{segs[0]}</>;
  return (
    <>
      {segs.map((s, i) =>
        typeof s === "string" ? (
          <React.Fragment key={i}>{s}</React.Fragment>
        ) : (
          // A span, not a button: names sit inside notes that are themselves buttons.
          <span
            key={i}
            role="button"
            tabIndex={0}
            className="lore-link"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              const it = g?.entries.get(s.id)?.item;
              if (it) openItemInfo(it.kind, it.key);
              else openLore(s.id);
            }}
            onKeyDown={(e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.stopPropagation();
              e.preventDefault();
              (e.currentTarget as HTMLElement).click();
            }}
          >
            {s.text}
          </span>
        )
      )}
    </>
  );
};
