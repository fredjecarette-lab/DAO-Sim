import { Capacitor } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import React, { useRef, useState } from "react";
import { Copy, Check, Upload, RotateCcw, Download } from "lucide-react";
import { Button, FoldToggle, InkIcon, ScrollHeader, Seal, SmoothCollapse, cx } from "./ui";
import { Toggle } from "./ui/Toggle";
import { haptic } from "../utils/haptics";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { NewsDot } from "./WhatsNewSheet";
import { lastSaveExport, markSaveExported } from "../data/gameData";
import { setPref, usePref } from "../game/prefs";
import { FreeTalkError, requestFreeTalk } from "../ai/freeTalk";
import { lastUsedModel } from "../ai/models";

declare const __APP_VERSION__: string;
/** The installed build ("1.0.104"; "dev" outside the APK build). */
const APP_VERSION = typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "dev";
import { TEXT_SCALES, readTextScale, saveTextScale, type TextScaleId } from "../utils/textScale";
import { THEMES, readTheme, saveTheme, type ThemeId } from "../utils/theme";
import { UI_STYLES, readUiStyle, saveUiStyle, type UiStyleId } from "../utils/uiStyle";

interface SettingsModalProps {
  isOpen: boolean;
  serializedSave: string;
  onClose: () => void;
  onImportSave: (rawJson: string) => { ok: boolean; error?: string };
  onResetSave: () => void;
  onOpenNews: () => void;
  /** Sound effects (the same switch as in the Menu). */
  muted?: boolean;
  onToggleSound?: () => void;
}

/** An on/off row (sound, choice effects). */
// A setting's switch: the one ui Toggle, in a bordered row like the other settings.
const SwitchRow: React.FC<{ on: boolean; onToggle: () => void; title: string; sub: string }> = ({ on, onToggle, title, sub }) => (
  <Toggle
    on={on}
    onChange={() => onToggle()}
    label={title}
    sub={sub}
    className="w-full rounded-md border border-ink/15 bg-paper-4/70 px-3 py-2"
  />
);

const SettingsModalView: React.FC<SettingsModalProps> = ({
  isOpen,
  serializedSave,
  onClose,
  onImportSave,
  onResetSave,
  onOpenNews,
  muted,
  onToggleSound,
}) => {
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const showChoiceEffects = usePref("showChoiceEffects");
  const loreLinks = usePref("loreLinks");
  // The same pref as the Menu's Vibration switch.
  const noVibration = Boolean(usePref("noVibration"));
  const fileRef = useRef<HTMLInputElement>(null);
  const [textScale, setTextScale] = useState<TextScaleId>(readTextScale);
  const [theme, setTheme] = useState<ThemeId>(readTheme);
  const [uiStyle, setUiStyle] = useState<UiStyleId>(readUiStyle);
  const geminiKey = usePref("geminiKey");
  const geminiModel = usePref("geminiModel");
  const [showKey, setShowKey] = useState(false);
  const [keyTest, setKeyTest] = useState<{ state: "idle" | "testing" | "ok" | "err"; msg?: string }>({ state: "idle" });
  const testKey = async () => {
    setKeyTest({ state: "testing" });
    try {
      await requestFreeTalk({
        systemInstruction: "Answer as JSON with reply, thought and suggestions.",
        contents: "Say hello in five words.",
      });
      setKeyTest({ state: "ok", msg: `Gemini answered (model ${lastUsedModel()}). Free talk is ready.` });
    } catch (err) {
      const detail = err instanceof FreeTalkError && err.detail ? ` Gemini said: “${err.detail}”` : "";
      setKeyTest({ state: "err", msg: `${err instanceof Error ? err.message : "Gemini didn't answer."}${detail}` });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(serializedSave);
      setCopied(true);
      setFeedback({ type: "ok", msg: "Save backup copied to clipboard." });
      markSaveExported();
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({
        type: "err",
        msg: "No clipboard access · copy from the box below.",
      });
    }
  };

  // Save file download/upload: survives a cleared browser. In the Android app a browser download goes nowhere (the
  // WebView drops it, yet said “downloaded”: owner, Dec 2026), so there the file is written to the app's cache and handed
  // to the share sheet: Gmail, Drive or Files take it as an attachment.
  const handleDownload = async () => {
    const name = `fated-dao-save-${new Date().toISOString().slice(0, 10)}.json`;
    if (Capacitor.isNativePlatform()) {
      try {
        const { uri } = await Filesystem.writeFile({ path: name, data: serializedSave, directory: Directory.Cache, encoding: Encoding.UTF8 });
        markSaveExported();
        await Share.share({ title: "Fated Dao save", dialogTitle: "Send your save", files: [uri] });
        setFeedback({ type: "ok", msg: "Save file ready to send." });
      } catch (err) {
        // Closing the share sheet without picking anything is not a failure.
        if (/cancel/i.test(String((err as Error)?.message ?? err))) return;
        setFeedback({ type: "err", msg: "Couldn't create the save file on this device." });
      }
      return;
    }
    try {
      const blob = new Blob([serializedSave], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setFeedback({ type: "ok", msg: "Save file downloaded." });
      markSaveExported();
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

  const close = () => {
    setConfirmReset(false);
    setFeedback(null);
    onClose();
  };

  return (
    <ParchmentDialog
      open={isOpen}
      onClose={close}
      title="Settings"
      leading={<Seal glyph="設" tone="ink" size={30} />}
      closeLabel="Close settings"
    >
      <button
        type="button"
        onClick={() => {
          close();
          onOpenNews();
        }}
        className="pressable mb-4 flex min-h-[48px] w-full items-center gap-3 rounded-md border border-ink/15 bg-paper-4/70 px-3 py-2 text-left"
      >
        <Seal glyph="新" tone="vermilion" size={30} />
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-semibold text-ink">What’s new</span>
          <span className="block text-[12px] text-ink-3">Each addition and how to begin it</span>
        </span>
        <NewsDot />
        <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
      </button>

      <section>
        <ScrollHeader title="Theme" level={4} />
        <div role="radiogroup" aria-label="Theme" className="mb-4 mt-2 grid grid-cols-3 gap-1.5">
          {THEMES.map((t) => {
            const on = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setTheme(t.id);
                  saveTheme(t.id);
                }}
                className={cx(
                  "pressable min-h-[40px] rounded-md border px-1 py-2 text-[13px] font-semibold",
                  on ? "border-gold bg-gold/15 text-ink" : "border-[var(--hairline)] bg-paper-2 text-ink-2"
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <ScrollHeader title="Interface" level={4} />
        <div role="radiogroup" aria-label="Interface" className="mb-4 mt-2 grid grid-cols-2 gap-1.5">
          {UI_STYLES.map((t) => {
            const on = uiStyle === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setUiStyle(t.id);
                  saveUiStyle(t.id);
                }}
                className={cx(
                  "pressable min-h-[40px] rounded-md border px-1 py-2 text-[13px] font-semibold",
                  on ? "border-gold bg-gold/15 text-ink" : "border-[var(--hairline)] bg-paper-2 text-ink-2"
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <ScrollHeader title="Text size" level={4} />
        <div role="radiogroup" aria-label="Text size" className="mt-2 grid grid-cols-4 gap-1.5">
          {TEXT_SCALES.map((t) => {
            const on = textScale === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setTextScale(t.id);
                  saveTextScale(t.id);
                }}
                className={cx(
                  "pressable min-h-[40px] rounded-md border px-1 py-2 font-semibold",
                  on ? "border-gold bg-gold/15 text-ink" : "border-[var(--hairline)] bg-paper-2 text-ink-2"
                )}
                style={{ fontSize: `${13 * t.scale}px` }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-4">
        <ScrollHeader title="Sound & conversations" level={4} />
        <div className="space-y-2">
          {onToggleSound && (
            <SwitchRow
              on={!muted}
              onToggle={onToggleSound}
              title={muted ? "Sound off" : "Sound on"}
              sub="Taps, rewards, breakthroughs"
            />
          )}
          <SwitchRow
            on={!noVibration}
            onToggle={() => {
              setPref("noVibration", !noVibration);
              // Turned on: one buzz, so you feel it is back.
              if (noVibration) window.setTimeout(() => haptic.rumble(), 60);
            }}
            title={noVibration ? "Vibration off" : "Vibration on"}
            sub="Taps, gains, strikes, breakthroughs"
          />
          <SwitchRow
            on={showChoiceEffects}
            onToggle={() => setPref("showChoiceEffects", !showChoiceEffects)}
            title="Show choice effects"
            sub="“+3 Affection” and such beside choices · off for pure roleplay"
          />
          <SwitchRow
            on={loreLinks !== false}
            onToggle={() => setPref("loreLinks", loreLinks === false)}
            title="Tap names for lore"
            sub="People, places and items in the story, books and talks"
          />
        </div>
      </section>

      <section className="mt-4">
        <ScrollHeader title="Free talk & Gemini" level={4} />
        <p className="mb-2 text-[11.5px] leading-snug text-ink-3">Free key · aistudio.google.com/apikey · kept on this device, never in your save</p>
        <div className="flex items-center gap-2">
          <input
            type={showKey ? "text" : "password"}
            value={geminiKey}
            onChange={(e) => {
              setPref("geminiKey", e.target.value.trim());
              setKeyTest({ state: "idle" });
            }}
            placeholder="Gemini API key"
            autoComplete="off"
            spellCheck={false}
            aria-label="Gemini API key"
            className="min-h-[44px] min-w-0 flex-1 rounded-md border border-ink/25 bg-paper-4 px-3 text-[14px] text-ink placeholder:text-ink-3 focus:border-gold focus:outline-none"
          />
          <Button variant="ghost" size="sm" onClick={() => setShowKey((v) => !v)}>
            {showKey ? "Hide" : "Show"}
          </Button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="text"
            value={geminiModel}
            onChange={(e) => {
              setPref("geminiModel", e.target.value.trim());
              setKeyTest({ state: "idle" });
            }}
            placeholder="Model (found automatically)"
            autoComplete="off"
            spellCheck={false}
            aria-label="Gemini model"
            className="min-h-[44px] min-w-0 flex-1 rounded-md border border-ink/25 bg-paper-4 px-3 text-[13px] text-ink placeholder:text-ink-3 focus:border-gold focus:outline-none"
          />
          <Button variant="jade" size="sm" disabled={!geminiKey || keyTest.state === "testing"} onClick={() => void testKey()}>
            {keyTest.state === "testing" ? "Testing…" : "Test"}
          </Button>
        </div>
        {keyTest.msg && (
          <p className={cx("mt-1.5 text-[12px] font-semibold", keyTest.state === "ok" ? "text-jade" : "text-vermilion")}>{keyTest.msg}</p>
        )}
      </section>

      <section className="mt-4">
        <ScrollHeader title="Save file" level={4} />
        <p className="mb-2 text-[11.5px] leading-snug text-ink-3">
          Saved on this device only · keep a copy elsewhere ·{" "}
          {(() => {
            const at = lastSaveExport();
            if (!at) return "no backup yet";
            const days = Math.floor((Date.now() - at) / 86_400_000);
            return days === 0 ? "last backup today" : `last backup ${days} day${days === 1 ? "" : "s"} ago`;
          })()}
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {/* One look for every save button: ghost, sentence case (the file picker opens from a ghost button). */}
          <Button variant="ghost" size="sm" onClick={handleDownload} icon={<Download className="h-4 w-4" />}>
            {Capacitor.isNativePlatform() ? "Send file" : "Download"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => fileRef.current?.click()} icon={<Upload className="h-4 w-4" />}>
            Load file
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json,text/plain"
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </section>

      <SmoothCollapse open={Boolean(feedback)}>
        {feedback && (
          <p
            role="status"
            className={cx(
              "mt-2.5 border-l-[3px] py-1 pl-2.5 text-[12.5px] font-semibold",
              feedback.type === "ok" ? "border-jade text-jade" : "border-vermilion text-vermilion"
            )}
          >
            {feedback.msg}
          </p>
        )}
      </SmoothCollapse>

      <details className="group mt-3 border-y border-[color:var(--hairline)]">
        <summary className="pressable flex min-h-[48px] cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
          Copy or paste save text
          <FoldToggle size="sm" />
        </summary>
        <div className="space-y-2.5 pb-3">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-ink-2">Export backup</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                icon={copied ? <Check className="h-4 w-4 text-jade" /> : <Copy className="h-4 w-4" />}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <textarea
              readOnly
              value={serializedSave}
              rows={2}
              onClick={(e) => e.currentTarget.select()}
              aria-label="Save backup text"
              className="w-full resize-none rounded-md border border-ink/20 bg-paper-4 p-2 text-[11px] tabular-nums text-ink-3 outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="import-save-box" className="mb-1 block text-[12px] font-semibold text-ink-2">
              Restore from backup
            </label>
            <textarea
              id="import-save-box"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              rows={2}
              placeholder="Paste exported save text here…"
              className="w-full resize-none rounded-md border border-ink/20 bg-paper-4 p-2 text-[11px] text-ink outline-none placeholder:text-ink-3 focus:border-gold"
            />
            <Button
              variant="ghost"
              size="sm"
              block
              className="mt-1.5"
              disabled={!importText.trim()}
              onClick={handleImport}
              icon={<Upload className="h-4 w-4" />}
            >
              Load backup
            </Button>
          </div>
        </div>
      </details>


      <section className="mt-4">
        <ScrollHeader title="Danger" level={4} />
        <SmoothCollapse open={confirmReset}>
          <div>
            <p className="mb-2 text-[12.5px] font-semibold text-vermilion">
              This wipes every realm, building and companion. Are you sure?
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleReset} icon={<RotateCcw className="h-4 w-4" />}>
                Confirm reset
              </Button>
            </div>
          </div>
        </SmoothCollapse>
        <SmoothCollapse open={!confirmReset}>
          <button
            type="button"
            onClick={handleReset}
            className="pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border-[1.5px] border-vermilion/50 px-3 text-[13px] font-bold text-vermilion hover:bg-vermilion/5"
          >
            <RotateCcw className="h-4 w-4" />
            Reset progress
          </button>
        </SmoothCollapse>
      </section>
      <p className="mt-4 text-center text-[11.5px] tabular-nums text-ink-3">Fated Dao {APP_VERSION}</p>
    </ParchmentDialog>
  );
};

/** Closed, it skips the game's ticks (App re-renders every tick; like utils/closedSheet.ts › skipWhileClosed). */
export const SettingsModal = React.memo(SettingsModalView, (prev, next) => !prev.isOpen && !next.isOpen);
