/**
 * 类型安全的 localStorage 封装
 *
 * 为什么需要这个：
 * 1. 边疆老师的浏览器/设备各异，localStorage 可能被禁用（无痕模式、配额满）
 * 2. JSON.parse 可能失败（数据格式变更后）
 * 3. 需要 SSR 安全（即使现在不用 SSR，未来扩展也方便）
 */

const PREFIX = "ai_edu_";

export const storage = {
  /**
   * 读取数据，失败时返回 fallback
   */
  get<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch (err) {
      console.warn(`[storage] Failed to read ${key}:`, err);
      return fallback;
    }
  },

  /**
   * 写入数据，配额满时自动清理 + 重试
   */
  set<T>(key: string, value: T): boolean {
    if (typeof window === "undefined") return false;
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (err) {
      // QuotaExceededError - 尝试清理再写
      if (err instanceof Error && err.name === "QuotaExceededError") {
        console.warn(`[storage] Quota exceeded, attempting cleanup`);
        try {
          this.cleanup();
          localStorage.setItem(PREFIX + key, JSON.stringify(value));
          return true;
        } catch {
          return false;
        }
      }
      console.warn(`[storage] Failed to write ${key}:`, err);
      return false;
    }
  },

  /**
   * 删除指定 key
   */
  remove(key: string): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      /* ignore */
    }
  },

  /**
   * 清空本应用所有数据
   */
  cleanup(): void {
    if (typeof window === "undefined") return;
    try {
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(PREFIX)) keys.push(k);
      }
      keys.forEach((k) => localStorage.removeItem(k));
    } catch {
      /* ignore */
    }
  },

  /**
   * 检测 localStorage 是否可用
   */
  isAvailable(): boolean {
    if (typeof window === "undefined") return false;
    try {
      const testKey = "__storage_test__";
      localStorage.setItem(testKey, "1");
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  },
};

// Storage keys 集中管理，避免散落
export const STORAGE_KEYS = {
  THEME: "theme",
  COMMUNITY_POSTS: "community_posts",
  COMMUNITY_LIKES: "community_likes",
  SETTINGS: "settings",
  COURSE_PROGRESS: "course_progress",
  USER_NAME: "user_name",
} as const;
