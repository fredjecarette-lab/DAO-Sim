import React, { useEffect, useRef } from "react";
import { registerPageBack } from "../../utils/pageBack";
import { Button } from "./Button";
import { InkIcon } from "./InkIcons";
import { cx } from "./cx";

/**
 * The one back link for pages inside a tab ("‹ Sect", "‹ All skills"): plain vermilion text (gold in Sleek, .btn-quiet) on its own row
 * above the page's first card, so hall, skill and place pages all go back the same way. Android's back button takes it
 * too (utils/pageBack.ts).
 */
export const BackLink: React.FC<{
  label: React.ReactNode;
  onClick: () => void;
  className?: string;
  "aria-label"?: string;
}> = ({ label, onClick, className, ...rest }) => {
  const ref = useRef<HTMLDivElement>(null);
  const click = useRef(onClick);
  click.current = onClick;
  useEffect(() => registerPageBack({ el: () => ref.current, back: () => click.current() }), []);
  return (
    <div ref={ref} className={cx("flex items-center", className)}>
      <Button
        variant="quiet"
        size="sm"
        onClick={onClick}
        icon={<InkIcon name="back" size={16} />}
        className="-ml-1"
        aria-label={rest["aria-label"]}
      >
        {label}
      </Button>
    </div>
  );
};
