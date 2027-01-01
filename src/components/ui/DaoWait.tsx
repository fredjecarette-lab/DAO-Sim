import React from "react";
import { cx } from "./cx";

/**
 * The mark that turns whenever the game waits (the start, someone thinking over what you wrote, a book being fetched):
 * a jade ring of clouds, the Dao on a cinnabar seal, a pearl running in the groove between. Carved in 3D like the game
 * table's pieces (scripts/table-art/wait.py → public/boot). The same layers stand in index.html's first screen, and the
 * styles (.dao-wait) live there too, so it already turns before the app has loaded. Transforms only.
 */
export const DaoWait: React.FC<{ size?: number; className?: string; style?: React.CSSProperties }> = ({ size = 28, className, style }) => (
  <span aria-hidden="true" className={cx("dao-wait shrink-0", size < 48 && "dw-small", className)} style={{ width: size, height: size, ...style }}>
    <img className="dw-ring" src="/boot/ring.webp" alt="" />
    <img src="/boot/light.webp" alt="" />
    <span className="dw-run">
      <img src="/boot/trail.webp" alt="" />
      <img className="dw-pearl" src="/boot/pearl.webp" alt="" />
    </span>
    <img src="/boot/seal.webp" alt="" />
  </span>
);
