import React, { useContext, useEffect, useState } from "react";
import { GlossaryContext } from "../ui/LoreText";
import { KIND_LABEL } from "../../game/glossary";
import { listenLore } from "../../utils/loreInfo";
import { personalize } from "../../game/playerName";
import { sceneOpen } from "../character/ItemInfoSheet";
import { DaoImg } from "../DaoImg";
import { Sheet } from "../ui";

/** A name's glossary entry (game/glossary.ts): its painting and its lore. Opened by a tapped name (ui/LoreText.tsx). */
export const LoreSheet: React.FC = () => {
  const g = useContext(GlossaryContext);
  const [id, setId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [overScene, setOverScene] = useState(false);
  useEffect(
    () =>
      listenLore((next) => {
        setId(next);
        setOverScene(sceneOpen());
        setOpen(true);
      }),
    []
  );
  const e = id ? g?.entries.get(id) : undefined;
  // Every field may carry {name} and the like; a lower-case story term (“villain of Cloudpeak”) heads its card capitalised.
  const name = e ? personalize(e.name).replace(/^\p{Ll}/u, (c) => c.toUpperCase()) : "";
  const title = e?.title ? personalize(e.title) : "";
  return (
    <Sheet
      open={open && Boolean(e)}
      onClose={() => setOpen(false)}
      overScene={overScene}
      title={name}
      subtitle={e ? [KIND_LABEL[e.kind], title].filter(Boolean).join(" · ") : undefined}
    >
      {e && (
        <div className="space-y-3 pb-2">
          {e.art &&
            (e.tall ? (
              <DaoImg src={e.art} alt={name} className="mx-auto block h-[min(44vh,340px)] w-auto max-w-full rounded-lg object-contain" />
            ) : (
              <DaoImg src={e.art} alt={name} className="block aspect-video w-full rounded-lg object-cover" />
            ))}
          {personalize(e.text)
            .split(/\n\n+/)
            .filter(Boolean)
            .map((p, i) => (
              <p key={i} className="whitespace-pre-line text-[14px] leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
        </div>
      )}
    </Sheet>
  );
};
