import { useEffect, useState } from "react";

/**
 * 检测用户是否偏好减少动画
 * 1. 系统级 prefers-reduced-motion 设置
 * 2. 在 Settings 里关闭动画
 * 3. 检测到低端设备时自动启用
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 系统级偏好
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      // 低端设备粗略判断：CPU 核心 ≤2 且 内存 ≤2GB
      const navAny = navigator as Navigator & {
        deviceMemory?: number;
        hardwareConcurrency?: number;
      };
      const isLowEnd =
        (navAny.deviceMemory && navAny.deviceMemory <= 2) ||
        (navAny.hardwareConcurrency && navAny.hardwareConcurrency <= 2);
      setReduced(mq.matches || !!isLowEnd);
    };

    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
