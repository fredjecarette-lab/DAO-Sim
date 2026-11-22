import React, { useEffect, useState } from "react";

interface DaoImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallback?: React.ReactNode;
  maxRetries?: number;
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
 */
export const DaoImg: React.FC<DaoImgProps> = ({
  src,
  fallback = null,
  maxRetries = 2,
  onError,
  referrerPolicy = "no-referrer",
  decoding = "async",
  loading = "lazy",
  ...rest
}) => {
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

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  const effectiveSrc =
    retryTick > 0
      ? `${src}${src.includes("?") ? "&" : "?"}_r=${retryTick}`
      : src;

  return (
    <img
      {...rest}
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
