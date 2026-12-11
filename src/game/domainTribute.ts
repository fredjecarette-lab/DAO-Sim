// Domain tribute (Reap): a won realm's gift, gathered a few times a day.
// It was every 90 s and gave ~36 min of idle Qi each time (audit, Dec 2026), which let a player skip whole realms.

/** Hours between tributes from one domain, before the Dao Tree's Vassalage ranks. */
export const DOMAIN_TRIBUTE_HOURS = 4;
/** Shortest wait, whatever the Dao Tree gives. */
export const DOMAIN_TRIBUTE_MIN_HOURS = 2.5;
/** Qi share of each tribute, as a fraction of max Qi (capped by idle Qi in qiFromPct): ~5 min of idle Qi. */
export const DOMAIN_TRIBUTE_QI_PCT = 0.04;

/** Wait after reaping, in ms; `reductionSec` is the Dao Tree's `domainCooldownReductionSec`. */
export function domainTributeCooldownMs(reductionSec: number): number {
  const base = DOMAIN_TRIBUTE_HOURS * 3600;
  const min = DOMAIN_TRIBUTE_MIN_HOURS * 3600;
  return Math.max(min, base - Math.max(0, reductionSec)) * 1000;
}

