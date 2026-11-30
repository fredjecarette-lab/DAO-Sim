// Starting something that runs on its own (a gathering action, a craft order): bring its scene into view
// (playtest: you tap Start far down the list and never see the work begin). The work block near the top of the
// page carries `data-work-top`.
//
// Playtest, Nov 2026: "some crafting pages still don't scroll all the way to the top". The page can be the window
// (Sect halls) or a sheet that scrolls on its own (a skill opened from Character › Life), and the old jump only
// moved the window and stopped at the block. Now it moves whichever one scrolls, and when the work block sits in
// the page's first screen (under the building and the level) it goes all the way to the top.
function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let p = el?.parentElement ?? null; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
  }
  return null;
}

export function scrollToWork(): void {
  if (typeof window === "undefined") return;
  // Two frames: the new job's scene renders first.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>("[data-work-top]");
      if (!el) return;
      const box = scrollParent(el);
      const r = el.getBoundingClientRect();
      const top = box ? box.getBoundingClientRect().top : document.querySelector("[data-app-topbar]")?.getBoundingClientRect().bottom ?? 72;
      const scrolled = box ? box.scrollTop : window.scrollY;
      const viewH = box ? box.clientHeight : window.innerHeight;
      // Where the block sits in the page, and where to go: the very top when it is in the first screen.
      const blockAt = scrolled + r.top - top;
      const target = blockAt < viewH * 0.6 ? 0 : Math.max(0, blockAt - 12);
      if (scrolled <= target + 4) return; // already there (or the block is still below: nothing to bring up)
      // A jump, not a smooth scroll: a long smooth scroll while the new scene starts animating stuttered (playtest).
      if (box) box.scrollTo({ top: target, behavior: "auto" });
      else window.scrollTo({ top: target, behavior: "auto" });
    })
  );
}
