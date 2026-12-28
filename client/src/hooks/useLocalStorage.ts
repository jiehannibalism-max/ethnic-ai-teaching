import { useEffect, useState, useCallback } from "react";
import { storage } from "@/lib/storage";

/**
 * useState 的持久化版本
 * 自动同步到 localStorage，跨标签页同步
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValueState] = useState<T>(() =>
    storage.get(key, initialValue)
  );

  const setValue = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setValueState((prev) => {
        const next =
          typeof newValue === "function"
            ? (newValue as (prev: T) => T)(prev)
            : newValue;
        storage.set(key, next);
        return next;
      });
    },
    [key]
  );

  // 跨标签页同步
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === `ai_edu_${key}` && e.newValue) {
        try {
          setValueState(JSON.parse(e.newValue));
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  return [value, setValue];
}
