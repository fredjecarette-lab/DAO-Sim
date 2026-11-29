// "Where to find it": tap a missing ingredient (a NeedChip) and this sheet lists the gathering spots, creatures
// or hall that yield it, each with a way to go there (data/itemSources.ts). Mounted once in App.
import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { whereToFind, type SourceKind } from "../../data/itemSources";
import { useGameNav } from "./navContext";
import { ItemIcon, Sheet } from "../ui";

export const WhereToFindSheet: React.FC = () => {
  const nav = useGameNav();
  const [item, setItem] = useState<{ kind: SourceKind; key: string; name: string } | null>(null);
  useEffect(() => {
    const on = (e: Event) => setItem((e as CustomEvent<{ kind: SourceKind; key: string; name: string }>).detail);
    window.addEventListener("dao:where-to-find", on);
    return () => window.removeEventListener("dao:where-to-find", on);
  }, []);
  const sources = item ? whereToFind(item.kind, item.key) : [];
  return (
    <Sheet
      open={Boolean(item)}
      onClose={() => setItem(null)}
      title={item?.name ?? ""}
      subtitle="Where to find it"
      leading={item ? <ItemIcon kind={item.kind} itemKey={item.key} size={36} /> : undefined}
    >
      {sources.length === 0 ? (
        <p className="text-[13px] leading-relaxed text-ink-2">A rare find: it comes from story rewards, campaigns and secret realms.</p>
      ) : (
        <ul className="divide-y divide-[color:var(--hairline)]">
          {sources.map((s) => (
            <li key={s.text}>
              <button
                type="button"
                disabled={!s.tab || !nav}
                onClick={() => {
                  if (!s.tab || !nav) return;
                  setItem(null);
                  nav.jump(s.tab, s.sub);
                }}
                className="pressable flex min-h-[52px] w-full items-center gap-2 py-2 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] leading-snug text-ink">{s.text}</span>
                  {s.need && <span className="block text-[11.5px] text-ink-3">{s.need}</span>}
                </span>
                {s.tab && (
                  <span className="flex shrink-0 items-center text-[12px] font-semibold text-vermilion">
                    {s.cta ?? "Go"}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
};
