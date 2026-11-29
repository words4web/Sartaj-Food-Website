import { useState, useEffect } from "react";

export function useCachedSkeletonCount(
  key: string,
  realCount: number | undefined,
  defaultCount: number = 8,
): number {
  const [cachedCount, setCachedCount] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          return parsed;
        }
      }
    }
    return defaultCount;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          setCachedCount(parsed);
        }
      }
    }
  }, [key]);

  useEffect(() => {
    if (typeof window !== "undefined" && realCount !== undefined && realCount >= 0) {
      localStorage.setItem(key, String(realCount));
    }
  }, [key, realCount]);

  if (realCount !== undefined && realCount >= 0) {
    return realCount;
  }

  return cachedCount;
}
