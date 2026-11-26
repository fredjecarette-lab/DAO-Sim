import React from "react";
import { Panel, ScrollHeader } from "./ui";

interface ChroniclePanelProps {
  logs: string[];
}

/** The Sect Annals (event log), shown in the Journal. Newest entry first. Not the story Chronicle (story/Chronicle.tsx). */
export const ChroniclePanel: React.FC<ChroniclePanelProps> = ({ logs }) => (
  <Panel>
    <ScrollHeader title="Sect Annals" meta={`${logs.length} entries`} />
    <ol className="divide-y divide-[color:var(--hairline)] text-[12.5px] leading-relaxed">
      {logs.map((entry, idx) => (
        <li key={idx} className={`py-2.5 first:pt-0 last:pb-0 ${idx === 0 ? "font-semibold text-ink" : "text-ink-2"}`}>
          {entry}
        </li>
      ))}
    </ol>
  </Panel>
);
