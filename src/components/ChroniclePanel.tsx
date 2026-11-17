import React from "react";

interface ChroniclePanelProps {
  logs: string[];
}

export const ChroniclePanel: React.FC<ChroniclePanelProps> = ({ logs }) => {
  return (
    <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-2">
        <h3
          className="text-base font-semibold text-[#a46a10]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Dao Chronicle
        </h3>
        <span className="font-mono text-xs tabular-nums text-[#736654]">
          {logs.length} entries
        </span>
      </div>

      <div className="dao-scroll mt-3 max-h-[280px] divide-y divide-[#e4dac4] overflow-y-auto pr-1 text-xs leading-relaxed lg:max-h-[460px]">
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={`py-2.5 first:pt-0 last:pb-0 ${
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
