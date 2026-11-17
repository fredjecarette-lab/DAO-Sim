import React from "react";
import { ScrollText, X } from "lucide-react";
import { Companion, StoryDispatchEvent } from "../types/game";
import { DaoImg } from "./DaoImg";

interface StoryDispatchModalProps {
  dispatch: StoryDispatchEvent | null;
  companions: Companion[];
  onResolve: (dispatchId: string, choiceIndex: number) => void;
  onDefer: () => void;
}

export const StoryDispatchModal: React.FC<StoryDispatchModalProps> = ({
  dispatch,
  companions,
  onResolve,
  onDefer,
}) => {
  if (!dispatch) return null;

  const speaker = dispatch.speakerId
    ? companions.find((c) => c.id === dispatch.speakerId)
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={dispatch.title}
    >
      <div className="anim-scroll-unroll w-full max-w-lg overflow-hidden rounded-2xl border border-[#c9b99c] bg-[#faf5ea] shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#e4dac4] bg-[#f1e9d7] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            {speaker ? (
              <DaoImg
                src={speaker.portraitUrl}
                alt={speaker.name}
                className="h-12 w-12 shrink-0 rounded-xl border border-[#a46a10] object-cover object-top"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c8b5e3] bg-[#efe9f7] text-[#593b8b]">
                <ScrollText className="h-5 w-5" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#593b8b]">
                {dispatch.subtitle}
              </p>
              <h3
                className="truncate text-base font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {dispatch.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onDefer}
            aria-label="Save dispatch for later"
            className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#5c5243] hover:bg-[#e7dcc4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-[#2e2720]">{dispatch.text}</p>

          <div className="space-y-2 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#a46a10]">
              Choose Your Sovereign Decree:
            </p>
            {dispatch.choices.map((ch, idx) => {
              const toneClass =
                ch.type === "right"
                  ? "text-[#145c42]"
                  : ch.type === "demon"
                  ? "text-[#851c29]"
                  : "text-[#7c4d08]";
              const sealCls =
                ch.type === "right"
                  ? "border-[#1b7a58]/50 bg-[#e4f2eb] text-[#145c42]"
                  : ch.type === "demon"
                  ? "border-[#9e2433]/50 bg-[#fae9ec] text-[#851c29]"
                  : "border-[#a46a10]/50 bg-[#f9efdc] text-[#7c4d08]";

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onResolve(dispatch.id, idx)}
                  className="dao-dialogue-choice group flex min-h-[46px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold ${sealCls}`}
                    >
                      {idx + 1}
                    </span>
                    <span className={`font-semibold leading-snug ${toneClass}`}>
                      {ch.tag}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm font-bold text-[#a46a10] transition-transform group-hover:translate-x-0.5">
                    ▸
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end border-t border-[#e4dac4] pt-2.5">
            <button
              type="button"
              onClick={onDefer}
              className="text-xs font-medium text-[#5c5243] hover:text-[#221d18]"
            >
              Hold in Story Inbox for later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
