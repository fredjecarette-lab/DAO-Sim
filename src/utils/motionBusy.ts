// Something is sliding (a fold, a sheet, a page change). The game's once-a-second work and the save (about 900 KB of
// text) wait those few tenths of a second, so neither lands as a hitch in the middle of a glide (owner, Dec 2026: “I
// want very smooth looking animations”). Nothing is lost: the tick pays the real time since the last one.

let until = 0;

/** Keep the heavy background work away for the next `ms`. */
export function holdHeavyWork(ms: number) {
  // Never more than a second ahead, so a stuck caller cannot stop the clock.
  until = Math.max(until, performance.now() + Math.min(ms, 1000));
}

export const motionBusy = (): boolean => performance.now() < until;
