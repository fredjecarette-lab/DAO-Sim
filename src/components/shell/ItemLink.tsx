// An item named inside a line of text (a cost, a requirement): tap it for the item's sheet, on where to get it
// (owner, Dec 2026: “if we mention something needed, it can be clicked and tell me where to procure it”).
// A span, not a button, so it can sit inside a row that is itself a button.
import React from "react";
import { showWhereToFind, type SourceKind } from "../../data/itemSources";
import { cx } from "../ui";

export const ItemLink: React.FC<{
  kind: SourceKind | string;
  itemKey: string;
  children: React.ReactNode;
  className?: string;
  /** Drawn as a chip by the caller: no dotted underline. */
  chip?: boolean;
}> = ({ kind, itemKey, children, className, chip }) => {
  const open = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    showWhereToFind(kind as SourceKind, itemKey);
  };
  return (
    <span
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open(e)}
      className={cx("tap-40 cursor-pointer", !chip && "underline decoration-dotted underline-offset-2", className)}
    >
      {children}
    </span>
  );
};
