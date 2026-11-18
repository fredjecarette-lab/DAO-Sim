import React from "react";

interface ChroniclePanelProps {
  logs: string[];
}

export const ChroniclePanel: React.FC<ChroniclePanelProps> = ({ logs }) => {
  return (
    <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3 border-b border-[#9b8056]/25 pb-3">
        <h3
          className="text-base font-semibold text-[#9c610b]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Dao Chronicle
        </h3>
        <span className="font-mono text-xs tabular-nums text-[#736654]">
          {logs.length} entries
        </span>
      </div>

      <div className="dao-scroll mt-4 max-h-[280px] divide-y divide-[#9b8056]/20 overflow-y-auto pr-1.5 text-xs leading-relaxed lg:max-h-[460px]">
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={`py-3 first:pt-0 last:pb-0 ${
              idx === 0 ? "font-medium text-[#221d18]" : "text-[#5c5243]"
            }`}
          >
            {entry}
          </div>
        ))}
      </div>
    </section>
  );
};
