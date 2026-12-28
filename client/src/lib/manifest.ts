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

export interface AssistantItem {
  id: string;
  name: string;
  kind: string;
  desc: string;
  /** 发布后的公开访问地址；填了就可以站内 iframe 嵌入或跳转打开 */
  url: string;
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
