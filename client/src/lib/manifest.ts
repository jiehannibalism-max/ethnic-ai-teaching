export interface Attachment {
  name: string;
  file: string;
  size: string;
  source: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  file: string;
  size: string;
  source: string;
  attachments: Attachment[];
}

export interface AssistantSdk {
  /** "web" = Web SDK(AI 编程)，"chat" = Chat SDK，"" = 未配置 */
  type: "" | "web" | "chat";
  /** 官方 SDK 的 CDN 地址，从扣子「安装指引」里复制 */
  scriptUrl: string;
  /** Web SDK(AI 编程) 的 ProjectId */
  projectId: string;
  /** Chat SDK 的 bot_id */
  botId: string;
  /** 可选：PAT / OAuth token。静态站填了会暴露在前端，建议优先用不鉴权的 Chat SDK */
  token: string;
}

export interface AssistantItem {
  id: string;
  name: string;
  kind: string;
  desc: string;
  /** 发布后的公开访问地址；用于新窗口打开（官方域名不允许被 iframe 嵌入） */
  url: string;
  /** 站内嵌入用的官方 SDK 配置 */
  sdk: AssistantSdk;
  source: string;
}

export interface Manifest {
  releaseBase: string;
  localBase: string;
  configured: boolean;
  note: string;
  courses: ResourceItem[];
  assistantCourses: ResourceItem[];
  assistants: AssistantItem[];
}

export const EMPTY_MANIFEST: Manifest = {
  releaseBase: "",
  localBase: "",
  configured: false,
  note: "",
  courses: [],
  assistantCourses: [],
  assistants: [],
};

/** 站点部署子路径前缀，GitHub Pages 项目页下为 /repo-name/ */
export const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

/** 根据清单拼出真实的播放/下载地址；未配置时返回 null */
export function assetUrl(manifest: Manifest, file: string): string | null {
  const local = (manifest.localBase || "").trim();
  if (local) return local.replace(/\/?$/, "/") + file;
  if (!manifest.configured) return null;
  const base = (manifest.releaseBase || "").trim();
  if (!base || /OWNER|REPO/.test(base)) return null;
  return base.replace(/\/?$/, "/") + file;
}

/** 运行时读取清单：改链接/加课程不需要重新构建 */
export async function loadManifest(): Promise<Manifest> {
  try {
    const res = await fetch(`${BASE}/courses/manifest.json`, { cache: "no-cache" });
    if (!res.ok) return EMPTY_MANIFEST;
    return (await res.json()) as Manifest;
  } catch {
    return EMPTY_MANIFEST;
  }
}
