import { useEffect, useState } from "react";
import {
  Bot,
  ExternalLink,
  MonitorPlay,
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
import ResourceSection from "@/components/ResourceSection";
import AssistantEmbed from "@/components/AssistantEmbed";
import {
  EMPTY_MANIFEST,
  loadManifest,
  type AssistantItem,
  type Manifest,
} from "@/lib/manifest";

const COZE_HINT =
  "官方文档明确：code-lite.trae.cn / code.coze.cn 等官方域名不允许被 iframe 嵌入第三方网页。站内接入必须走官方 Web SDK(AI 编程) 或 Chat SDK：在项目里点发布 → 选择 Web SDK / Chat SDK 渠道 → 复制安装代码，把 scriptUrl 和 projectId 或 bot_id 填进 client/public/courses/manifest.json 的 assistants[].sdk。";

export default function AIAssistants() {
  const [manifest, setManifest] = useState<Manifest>(EMPTY_MANIFEST);
  const [embed, setEmbed] = useState<AssistantItem | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadManifest().then(setManifest);
  }, []);

  const copyHint = async () => {
    try {
      await navigator.clipboard.writeText(COZE_HINT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const linked = manifest.assistants.filter(
    (a) => (a.url || "").trim() || (a.sdk && a.sdk.type)
  ).length;
  const sdkReady = manifest.assistants.filter((a) => a.sdk && a.sdk.type).length;

  return (
    <div>
      {/* Header */}
      <section className="gradient-ocean py-14 md:py-20">
        <div className="container">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium mb-5">
            <Bot className="w-3.5 h-3.5" />
            AI 智能体
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            智能体工具与操作课程
          </h1>
          <p className="text-white/70 leading-relaxed max-w-2xl">
            这里集中放置扣子编程（TRAE 轻量版）生成的全部智能体工具，以及配套的操作课程。
            下方另设课程部分，可在线播放或下载。
          </p>
          <a
            href="#assistant-courses"
            className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors"
          >
            <MonitorPlay className="w-4 h-4" />
            跳到操作课程（{manifest.assistantCourses.length}）
          </a>
        </div>
      </section>

      {/* 全部智能体：一个部分，不做主观分类 */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
                全部智能体
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  共 {manifest.assistants.length} 项
                </span>
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5">
                按项目列表原样平铺，不做分类、不打标签。
              </p>
            </div>
            <Badge variant="outline" className="text-xs shrink-0">
              {linked}/{manifest.assistants.length} 已接入 · SDK 站内嵌入 {sdkReady}
            </Badge>
          </div>

          {linked < manifest.assistants.length && (
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/8 px-4 py-3 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
              <div className="leading-relaxed flex-1">
                <p>
                  官方域名不允许被 iframe 嵌进第三方网页，所以「站内打开」走官方
                  Web SDK / Chat SDK；「新窗口」走公开链接。未配置的卡片会显示待配置状态。
                </p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs h-7 mt-2 -ml-2"
                  onClick={copyHint}
                >
                  {copied ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
                  {copied ? "已复制操作说明" : "复制操作说明"}
                </Button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {manifest.assistants.map((a) => {
              const hasUrl = !!(a.url || "").trim();
              const hasSdk = !!(a.sdk && a.sdk.type);
              return (
                <Card key={a.id} className="h-full border-border/50 hover:border-primary/25 transition-colors">
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-[15px] text-foreground leading-snug break-words">
                          {a.name}
                        </h3>
                        <Badge variant="outline" className="text-[10px] mt-1.5">
                          {a.kind}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {a.desc}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-border/50">
                      {hasSdk && (
                        <Button
                          size="sm"
                          className="text-xs h-8"
                          onClick={() => setEmbed(a)}
                        >
                          <MonitorPlay className="w-3.5 h-3.5 mr-1.5" />
                          站内打开
                        </Button>
                      )}
                      {hasUrl && (
                        <Button size="sm" variant={hasSdk ? "outline" : "default"} className="text-xs h-8" asChild>
                          <a href={a.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                            新窗口
                          </a>
                        </Button>
                      )}
                      {!hasSdk && !hasUrl && (
                        <span className="text-xs text-muted-foreground">发布地址 / SDK 待配置</span>
                      )}
                      {hasUrl && !hasSdk && (
                        <span className="text-[11px] text-muted-foreground ml-auto">仅新窗口</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 智能体页面里多加的一个课程部分 */}
      <div className="border-t border-border/50 gradient-subtle">
        <ResourceSection
          sectionId="assistant-courses"
          items={manifest.assistantCourses}
          manifest={manifest}
          title="操作课程"
          description="教老师如何操作上面这些智能体的配套课程，可在线播放或下载；卡片内可展开演示文稿、成果图等配套资料。"
        />
      </div>

      {/* 站内打开：优先官方 SDK；仅有公开链接时尝试 iframe（官方域名会拒绝，保底新窗口） */}
      <Dialog open={embed !== null} onOpenChange={(open) => !open && setEmbed(null)}>
        <DialogContent className="max-w-5xl">
          <DialogHeader>
            <DialogTitle className="text-base pr-6">{embed?.name}</DialogTitle>
            <DialogDescription className="text-xs">
              {embed?.sdk?.type
                ? "通过 TRAE 轻量版官方 Web SDK / Chat SDK 在站内加载。"
                : "官方域名不允许被 iframe 嵌入第三方网页，这里可能显示空白，请改用「新窗口打开」。"}
            </DialogDescription>
          </DialogHeader>
          {embed &&
            (embed.sdk?.type ? (
              <AssistantEmbed assistant={embed} />
            ) : (
              <div className="rounded-lg border border-border/60 overflow-hidden bg-muted/30">
                <iframe
                  key={embed.url}
                  src={embed.url}
                  title={embed.name}
                  className="w-full h-[65vh] border-0"
                  allow="clipboard-write; microphone; camera; fullscreen"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ))}
          {embed && !!(embed.url || "").trim() && (
            <div className="flex justify-end">
              <Button size="sm" variant="outline" asChild>
                <a href={embed.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                  新窗口打开
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
