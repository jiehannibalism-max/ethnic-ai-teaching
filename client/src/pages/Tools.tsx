import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Wrench,
  Search,
  ExternalLink,
  Star,
  BookOpen,
  MessageSquare,
  Image,
  FileText,
  BarChart3,
  Languages,
  Presentation,
  Mic,
  Video,
  Brain,
  Sparkles,
  Filter,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TOOLS_IMG = `${import.meta.env.BASE_URL}images/tools-section.svg`;

type Tool = {
  name: string;
  nameEn: string;
  category: string;
  desc: string;
  features: string[];
  difficulty: string;
  free: boolean;
  url: string;
  icon: typeof MessageSquare;
  rating: number;
  teacherUse: string;
};

const tools: Tool[] = [
  {
    name: "文心一言",
    nameEn: "ERNIE Bot",
    category: "对话AI",
    desc: "百度推出的大语言模型，支持中文对话、文本生成、知识问答",
    features: ["中文优化", "教育场景", "免费使用", "多模态"],
    difficulty: "入门",
    free: true,
    url: "https://yiyan.baidu.com/",
    icon: MessageSquare,
    rating: 4.5,
    teacherUse: "教案生成、课堂问答设计、学生作业批改辅助",
  },
  {
    name: "通义千问",
    nameEn: "Qwen",
    category: "对话AI",
    desc: "阿里云推出的大语言模型，擅长逻辑推理和代码生成",
    features: ["逻辑推理", "长文本", "免费使用", "API开放"],
    difficulty: "入门",
    free: true,
    url: "https://tongyi.aliyun.com/",
    icon: MessageSquare,
    rating: 4.3,
    teacherUse: "教学方案设计、试题生成、教学反思撰写",
  },
  {
    name: "Kimi",
    nameEn: "Kimi Chat",
    category: "对话AI",
    desc: "月之暗面推出的AI助手，支持超长文本处理和文件分析",
    features: ["超长上下文", "文件分析", "免费使用", "联网搜索"],
    difficulty: "入门",
    free: true,
    url: "https://kimi.moonshot.cn/",
    icon: FileText,
    rating: 4.4,
    teacherUse: "论文阅读辅助、教材分析、长文档处理",
  },
  {
    name: "讯飞星火",
    nameEn: "SparkDesk",
    category: "对话AI",
    desc: "科大讯飞推出的认知大模型，语音交互能力突出",
    features: ["语音交互", "教育专长", "多语言", "PPT生成"],
    difficulty: "入门",
    free: true,
    url: "https://xinghuo.xfyun.cn/",
    icon: Mic,
    rating: 4.2,
    teacherUse: "语音备课、多语言教学支持、PPT自动生成",
  },
  {
    name: "扣子/Coze",
    nameEn: "Coze",
    category: "AI智能体",
    desc: "字节跳动推出的AI智能体构建平台，零代码创建AI应用",
    features: ["零代码", "可视化", "插件丰富", "一键发布"],
    difficulty: "基础",
    free: true,
    url: "https://www.coze.cn/",
    icon: Brain,
    rating: 4.6,
    teacherUse: "创建个性化教学助手、自动化批改机器人",
  },
  {
    name: "通义万相",
    nameEn: "Tongyi Wanxiang",
    category: "AI绘画",
    desc: "阿里云AI绘画工具，支持文生图、图生图等多种创作模式",
    features: ["文生图", "图生图", "免费使用", "中文提示"],
    difficulty: "基础",
    free: true,
    url: "https://tongyi.aliyun.com/wanxiang/",
    icon: Image,
    rating: 4.1,
    teacherUse: "教学插图制作、课件配图、创意教学素材",
  },
  {
    name: "剪映",
    nameEn: "CapCut",
    category: "视频制作",
    desc: "字节跳动旗下视频编辑工具，内置AI功能辅助视频创作",
    features: ["AI字幕", "智能剪辑", "模板丰富", "免费使用"],
    difficulty: "基础",
    free: true,
    url: "https://www.capcut.cn/",
    icon: Video,
    rating: 4.5,
    teacherUse: "微课制作、教学视频编辑、课堂录像处理",
  },
  {
    name: "Gamma",
    nameEn: "Gamma",
    category: "演示文稿",
    desc: "AI驱动的演示文稿制作工具，一键生成专业PPT",
    features: ["AI生成PPT", "模板精美", "协作编辑", "多语言"],
    difficulty: "入门",
    free: false,
    url: "https://gamma.app/",
    icon: Presentation,
    rating: 4.4,
    teacherUse: "教学课件快速制作、汇报演示文稿生成",
  },
  {
    name: "百度翻译",
    nameEn: "Baidu Translate",
    category: "翻译工具",
    desc: "支持200+语言互译，含蒙古语、藏语、维吾尔语等少数民族语言",
    features: ["少数民族语言", "文档翻译", "语音翻译", "免费使用"],
    difficulty: "入门",
    free: true,
    url: "https://fanyi.baidu.com/",
    icon: Languages,
    rating: 4.0,
    teacherUse: "双语教学资源翻译、少数民族语言教材开发",
  },
  {
    name: "问卷星",
    nameEn: "Wenjuanxing",
    category: "数据收集",
    desc: "在线问卷调查和数据分析平台，适合教学评估和学情调研",
    features: ["问卷设计", "数据分析", "考试功能", "免费基础版"],
    difficulty: "入门",
    free: true,
    url: "https://www.wjx.cn/",
    icon: BarChart3,
    rating: 4.2,
    teacherUse: "学情调研、教学评估、培训效果反馈收集",
  },
  {
    name: "DeepSeek",
    nameEn: "DeepSeek",
    category: "对话AI",
    desc: "深度求索推出的开源大语言模型，推理能力强，完全免费",
    features: ["开源免费", "推理强", "代码能力", "长上下文"],
    difficulty: "入门",
    free: true,
    url: "https://chat.deepseek.com/",
    icon: Sparkles,
    rating: 4.7,
    teacherUse: "教学问题解答、教研论文辅助、数据分析",
  },
  {
    name: "智谱清言",
    nameEn: "ChatGLM",
    category: "对话AI",
    desc: "清华大学团队开发的中英双语对话模型，学术能力突出",
    features: ["学术优化", "中英双语", "免费使用", "知识图谱"],
    difficulty: "入门",
    free: true,
    url: "https://chatglm.cn/",
    icon: BookOpen,
    rating: 4.3,
    teacherUse: "学术论文辅助、教学研究支持、知识整理",
  },
];

const categories = ["全部", "对话AI", "AI智能体", "AI绘画", "视频制作", "演示文稿", "翻译工具", "数据收集"];

export default function Tools() {
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部");

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        searchQuery === "" ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.desc.includes(searchQuery) ||
        tool.teacherUse.includes(searchQuery);
      const matchesCategory =
        selectedCategory === "全部" || tool.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0">
          <img src={TOOLS_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1B2D]/95 via-[#0F1B2D]/80 to-[#0F1B2D]/50" />
        </div>
        <div className="container relative z-10">
          <motion.div
            {...motionProps({
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
            })}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium mb-5">
              <Wrench className="w-3.5 h-3.5" />
              AI教学工具库
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              精选AI教学工具
              <br />适合民族地区教师使用
            </h1>
            <p className="text-white/70 leading-relaxed">
              我们精心筛选了{tools.length}款适合民族地区教师使用的AI工具，
              涵盖对话AI、智能体构建、图片生成、视频制作等多个类别，
              每款工具都附有教师使用场景说明和操作难度评级。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-6 border-b border-border/50 sticky top-16 z-30 bg-background/95 backdrop-blur-sm">
        <div className="container">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索工具名称、功能或使用场景..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className="text-xs h-9"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tool Cards */}
      <section className="py-10 pb-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              共 {filteredTools.length} 款工具
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  {...motionProps({
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.03 },
                  })}
                  key={tool.name}
                >
                  <Card className="h-full border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-display font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                              {tool.name}
                            </h3>
                            <span className="text-[11px] text-muted-foreground">
                              {tool.nameEn}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-xs font-medium text-foreground">
                            {tool.rating}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                        {tool.desc}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {tool.features.map((f) => (
                          <span
                            key={f}
                            className="px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground"
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      <div className="p-3 rounded-lg bg-muted/50 mb-3">
                        <p className="text-[11px] text-muted-foreground">
                          <span className="font-medium text-foreground">
                            教师使用场景：
                          </span>
                          {tool.teacherUse}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${
                              tool.difficulty === "入门"
                                ? "bg-green-50 text-green-700 border-green-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            {tool.difficulty}
                          </Badge>
                          {tool.free && (
                            <Badge
                              variant="outline"
                              className="text-[10px] bg-blue-50 text-blue-700 border-blue-200"
                            >
                              免费
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-7"
                          onClick={() => window.open(tool.url, "_blank")}
                        >
                          访问
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
