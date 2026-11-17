import React, { useState } from "react";
import { X, Copy, Check, Upload, RotateCcw, Download, GraduationCap } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  serializedSave: string;
  onClose: () => void;
  onImportSave: (rawJson: string) => { ok: boolean; error?: string };
  onResetSave: () => void;
  /** Restarts the interactive tutorial. */
  onReplayTutorial?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  serializedSave,
  onClose,
  onImportSave,
  onResetSave,
  onReplayTutorial,
}) => {
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(serializedSave);
      setCopied(true);
      setFeedback({ type: "ok", msg: "Save backup copied to clipboard." });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({
        type: "err",
        msg: "Clipboard permission unavailable. Copy the text directly from the box below.",
      });
    }
  };

  // Save file download/upload: works on phones (Files app / Downloads) and survives a cleared browser.
  const handleDownload = () => {
    try {
      const blob = new Blob([serializedSave], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `fated-dao-save-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setFeedback({ type: "ok", msg: "Save file downloaded. Keep it somewhere safe." });
    } catch {
      setFeedback({ type: "err", msg: "Couldn't create the save file on this device." });
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const result = onImportSave(text);
    setFeedback(
      result.ok
        ? { type: "ok", msg: "Cultivation progress restored from file." }
        : { type: "err", msg: result.error ?? "That file isn't a valid save." }
    );
  };

  const handleImport = () => {
    const result = onImportSave(importText);
    if (result.ok) {
      setImportText("");
      setFeedback({ type: "ok", msg: "Cultivation progress restored." });
    } else {
      setFeedback({ type: "err", msg: result.error ?? "Invalid save format." });
    }
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    onResetSave();
    setConfirmReset(false);
    setFeedback({ type: "ok", msg: "Progress reset to Mortal Body." });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="anim-scroll-unroll w-full max-w-md rounded-2xl border border-[#c9b99c] bg-[#faf5ea] p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-[#d5c7ad] pb-3">
          <h3
            id="settings-title"
            className="text-base font-semibold text-[#a46a10]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Dao Pavilion Settings
          </h3>
          <button
            type="button"
            onClick={() => {
              setConfirmReset(false);
              setFeedback(null);
              onClose();
            }}
            aria-label="Close settings"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243] hover:text-[#221d18]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#5c5243]">
          Your progress auto-saves in this browser, with an automatic backup copy. Clearing browser data or switching phones loses it, so download a save file now and then.
        </p>

        {feedback && (
          <div
            className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
              feedback.type === "ok"
                ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="mt-4 space-y-4">
          {/* Save file */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-2 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
            >
              <Download className="h-3.5 w-3.5" />
              Download save file
            </button>
            <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-2 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4]">
              <Upload className="h-3.5 w-3.5" />
              Load save file
              <input
                type="file"
                accept="application/json,.json,text/plain"
                className="hidden"
                onChange={(e) => {
                  handleFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          {/* Export */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#221d18]">
                Export Save Backup
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-amber-sheen flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-1.5 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#1b7a58]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy Save"}</span>
              </button>
            </div>
            <textarea
              readOnly
              value={serializedSave}
              rows={2}
              onClick={(e) => e.currentTarget.select()}
              className="w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] p-2.5 font-mono text-[11px] text-[#5c5243] focus:outline-none"
            />
          </div>

          {/* Import */}
          <div>
            <label
              htmlFor="import-save-box"
              className="mb-1.5 block text-xs font-semibold text-[#221d18]"
            >
              Restore from Backup
            </label>
            <textarea
              id="import-save-box"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              rows={2}
              placeholder="Paste exported save JSON here..."
              className="w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] p-2.5 font-mono text-[11px] text-[#221d18] placeholder-[#8c7d68] focus:border-[#1b7a58] focus:outline-none"
            />
            <button
              type="button"
              disabled={!importText.trim()}
              onClick={handleImport}
              className="btn-jade-sheen mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Load Backup</span>
            </button>
          </div>

          {onReplayTutorial && (
            <button
              type="button"
              onClick={onReplayTutorial}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1b7a58] bg-[#e4f2eb] px-4 py-2 text-xs font-semibold text-[#145c42] hover:bg-[#d4ebe0]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Replay Story Initiation</span>
            </button>
          )}

          {/* Reset */}
          <div className="border-t border-[#e4dac4] pt-3">
            <button
              type="button"
              onClick={handleReset}
              className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                confirmReset
                  ? "btn-martial-surge border-[#9e2433] bg-[#9e2433] text-[#fff5f7] hover:bg-[#801c28]"
                  : "btn-cinnabar-sheen border-[#9e2433] bg-[#9e2433] text-[#fff5f7] hover:bg-[#801c28]"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>
                {confirmReset
                  ? "Confirm Reset All Progress"
                  : "Reset Progress"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
