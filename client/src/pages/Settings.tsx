import { useEffect, useState } from "react";
import {
  Save,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { STORAGE_KEYS, storage } from "@/lib/storage";
import { useTheme } from "@/contexts/ThemeContext";
import { toast } from "sonner";

/**
 * 全部偏好集中在一个对象里，方便整体持久化、整体重置。
 * 主题字段 (theme) 例外：theme 由 ThemeContext 单独管理，因为它要驱动 <html class="dark">。
 * 这里 SettingsState 不重复存 theme，避免两个 source of truth。
 */
interface SettingsState {
  // 性能与带宽
  lowBandwidth: boolean;
  enableCache: boolean;
  enableOffline: boolean;
  // 显示与语言
  language: string;
  fontSize: "small" | "medium" | "large";
  // 教学偏好
  cultureFusion: "high" | "medium" | "low";
  defaultScene: string;
  enableInterventionAdvice: boolean;
  // 通知
  notifyAtRisk: boolean;
  notifyResourceReady: boolean;
  notifyDailyDigest: boolean;
}

const defaultSettings: SettingsState = {
  lowBandwidth: false,
  enableCache: true,
  enableOffline: true,
  language: "zh-CN",
  fontSize: "medium",
  cultureFusion: "high",
  defaultScene: "math",
  enableInterventionAdvice: true,
  notifyAtRisk: true,
  notifyResourceReady: true,
  notifyDailyDigest: false,
};

const fontSizeOptions: Array<{
  value: SettingsState["fontSize"];
  label: string;
  /** 直接写到 root style.fontSize 上 */
  rootSize: string;
}> = [
  { value: "small", label: "小", rootSize: "14px" },
  { value: "medium", label: "中", rootSize: "16px" },
  { value: "large", label: "大", rootSize: "18px" },
];

export default function Settings() {
  const [settings, setSettings] = useLocalStorage<SettingsState>(
    STORAGE_KEYS.SETTINGS,
    defaultSettings
  );
  const { theme, setTheme } = useTheme();
  const [savedFlash, setSavedFlash] = useState(false);

  // 字体大小 → 真实生效在 <html> 上
  useEffect(() => {
    const opt = fontSizeOptions.find((o) => o.value === settings.fontSize);
    if (opt) {
      document.documentElement.style.fontSize = opt.rootSize;
    }
    return () => {
      // 卸载时不重置，让设置在路由切换后仍然保留
    };
  }, [settings.fontSize]);

  // 通用 setter
  const update = <K extends keyof SettingsState>(
    key: K,
    value: SettingsState[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // useLocalStorage 在每次 setSettings 时已经写入了，这里只做用户层确认：
    // 主动再读一次 localStorage 验证一下是否成功，给用户明确反馈
    const persisted = storage.get(STORAGE_KEYS.SETTINGS, null);
    if (persisted === null) {
      toast.error(
        "无法保存到本地存储：可能浏览器处于无痕模式或存储配额已满"
      );
      return;
    }
    setSavedFlash(true);
    toast.success("设置已保存");
    setTimeout(() => setSavedFlash(false), 3000);
  };

  const handleReset = () => {
    if (!confirm("确定要恢复默认设置吗？这只影响本设备。")) return;
    setSettings(defaultSettings);
    setTheme("light");
    toast.success("已恢复默认设置");
  };

  const handleClearAllData = () => {
    if (
      !confirm(
        "确定要清除本平台在你浏览器里的所有数据吗？\n\n包括：偏好设置、社区帖子草稿、点赞记录、AI助手列表等。\n此操作不可撤销。"
      )
    ) {
      return;
    }
    storage.cleanup();
    toast.success("已清除所有本地数据，刷新后生效");
    setTimeout(() => window.location.reload(), 1500);
  };

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">设置</h1>
        <p className="text-muted-foreground mt-1">
          管理平台配置和个人偏好。所有设置仅保存在本设备的浏览器中。
        </p>
      </div>

      {/* Save Notification */}
      {savedFlash && (
        <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="text-sm text-green-800 dark:text-green-200">
            设置已保存到本地
          </span>
        </div>
      )}

      {!storage.isAvailable() && (
        <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-lg">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span className="text-sm text-amber-800 dark:text-amber-200">
            检测到 localStorage 不可用（可能是无痕模式）。本次会话期间设置可用，但关闭浏览器后会丢失。
          </span>
        </div>
      )}

      {/* Performance Settings */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          性能与带宽
        </h2>
        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.lowBandwidth}
                onChange={(e) => update("lowBandwidth", e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="font-medium text-foreground">
                启用低带宽模式
              </span>
            </label>
            <p className="text-sm text-muted-foreground mt-2 ml-7">
              减少动画、图片懒加载、离线缓存。适合网络条件差的民族地区。
            </p>
          </div>
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableCache}
                onChange={(e) => update("enableCache", e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="font-medium text-foreground">启用数据缓存</span>
            </label>
            <p className="text-sm text-muted-foreground mt-2 ml-7">
              缓存学生数据和资源，加快加载速度。
            </p>
          </div>
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableOffline}
                onChange={(e) => update("enableOffline", e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="font-medium text-foreground">启用离线模式</span>
            </label>
            <p className="text-sm text-muted-foreground mt-2 ml-7">
              支持离线访问已下载的资源和缓存数据。
            </p>
          </div>
        </div>
      </div>

      {/* Display Settings */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          显示与语言
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              主题模式
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as "light" | "dark")}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="light">浅色模式</option>
              <option value="dark">深色模式</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              语言
            </label>
            <select
              value={settings.language}
              onChange={(e) => update("language", e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="zh-CN">简体中文</option>
              <option value="bo">藏语</option>
              <option value="ug">维吾尔语</option>
              <option value="mn">蒙古语</option>
              <option value="en">English</option>
            </select>
            <p className="text-xs text-muted-foreground mt-1.5">
              注：多语言界面仍在开发中，目前仅简体中文可用。
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              字体大小
            </label>
            <div className="flex gap-2">
              {fontSizeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update("fontSize", opt.value)}
                  className={`flex-1 px-4 py-2 border rounded-lg transition-colors text-sm ${
                    settings.fontSize === opt.value
                      ? "border-primary bg-primary/10 text-primary font-medium"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              立即生效，整站字体随之缩放。
            </p>
          </div>
        </div>
      </div>

      {/* Teaching Preferences */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">教学偏好</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              民族文化融合程度
            </label>
            <select
              value={settings.cultureFusion}
              onChange={(e) =>
                update(
                  "cultureFusion",
                  e.target.value as SettingsState["cultureFusion"]
                )
              }
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="high">高度融合（推荐）</option>
              <option value="medium">中等融合</option>
              <option value="low">最小融合</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              默认教学场景
            </label>
            <select
              value={settings.defaultScene}
              onChange={(e) => update("defaultScene", e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="math">数学教学</option>
              <option value="language">语言教学</option>
              <option value="history">历史文化</option>
              <option value="science">科学探究</option>
            </select>
          </div>
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableInterventionAdvice}
                onChange={(e) =>
                  update("enableInterventionAdvice", e.target.checked)
                }
                className="w-4 h-4 rounded border-border"
              />
              <span className="font-medium text-foreground">
                启用AI干预建议
              </span>
            </label>
            <p className="text-sm text-muted-foreground mt-2 ml-7">
              根据学生学习状态自动推荐AI干预策略。
            </p>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">通知设置</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifyAtRisk}
              onChange={(e) => update("notifyAtRisk", e.target.checked)}
              className="w-4 h-4 rounded border-border"
            />
            <span className="font-medium text-foreground">
              学生需关注提醒
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifyResourceReady}
              onChange={(e) =>
                update("notifyResourceReady", e.target.checked)
              }
              className="w-4 h-4 rounded border-border"
            />
            <span className="font-medium text-foreground">
              资源生成完成通知
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifyDailyDigest}
              onChange={(e) => update("notifyDailyDigest", e.target.checked)}
              className="w-4 h-4 rounded border-border"
            />
            <span className="font-medium text-foreground">
              每日学习总结邮件
            </span>
          </label>
        </div>
      </div>

      {/* About & Technical Info */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          关于平台
        </h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">平台版本</span>
            <span className="font-medium text-foreground">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">技术栈</span>
            <span className="font-medium text-foreground">
              React + TypeScript + Tailwind
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">工作流引擎</span>
            <span className="font-medium text-foreground">
              LangGraph (8节点多代理)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">最后更新</span>
            <span className="font-medium text-foreground">2026-04-30</span>
          </div>
        </div>
      </div>

      {/* Low Bandwidth Info */}
      <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900/50 p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800 dark:text-blue-200">
          <p className="font-semibold mb-1">低带宽优化说明</p>
          <p>
            本平台针对民族地区网络条件进行了深度优化。启用低带宽模式后，系统将自动：
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>禁用不必要的动画和过渡效果</li>
            <li>使用图片懒加载和压缩</li>
            <li>启用本地数据缓存</li>
            <li>支持离线模式访问</li>
            <li>优化API请求和数据传输</li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
        <button
          onClick={handleSave}
          className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
        >
          <Save className="w-5 h-5" />
          <span>保存设置</span>
        </button>
        <button
          onClick={handleReset}
          className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-6 py-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors font-medium"
        >
          <RotateCcw className="w-5 h-5" />
          <span>恢复默认</span>
        </button>
      </div>

      {/* Danger zone */}
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <div className="flex items-start gap-3">
          <Trash2 className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-destructive">
              清除本地数据
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              彻底清除本平台在浏览器中的所有数据（设置、社区帖子、点赞、AI助手列表等）。
              当你换设备使用、或想完全重置时使用。
            </p>
            <button
              onClick={handleClearAllData}
              className="mt-3 px-4 py-2 text-xs font-medium text-destructive border border-destructive/40 rounded-md hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              清除所有本地数据
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
