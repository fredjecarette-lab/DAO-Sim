// Starting something that runs on its own (a gathering action, a craft order): bring its scene into view
// (playtest: you tap Start far down the list and never see the work begin). The work block at the top of the
// page carries `data-work-top`; the page only moves when that block is out of sight above.
export function scrollToWork(): void {
  if (typeof window === "undefined") return;
  // Two frames: the new job's scene renders first.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = document.querySelector("[data-work-top]");
      const bar = document.querySelector("[data-app-topbar]")?.getBoundingClientRect().bottom ?? 72;
      const r = el?.getBoundingClientRect();
      if (!r || r.top >= bar - 4) return; // already in view
      // A jump, not a smooth scroll: a long smooth scroll while the new scene starts animating stuttered
      // (playtest). The work block sits at the top of the page, so the jump lands right on it.
      window.scrollTo({ top: Math.max(0, window.scrollY + r.top - bar - 12), behavior: "auto" });
    })
  );
}
