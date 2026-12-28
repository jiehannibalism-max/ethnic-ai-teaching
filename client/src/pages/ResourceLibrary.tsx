import { Download, Zap, BookOpen, Video, FileText } from "lucide-react";

const resources = [
  {
    id: 1,
    title: "分级阅读材料库",
    description: "适配民族地区学生的多层次阅读资源，支持双语版本",
    type: "阅读",
    icon: BookOpen,
    count: 156,
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    title: "双语微课视频",
    description: "汉语+民族语言的微课视频库，支持离线下载",
    type: "视频",
    icon: Video,
    count: 89,
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 3,
    title: "文化浸润案例",
    description: "融合民族文化的教学案例和最佳实践集合",
    type: "案例",
    icon: FileText,
    count: 42,
    color: "from-green-500 to-green-600",
  },
  {
    id: 4,
    title: "AI生成资源",
    description: "实时生成的个性化教学资源，支持一键下载",
    type: "生成",
    icon: Zap,
    count: 234,
    color: "from-orange-500 to-orange-600",
  },
];

const generatedExamples = [
  {
    title: "藏族文化融合数学应用题",
    subject: "数学",
    level: "初中",
    created: "2小时前",
  },
  {
    title: "维吾尔族传统手工艺英文介绍",
    subject: "英语",
    level: "高中",
    created: "4小时前",
  },
  {
    title: "蒙古族历史与地理融合微课",
    subject: "历史",
    level: "初中",
    created: "1天前",
  },
];

export default function ResourceLibrary() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">教学资源库</h1>
        <p className="text-muted-foreground mt-1">
          浏览、下载和生成适配民族地区的教学资源
        </p>
      </div>

      {/* Resource Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <div
              key={resource.id}
              className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${resource.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-primary">
                  {resource.count}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {resource.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {resource.description}
              </p>
              <button className="w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-sm font-medium">
                浏览资源
              </button>
            </div>
          );
        })}
      </div>

      {/* AI Generated Resources */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              最近生成的资源
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              AI助手自动生成的个性化教学资源
            </p>
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
            + 生成新资源
          </button>
        </div>

        <div className="space-y-3">
          {generatedExamples.map((resource, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">
                  {resource.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span>{resource.subject}</span>
                  <span>•</span>
                  <span>{resource.level}</span>
                  <span>•</span>
                  <span>生成于 {resource.created}</span>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors text-sm">
                <Download className="w-4 h-4" />
                <span>下载</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Resource Generation Guide */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          如何生成个性化资源
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: 1, title: "选择课程", desc: "从12个教学场景中选择" },
            { step: 2, title: "设定参数", desc: "配置难度、民族文化融合度等" },
            { step: 3, title: "AI生成", desc: "LangGraph工作流自动生成" },
            { step: 4, title: "下载使用", desc: "一键下载到本地或云端" },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mx-auto mb-2">
                {item.step}
              </div>
              <p className="font-semibold text-foreground text-sm">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Low Bandwidth Notice */}
      <div className="bg-muted rounded-lg border border-border p-4">
        <p className="text-sm text-muted-foreground">
          <strong>低带宽友好：</strong>
          所有资源支持离线下载和缓存。启用低带宽模式后，视频将自动转换为低分辨率版本，文本资源优先加载。
        </p>
      </div>
    </div>
  );
}
