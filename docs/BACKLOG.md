# Backlog (ideas to pick up later)

- **One path for commission delivery.** “Deliver all” runs `deliverCommission` (game/commissions.ts); a single
  delivery still runs its own copy of the same rules in `handleAdvanceCompanionBondQuest` (App.tsx). They agree
  today (checked line by line, Dec 2026); have the single handler call `deliverCommission` so they cannot drift.

(The Sovereign's Wardrobe, 20 outfits × 5 stances, shipped: `WARDROBE_OUTFITS`, art in `src/art/gemini/hero/`.)
