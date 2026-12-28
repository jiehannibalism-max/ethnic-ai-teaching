import { useState } from "react";
import {
  Play,
  Download,
  Paperclip,
  HardDrive,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  assetUrl,
  type Manifest,
  type ResourceItem,
} from "@/lib/manifest";

interface Props {
  items: ResourceItem[];
  manifest: Manifest;
  title: string;
  description?: string;
  sectionId?: string;
}

/** 一个扁平、不分类的资源区：每项都能播放 / 下载，并列出配套资料下载。 */
export default function ResourceSection({
  items,
  manifest,
  title,
  description,
  sectionId,
}: Props) {
  const [playing, setPlaying] = useState<{ item: ResourceItem; url: string } | null>(null);
  const [pending, setPending] = useState<ResourceItem | null>(null);
  const [copied, setCopied] = useState(false);

  const openOrExplain = (item: ResourceItem, mode: "play" | "download") => {
    const url = assetUrl(manifest, item.file);
    if (!url) {
      setPending(item);
      return;
    }
    if (mode === "play") {
      setPlaying({ item, url });
    } else {
      const a = document.createElement("a");
      a.href = url;
      a.download = item.file;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  const copySource = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const ready = manifest.configured || !!manifest.localBase;

  return (
    <section className="py-10" id={sectionId}>
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
              {title}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                共 {items.length} 项
              </span>
            </h2>
            {description && (
              <p className="text-sm text-muted-foreground mt-1.5 max-w-2xl leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <Badge variant={ready ? "secondary" : "outline"} className="text-xs shrink-0">
            {ready ? "资源已就绪" : "资源链接待配置"}
          </Badge>
        </div>

        {!ready && (
          <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/8 px-4 py-3 text-sm text-foreground">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
            <p className="leading-relaxed">
              课程文件体积较大，未放进代码仓库。请按
              <span className="font-medium"> docs/ASSET_UPLOAD_CHECKLIST.md </span>
              上传到 GitHub Release 后填写 manifest，或在本地用 localBase 预览。
              当前点击「播放 / 下载」会显示该文件在本机的原始路径，方便你定位。
            </p>
          </div>
        )}

        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">暂无资源。</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => {
              const url = assetUrl(manifest, item.file);
              return (
                <Card key={item.id} className="border-border/50 hover:border-primary/25 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display font-semibold text-sm md:text-[15px] text-foreground leading-snug break-words">
                        {item.title}
                      </h3>
                      <span className="text-[11px] text-muted-foreground shrink-0 font-mono mt-0.5">
                        {item.size}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="default"
                        className="text-xs h-8"
                        onClick={() => openOrExplain(item, "play")}
                      >
                        <Play className="w-3.5 h-3.5 mr-1.5" />
                        播放
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-8"
                        onClick={() => openOrExplain(item, "download")}
                      >
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        下载
                      </Button>
                      {!url && (
                        <span className="text-[11px] text-muted-foreground ml-auto">待上传</span>
                      )}
                    </div>

                    {item.attachments.length > 0 && (
                      <details className="mt-3 pt-3 border-t border-border/50 group">
                        <summary className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors list-none">
                          <Paperclip className="w-3.5 h-3.5" />
                          配套资料（{item.attachments.length}）
                          <span className="ml-auto opacity-50 group-open:rotate-180 transition-transform">▾</span>
                        </summary>
                        <ul className="mt-2.5 space-y-1.5">
                          {item.attachments.map((att) => {
                            const attUrl = assetUrl(manifest, att.file);
                            return (
                              <li key={att.file} className="flex items-center gap-2 text-xs">
                                {attUrl ? (
                                  <a
                                    href={attUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download={att.file}
                                    className="text-primary hover:underline truncate flex-1"
                                    title={att.name}
                                  >
                                    {att.name}
                                  </a>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setPending({ ...item, file: att.file, title: att.name })}
                                    className="text-muted-foreground hover:text-foreground truncate flex-1 text-left"
                                    title="点击查看本机原始路径"
                                  >
                                    {att.name}
                                  </button>
                                )}
                                <span className="text-[10px] text-muted-foreground shrink-0 font-mono">
                                  {att.size}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </details>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* 播放器 */}
      <Dialog open={playing !== null} onOpenChange={(open) => !open && setPlaying(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-base leading-snug pr-6">
              {playing?.item.title}
            </DialogTitle>
            <DialogDescription className="text-xs">
              如无法播放，可用「下载」保存到本地后观看（大文件建议 Wi-Fi 环境）。
            </DialogDescription>
          </DialogHeader>
          {playing && (
            <video
              key={playing.url}
              controls
              preload="metadata"
              playsInline
              className="w-full rounded-lg bg-black max-h-[65vh]"
              src={playing.url}
            >
              您的浏览器不支持视频播放，请改用下载。
            </video>
          )}
        </DialogContent>
      </Dialog>

      {/* 未配置资源时给出本机原始路径，不假装能播放 */}
      <Dialog open={pending !== null} onOpenChange={(open) => !open && setPending(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base">资源尚未上传到线上</DialogTitle>
            <DialogDescription asChild>
              <div className="text-left pt-1 space-y-3">
                <p className="text-sm text-foreground font-medium break-words">{pending?.title}</p>
                <p className="text-sm">
                  这个文件目前只在本机。要让它能在网站上播放 / 下载，需要上传到 GitHub Release 或对象存储，
                  然后把链接填进 <code className="px-1 py-0.5 bg-muted rounded text-xs">client/public/courses/manifest.json</code>。
                </p>
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-[11px] text-muted-foreground mb-1.5 flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5" />
                    本机原始路径
                  </p>
                  <p className="text-xs break-all font-mono leading-relaxed">{pending?.source}</p>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <Button
            size="sm"
            variant="outline"
            className="w-fit"
            onClick={() => pending && copySource(pending.source)}
          >
            {copied ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
            {copied ? "已复制" : "复制路径"}
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
