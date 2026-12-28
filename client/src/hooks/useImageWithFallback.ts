import { useState, useEffect } from "react";

/**
 * 图片加载状态管理，失败时切换到 fallback
 * 边疆网络环境下外链图片大概率超时，必须有兜底
 */
export function useImageWithFallback(
  src: string,
  fallback: string,
  timeout = 8000
): { src: string; loaded: boolean; failed: boolean } {
  const [state, setState] = useState({
    src,
    loaded: false,
    failed: false,
  });

  useEffect(() => {
    const img = new Image();
    let timer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    timer = setTimeout(() => {
      if (cancelled) return;
      console.warn(`[image] Load timeout, using fallback for ${src}`);
      setState({ src: fallback, loaded: true, failed: true });
    }, timeout);

    img.onload = () => {
      if (cancelled) return;
      if (timer) clearTimeout(timer);
      setState({ src, loaded: true, failed: false });
    };

    img.onerror = () => {
      if (cancelled) return;
      if (timer) clearTimeout(timer);
      console.warn(`[image] Failed to load ${src}, using fallback`);
      setState({ src: fallback, loaded: true, failed: true });
    };

    img.src = src;

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [src, fallback, timeout]);

  return state;
}
