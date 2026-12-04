import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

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
  // "ready": show as is; "loading": invisible until it arrives; "in": fading in.
  const [phase, setPhase] = useState<"ready" | "loading" | "in">("ready");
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

  // Before the first paint of a new picture: already decoded (cached) shows straight away.
  useLayoutEffect(() => {
    const el = imgRef.current;
    setPhase(el && el.complete && el.naturalWidth > 0 ? "ready" : "loading");
  }, [effectiveSrc]);

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img
      {...rest}
      ref={imgRef}
      data-dao-img={phase === "ready" ? undefined : phase}
      onLoad={(e) => {
        // Arrived while its window was still holding back (useWindowReady): the window's entrance is
        // the reveal, so no fade of its own.
        const waiting = noFade || Boolean(e.currentTarget.closest("[data-window-wait]"));
        setPhase((p) => (p === "loading" ? (waiting ? "ready" : "in") : p));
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
