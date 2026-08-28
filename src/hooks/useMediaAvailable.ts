import { useEffect, useState } from 'react';

const cache = new Map<string, boolean>();

/**
 * Probes whether a media file actually exists, so components can render a
 * tasteful fallback instead of a broken image/video or a thrown error.
 */
export function useMediaAvailable(src: string | undefined): boolean {
  const [available, setAvailable] = useState(() => (src ? cache.get(src) ?? true : false));

  useEffect(() => {
    if (!src) {
      setAvailable(false);
      return;
    }
    if (cache.has(src)) {
      setAvailable(cache.get(src)!);
      return;
    }
    let cancelled = false;
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ok = res.ok;
        cache.set(src, ok);
        setAvailable(ok);
      })
      .catch(() => {
        if (cancelled) return;
        cache.set(src, false);
        setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return available;
}
