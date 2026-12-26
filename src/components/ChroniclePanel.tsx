import React from "react";
import { Panel, ScrollHeader } from "./ui";

interface ChroniclePanelProps {
  logs: string[];
}

const LEVEL = /^(Day \d+: )?(.+?) reached Lv\.(\d+)!?/;

/** A run of level-ups reads as one line per skill, its newest level (audit, Dec 2026: a late log was 30 lines of
 *  "reached Lv.12!"); the exclamation marks and "(Focused)" go. */
export function tidyLog(logs: string[]): string[] {
  const out: string[] = [];
  let runSkills: Set<string> | null = null;
  for (const raw of logs) {
    const entry = raw.replace(/\s*\(Focused\)/g, "").replace(/!(?=\s|$)/g, "");
    const m = raw.match(LEVEL);
    if (m) {
      runSkills ??= new Set();
      // Newest first: the first line of a skill in the run holds its highest level; older ones in the run drop.
      if (runSkills.has(m[2])) continue;
      runSkills.add(m[2]);
    } else runSkills = null;
    out.push(entry);
  }
  return out;
}

/** The sect log (events), shown in the Journal. Newest entry first. Not the story Chronicle (story/Chronicle.tsx). */
export const ChroniclePanel: React.FC<ChroniclePanelProps> = ({ logs }) => {
  const lines = tidyLog(logs);
  return (
    <Panel>
      <ScrollHeader title="Sect log" meta={`${lines.length}`} />
      <ol className="divide-y divide-[color:var(--hairline)] text-[12.5px] leading-relaxed">
        {lines.map((entry, idx) => (
          <li key={idx} className={`py-2.5 first:pt-0 last:pb-0 ${idx === 0 ? "font-semibold text-ink" : "text-ink-2"}`}>
            {entry}
          </li>
        ))}
      </ol>
    </Panel>
  );
};
