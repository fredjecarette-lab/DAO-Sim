import { useEffect, useState } from "react";

/** True while `open`, and for `ms` after it shuts: keeps a window mounted long enough to play its exit
 *  (a window mounted as `{open && <X/>}` vanished on the first frame instead of sliding away). */
export function useLinger(open: boolean, ms = 420): boolean {
  const [stay, setStay] = useState(open);
  useEffect(() => {
    if (open) {
      setStay(true);
      return;
    }
    const t = window.setTimeout(() => setStay(false), ms);
    return () => window.clearTimeout(t);
  }, [open, ms]);
  return open || stay;
}
