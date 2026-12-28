import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, MessageCircle } from "lucide-react";
import type { AssistantItem } from "@/lib/manifest";

declare global {
  interface Window {
    cozeWebSDK?: {
      init: (options: Record<string, unknown>) => void;
      destroy?: () => void;
    };
    CozeWebSDK?: {
      WebChatClient: new (options: Record<string, unknown>) => unknown;
    };
  }
}

/** Chat SDK 会往 body 挂全局悬浮球，避免 StrictMode / 重复打开导致挂多次 */
const chatMounted = new Set<string>();

/**
 * 按 manifest 里的 sdk 配置动态加载 TRAE 轻量版官方 SDK。
 * 官方域名不允许被 iframe 嵌入，站内接入必须走 Web SDK / Chat SDK。
 */
export default function AssistantEmbed({ assistant }: { assistant: AssistantItem }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sdk = assistant.sdk;
    if (!sdk || !sdk.type || !sdk.scriptUrl) {
      setStatus("error");
      setMessage("还没有填写 SDK 配置。按 docs/COZE_HANDOFF.md 把提示词发给扣子编程，拿到安装代码后填进 manifest.json 的 assistants[].sdk。");
      return;
    }

    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      try {
        if (sdk.type === "web") {
          if (!sdk.projectId) throw new Error("缺少 projectId（Web SDK AI 编程的项目 ID）");
          if (!window.cozeWebSDK) throw new Error("脚本已加载，但没找到 window.cozeWebSDK，请检查 scriptUrl 是否为 Web SDK(AI 编程) 的 CDN 地址");
          window.cozeWebSDK.init({
            projectId: sdk.projectId,
            ...(sdk.token ? { token: sdk.token } : {}),
            container: containerRef.current,
            theme: "light",
            style: "width: 100%; height: 100%; min-height: 420px; border: 0;",
          });
          setStatus("ready");
        } else {
          if (!sdk.botId) throw new Error("缺少 botId（Chat SDK 的智能体 ID）");
          const Client = window.CozeWebSDK?.WebChatClient;
          if (!Client) throw new Error("脚本已加载，但没找到 CozeWebSDK.WebChatClient，请检查 scriptUrl 是否为 Chat SDK 的 CDN 地址");
          if (!chatMounted.has(sdk.botId)) {
            new Client({
              config: { type: "bot", bot_id: sdk.botId, isIframe: false },
              ...(sdk.token ? { auth: { type: "token", token: sdk.token } } : {}),
              ui: { base: { lang: "zh-CN", layout: "pc" } },
            });
            chatMounted.add(sdk.botId);
          }
          setStatus("ready");
          setMessage("对话窗口已加载，请点击页面右下角的悬浮球打开。");
        }
      } catch (e) {
        setStatus("error");
        setMessage(e instanceof Error ? e.message : String(e));
      }
    };

    const selector = `script[data-coze-sdk="${CSS.escape(sdk.scriptUrl)}"]`;
    const existing = document.querySelector<HTMLScriptElement>(selector);
    if (existing) {
      if (existing.dataset.loaded === "1") start();
      else existing.addEventListener("load", start, { once: true });
    } else {
      const script = document.createElement("script");
      script.src = sdk.scriptUrl;
      script.async = true;
      script.dataset.cozeSdk = sdk.scriptUrl;
      script.onload = () => {
        script.dataset.loaded = "1";
        start();
      };
      script.onerror = () => {
        if (!cancelled) {
          setStatus("error");
          setMessage(`SDK 脚本加载失败：${sdk.scriptUrl}。检查网络、CDN 地址是否需要换成新域名 lf-lite-trae.toscdn.com。`);
        }
      };
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (sdk.type === "web") {
        try {
          window.cozeWebSDK?.destroy?.();
        } catch {
          /* 忽略销毁异常 */
        }
      }
    };
  }, [assistant]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-sm text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        正在加载智能体…
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/8 p-4 text-sm">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
        <div className="leading-relaxed">
          <p className="font-medium text-foreground mb-1">暂时无法在站内加载</p>
          <p className="text-muted-foreground break-words">{message}</p>
        </div>
      </div>
    );
  }

  if (assistant.sdk.type === "chat") {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-border/60 bg-muted/40 p-5 text-sm">
        <MessageCircle className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <div className="leading-relaxed">
          <p className="font-medium text-foreground mb-1">{assistant.name} 已接入</p>
          <p className="text-muted-foreground">{message}</p>
          <p className="text-muted-foreground mt-2 text-xs">
            Chat SDK 以悬浮球形式挂在整站右下角，关闭本窗口后仍可使用。
          </p>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-[65vh] rounded-lg overflow-hidden bg-muted/30" />;
}
