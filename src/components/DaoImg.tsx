import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * An upright painting (4:5, 3:4) cropped into a wider frame was cut at the heads (the walk-together card, Dec 2026):
 * held at the top instead of the middle. Only a cropped (cover) picture still centred is moved; one with a position
 * of its own keeps it. Read once when the picture arrives, never per frame.
 */
function keepHeads(el: HTMLImageElement): void {
  // Cheap checks first, so most pictures never force a layout read (one per picture cost a first companion page
  // 133 ms; perf audit, Dec 2026): not upright, or not a centred cover crop by its classes.
  const { naturalWidth: w, naturalHeight: h } = el;
  if (!w || h < w * 1.1) return;
  const cls = el.className;
  if (typeof cls === "string" && (!cls.includes("object-cover") || /object-\[|object-(top|bottom|left|right)/.test(cls))) return;
  const { clientWidth: bw, clientHeight: bh } = el;
  if (!bw || !bh) return;
  if (bh / bw > (h / w) * 0.85) return; // the frame is about as upright as the picture: little is cut
  const cs = getComputedStyle(el);
  if (cs.objectFit !== "cover" || cs.objectPosition !== "50% 50%") return;
  el.style.objectPosition = "50% 12%";
}

interface DaoImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallback?: React.ReactNode;
  maxRetries?: number;
  /** Show the moment it arrives, without the fade: small icons in a list (dozens of fades while scrolling cost a phone frames). */
  noFade?: boolean;
}

/**
 * Resilient image component for local Xianxia illustrations.
 * Automatically retries transient load failures (e.g. during dev-server warmup)
 * with a short backoff and cache-busting query param before falling back.
 *
 * Performance (the app ships full-size illustrations): pictures decode off the main thread
 * (decoding="async") so scrolling and taps never wait on one, and load only as they near the
 * screen (loading="lazy"), so a long roster or gallery doesn't decode every portrait at once.
 * A caller can still pass loading="eager" for a picture that must be ready instantly.
 *
 * Polish: a picture that isn't ready yet stays invisible and fades in when it arrives (no white
 * box snapping to a picture); one that's already decoded shows at once, with no fade, so
 * switching back and forth never flickers. See img[data-dao-img] in index.css.
 */
export const DaoImg: React.FC<DaoImgProps> = ({
  src,
  fallback = null,
  maxRetries = 2,
  noFade = false,
  onError,
  referrerPolicy = "no-referrer",
  decoding = "async",
  loading = "lazy",
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [retryTick, setRetryTick] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setAttempt(0);
    setRetryTick(0);
    setFailed(false);
  }, [src]);

  useEffect(() => {
    if (attempt <= 0 || attempt > maxRetries) return;
    const delay = attempt === 1 ? 450 : 1300;
    const id = window.setTimeout(() => {
      setRetryTick(attempt);
    }, delay);
    return () => window.clearTimeout(id);
  }, [attempt, maxRetries]);

  const effectiveSrc =
    retryTick > 0
      ? `${src}${src.includes("?") ? "&" : "?"}_r=${retryTick}`
      : src;

  // Before the first paint of a new picture: already decoded (cached) shows straight away; else it stays invisible
  // ("loading") until it arrives, then fades in ("in"). The attribute is set on the element directly, never through
  // React state: a re-render of every tile as its picture arrived cost a phone frames in a long gallery (Dec 2026).
  useLayoutEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (el.complete && el.naturalWidth > 0) {
      el.removeAttribute("data-dao-img");
      keepHeads(el);
    }
    else el.setAttribute("data-dao-img", "loading");
  }, [effectiveSrc]);

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img
      {...rest}
      ref={imgRef}
      onLoad={(e) => {
        // Arrived while its window was still holding back (useWindowReady): the window's entrance is
        // the reveal, so no fade of its own.
        const el = e.currentTarget;
        keepHeads(el);
        if (el.getAttribute("data-dao-img") === "loading") {
          if (noFade || el.closest("[data-window-wait]")) el.removeAttribute("data-dao-img");
          else el.setAttribute("data-dao-img", "in");
        }
        rest.onLoad?.(e);
      }}
      src={effectiveSrc}
      referrerPolicy={referrerPolicy}
      decoding={decoding}
      loading={loading}
      onError={(e) => {
        if (attempt < maxRetries) {
          setAttempt((prev) => prev + 1);
          return;
        }
        setFailed(true);
        onError?.(e);
      }}
    />
  );
};
