import React from "react";
import { Button } from "./Button";
import { InkIcon } from "./InkIcons";
import { cx } from "./cx";

/**
 * The one back link for pages inside a tab ("‹ Sect", "‹ All skills"): plain vermilion text (gold in Sleek, .btn-quiet) on its own row
 * above the page's first card, so hall, skill and place pages all go back the same way.
 */
export const BackLink: React.FC<{
  label: React.ReactNode;
  onClick: () => void;
  className?: string;
  "aria-label"?: string;
  "data-tutorial"?: string;
}> = ({ label, onClick, className, ...rest }) => (
  <div className={cx("flex items-center", className)}>
    <Button
      variant="quiet"
      size="sm"
      onClick={onClick}
      icon={<InkIcon name="back" size={16} />}
      className="-ml-1"
      aria-label={rest["aria-label"]}
      data-tutorial={rest["data-tutorial"]}
    >
      {label}
    </Button>
  </div>
);
