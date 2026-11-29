// A first-time feature card: one short, in-world explanation the first time a system matters.

import React from "react";
import type { Discovery } from "../../data/discoveries";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, Seal } from "../ui";

export const DiscoveryCard: React.FC<{
  discovery: Discovery | null;
  onClose: () => void;
  onGo: (d: Discovery) => void;
}> = ({ discovery, onClose, onGo }) => (
  <ParchmentDialog
    open={Boolean(discovery)}
    onClose={onClose}
    placement="center"
    closeLabel="Got it"
    title={discovery?.title ?? ""}
    subtitle="Something new"
    leading={discovery ? <Seal glyph={discovery.glyph} tone={discovery.tone} size={36} stamp="moment" /> : undefined}
    footer={
      discovery && (
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="ghost" onClick={onClose}>
            Got it
          </Button>
          {discovery.cta ? (
            <Button variant="gold" fx="shimmer" onClick={() => onGo(discovery)}>
              {discovery.cta.label}
            </Button>
          ) : (
            <span />
          )}
        </div>
      )
    }
  >
    {discovery && (
      <div className="space-y-3 py-1">
        <p className="border-l-2 border-gold/60 pl-3 text-[13.5px] italic leading-relaxed text-ink-2">{discovery.quote}</p>
        <p className="text-[13.5px] leading-relaxed text-ink-2">{discovery.body}</p>
      </div>
    )}
  </ParchmentDialog>
);
