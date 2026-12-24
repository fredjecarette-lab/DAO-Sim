import { useEffect, useState } from "react";
import { autoCardMustWait, claimCardTurn } from "../utils/windowNav";

/** For a card that opens by itself: true once it is this card's turn (no window open, and a breath since the last one
 *  closed: utils/windowNav › cardMustWait), and stays true for the same key until the key changes or clears. */
export function useCardTurn(key: string | number | null | undefined): boolean {
  const [granted, setGranted] = useState<string | number | null>(null);
  useEffect(() => {
    if (key == null || granted === key) return;
    let t = 0;
    const check = () => {
      if (autoCardMustWait()) t = window.setTimeout(check, 1500);
      else {
        claimCardTurn();
        setGranted(key);
      }
    };
    check();
    return () => window.clearTimeout(t);
  }, [key, granted]);
  return key != null && granted === key;
}
