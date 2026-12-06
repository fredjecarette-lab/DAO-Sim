// Sleek interface (utils/uiStyle.ts): flavour text in a card shows two lines (sleek.css); a tap opens it in full,
// another folds it again. One listener for the whole page.
export function installSleekFolds(): void {
  if (typeof document === "undefined") return;
  document.addEventListener("click", (e) => {
    if (document.documentElement.dataset.ui !== "sleek") return;
    const p = (e.target as Element | null)?.closest?.("main .ui-panel p.italic");
    if (!(p instanceof HTMLElement)) return;
    // Only text that is actually cut (or was opened) toggles; a short line stays as it is.
    if (!p.classList.contains("sleek-open") && p.scrollHeight <= p.clientHeight + 1) return;
    p.classList.toggle("sleek-open");
  });
}
