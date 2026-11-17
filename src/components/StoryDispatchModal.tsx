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

          <div className="space-y-2">
            {dispatch.choices.map((ch, idx) => {
              const toneClass =
                ch.type === "right"
                  ? "text-[#1b7a58]"
                  : ch.type === "demon"
                  ? "text-[#9e2433]"
                  : "text-[#a46a10]";

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onResolve(dispatch.id, idx)}
                  className="btn-amber-sheen min-h-[44px] w-full rounded-xl border border-[#d5c7ad] bg-[#f4ede0] px-4 py-2.5 text-left text-xs transition-colors hover:border-[#a46a10] hover:bg-[#faf5ea]"
                >
                  <span className={`font-semibold ${toneClass}`}>{ch.tag}</span>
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
