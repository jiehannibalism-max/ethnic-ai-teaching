import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  BookOpen,
  Clock,
  GraduationCap,
  Layers,
  Award,
  Target,
  Play,
  FileDown,
  Bell,
  MessageSquare,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ResourceSection from "@/components/ResourceSection";
import { EMPTY_MANIFEST, loadManifest, type Manifest } from "@/lib/manifest";

const modules = [
  {
    id: 1,
    phase: "基础认知",
    title: "人工智能概论与教育应用",
    hours: 3,
    level: "入门",
    desc: "了解AI基本概念、发展历程，认识AI在教育领域的应用场景与潜力",
    topics: ["AI发展简史", "机器学习基础概念", "AI教育应用案例", "民族地区AI教育现状"],
    color: "bg-ocean/10 text-ocean border-ocean/20",
  },
  {
    id: 2,
    phase: "基础认知",
    title: "AI伦理与教育公平",
    hours: 2,
    level: "入门",
    desc: "探讨AI技术的伦理问题，理解AI在促进教育公平中的角色与责任",
    topics: ["AI偏见与公平性", "数据隐私保护", "教育公平理论", "民族地区教育伦理"],
    color: "bg-ocean/10 text-ocean border-ocean/20",
  },
  {
    id: 3,
    phase: "工具实操",
    title: "生成式AI工具入门",
    hours: 4,
    level: "基础",
    desc: "掌握ChatGPT、文心一言等生成式AI工具的基本操作与提示词技巧",
    topics: ["大语言模型原理", "提示词工程基础", "文本生成实操", "多模态AI工具"],
    color: "bg-warm/10 text-warm border-warm/20",
  },
  {
    id: 4,
    phase: "工具实操",
    title: "AI辅助教学设计",
    hours: 4,
    level: "基础",
    desc: "利用AI工具辅助教案编写、课件制作、教学资源开发",
    topics: ["AI辅助教案生成", "智能课件制作", "教学资源AI改编", "双语教学资源开发"],
    color: "bg-warm/10 text-warm border-warm/20",
  },
  {
    id: 5,
    phase: "工具实操",
    title: "AI数据分析与学情诊断",
    hours: 3,
    level: "基础",
    desc: "运用AI工具进行学生学习数据分析，实现精准教学",
    topics: ["学习数据采集", "AI学情分析", "个性化教学策略", "教学效果可视化"],
    color: "bg-warm/10 text-warm border-warm/20",
  },
  {
    id: 6,
    phase: "教学融合",
    title: "AI融合学科教学实践",
    hours: 4,
    level: "进阶",
    desc: "将AI工具融入具体学科教学，设计AI增强的课堂教学方案",
    topics: ["语文学科AI融合", "数学学科AI融合", "英语学科AI融合", "跨学科AI项目"],
    color: "bg-teal/10 text-teal border-teal/20",
  },
  {
    id: 7,
    phase: "教学融合",
    title: "AI支持的差异化教学",
    hours: 3,
    level: "进阶",
    desc: "利用AI技术实现面向不同学习需求的差异化教学策略",
    topics: ["学习者画像构建", "自适应学习路径", "多语言教学支持", "特殊需求学生支持"],
    color: "bg-teal/10 text-teal border-teal/20",
  },
  {
    id: 8,
    phase: "教学融合",
    title: "AI赋能课堂评价",
    hours: 3,
    level: "进阶",
    desc: "运用AI工具创新课堂评价方式，实现形成性评价与总结性评价的有机结合",
    topics: ["AI自动评分系统", "学习过程性评价", "多元评价设计", "评价数据分析"],
    color: "bg-teal/10 text-teal border-teal/20",
  },
  {
    id: 9,
    phase: "反思提升",
    title: "AI时代的教师专业发展",
    hours: 2,
    level: "进阶",
    desc: "反思AI对教师角色的影响，规划AI时代的专业发展路径",
    topics: ["教师角色转型", "终身学习策略", "专业学习社区", "AI素养自评"],
    color: "bg-purple-100 text-purple-700 border-purple-200",
  },
  {
    id: 10,
    phase: "反思提升",
    title: "AI教育创新项目设计",
    hours: 4,
    level: "高级",
    desc: "独立设计AI教育创新项目，完成从构思到实施的全过程",
    topics: ["项目选题与设计", "实施方案制定", "效果评估设计", "成果展示与分享"],
    color: "bg-purple-100 text-purple-700 border-purple-200",
  },
  {
    id: 11,
    phase: "落地验证",
    title: "边疆校实地教学实践",
    hours: 8,
    level: "高级",
    desc: "在内蒙古等民族地区学校进行实地教学实践与效果验证",
    topics: ["实地调研方法", "教学实践记录", "师生反馈收集", "文化适应性调整"],
    color: "bg-rose-100 text-rose-700 border-rose-200",
  },
  {
    id: 12,
    phase: "落地验证",
    title: "培训效果评估与改进",
    hours: 3,
    level: "高级",
    desc: "基于柯氏四级评估模型，系统评估培训效果并提出改进建议",
    topics: ["反应层评估", "学习层评估", "行为层评估", "结果层评估"],
    color: "bg-rose-100 text-rose-700 border-rose-200",
  },
];

const phases = [
  { name: "基础认知", count: 2, hours: 5, color: "bg-ocean" },
  { name: "工具实操", count: 3, hours: 11, color: "bg-warm" },
  { name: "教学融合", count: 3, hours: 10, color: "bg-teal" },
  { name: "反思提升", count: 2, hours: 6, color: "bg-purple-600" },
  { name: "落地验证", count: 2, hours: 11, color: "bg-rose-600" },
];

const frameworks = [
  {
    name: "TPACK框架",
    desc: "整合技术、教学法与学科内容知识",
    icon: Layers,
  },
  {
    name: "柯氏四级评估",
    desc: "反应→学习→行为→结果的系统评估",
    icon: Target,
  },
  {
    name: "UNESCO AI-CFT",
    desc: "15项能力、5维度、3进阶层级",
    icon: GraduationCap,
  },
  {
    name: "SAMR模型",
    desc: "替代→增强→修改→重新定义",
    icon: Award,
  },
];

type PlaceholderKind = "lesson" | "slides";
interface PlaceholderState {
  module: (typeof modules)[number];
  kind: PlaceholderKind;
}

export default function Courses() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null);
  const [placeholder, setPlaceholder] = useState<PlaceholderState | null>(
    null
  );
  const [manifest, setManifest] = useState<Manifest>(EMPTY_MANIFEST);
  useEffect(() => {
    loadManifest().then(setManifest);
  }, []);
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;

  // 教案 / 课件预计上线时间（按阶段粗略估算）
  const expectedReleaseFor = (phase: string) => {
    switch (phase) {
      case "基础认知":
        return "2026 年 6 月";
      case "工具实操":
        return "2026 年 7-8 月";
      case "教学融合":
        return "2026 年 9-10 月";
      case "反思提升":
        return "2026 年 11 月";
      case "落地验证":
        return "2026 年 12 月（边疆校实践后定稿）";
      default:
        return "2026 年内";
    }
  };

  const filteredModules = selectedPhase
    ? modules.filter((m) => m.phase === selectedPhase)
    : modules;

  const totalHours = modules.reduce((sum, m) => sum + m.hours, 0);

  return (
    <div>
      {/* Header */}
      <section className="gradient-ocean py-14 md:py-20">
        <div className="container">
          <motion.div
            {...motionProps({
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
            })}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              培训课程体系
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              民族地区教师AI素养
              <br />
              系统化培训课程
            </h1>
            <p className="text-white/70 leading-relaxed">
              基于TPACK框架和UNESCO教师AI能力框架设计，共{modules.length}个模块、
              {totalHours}学时，覆盖从基础认知到落地验证的完整学习路径。
            </p>
            <a
              href="#course-resources"
              className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors"
            >
              <Play className="w-4 h-4" />
              跳到全部课程（{manifest.courses.length}）
            </a>
          </motion.div>
        </div>
      </section>

      {/* Theoretical Frameworks */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-6">
            理论框架支撑
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {frameworks.map((fw, i) => {
              const Icon = fw.icon;
              return (
                <motion.div
                  key={fw.name}
                  {...motionProps({
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.1 },
                  })}
                >
                  <Card className="h-full border-border/50 hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                        {fw.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{fw.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Phase Overview */}
      <section className="py-8 border-t border-b border-border/50 gradient-subtle">
        <div className="container">
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-sm font-medium text-foreground mr-2">
              学习阶段：
            </span>
            <Button
              variant={selectedPhase === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPhase(null)}
              className="text-xs"
            >
              全部 ({modules.length})
            </Button>
            {phases.map((phase) => (
              <Button
                key={phase.name}
                variant={selectedPhase === phase.name ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPhase(phase.name)}
                className="text-xs"
              >
                {phase.name} ({phase.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Progress Bar */}
      <section className="py-8">
        <div className="container">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-sm font-medium text-foreground">
              课程进度概览
            </span>
            <span className="text-xs text-muted-foreground">
              共 {totalHours} 学时
            </span>
          </div>
          <div className="flex h-3 rounded-full overflow-hidden bg-muted">
            {phases.map((phase) => (
              <div
                key={phase.name}
                className={`${phase.color} transition-all duration-500`}
                style={{ width: `${(phase.hours / totalHours) * 100}%` }}
                title={`${phase.name}: ${phase.hours}学时`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-3">
            {phases.map((phase) => (
              <div key={phase.name} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${phase.color}`} />
                <span className="text-xs text-muted-foreground">
                  {phase.name} ({phase.hours}h)
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module Cards */}
      <section className="py-8 pb-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredModules.map((mod, i) => (
              <motion.div
                key={mod.id}
                {...motionProps({
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: Math.min(i * 0.05, 0.4) },
                })}
              >
                <Card className="h-full border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">
                          M{String(mod.id).padStart(2, "0")}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${mod.color}`}
                        >
                          {mod.phase}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {mod.hours}h
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          {mod.level}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {mod.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {mod.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded-md bg-muted text-[11px] text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-border/50">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-xs h-8"
                        onClick={() =>
                          setPlaceholder({ module: mod, kind: "lesson" })
                        }
                      >
                        <Play className="w-3 h-3 mr-1" />
                        查看教案
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-xs h-8"
                        onClick={() =>
                          setPlaceholder({ module: mod, kind: "slides" })
                        }
                      >
                        <FileDown className="w-3 h-3 mr-1" />
                        下载课件
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Placeholder Dialog: 教案/课件即将上线 */}
      <Dialog
        open={placeholder !== null}
        onOpenChange={(open) => !open && setPlaceholder(null)}
      >
        <DialogContent className="max-w-md">
          {placeholder && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {placeholder.kind === "lesson" ? "教案正在编写中" : "课件正在制作中"}
                </DialogTitle>
                <DialogDescription className="text-left pt-2">
                  <span className="block text-foreground font-medium mb-2">
                    M{String(placeholder.module.id).padStart(2, "0")} ·{" "}
                    {placeholder.module.title}
                  </span>
                  <span className="block">
                    所属阶段：{placeholder.module.phase}（{placeholder.module.hours} 学时·
                    {placeholder.module.level}）
                  </span>
                  <span className="block mt-3">
                    本模块的{placeholder.kind === "lesson" ? "完整教案" : "配套课件"}
                    正在由项目组联合一线民族地区教师共同编写，
                    预计 <span className="font-medium text-primary">
                      {expectedReleaseFor(placeholder.module.phase)}
                    </span>{" "}
                    上线。
                  </span>
                  <span className="block mt-3 text-xs">
                    课程内容主题：
                    {placeholder.module.topics.join("、")}
                  </span>
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-full sm:w-auto"
                >
                  <Link href="/community">
                    <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                    去社区催更
                  </Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="w-full sm:w-auto gradient-ocean text-white border-0"
                >
                  <Link href="/community">
                    <Bell className="w-3.5 h-3.5 mr-1.5" />
                    订阅上线通知
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* 全部课程资源：扁平平铺，不做主观分类，可播放 / 下载 */}
      <div className="border-t border-border/50 gradient-subtle">
        <ResourceSection
          sectionId="course-resources"
          items={manifest.courses}
          manifest={manifest}
          title="全部课程"
          description="这里按素材原始顺序平铺全部课程视频，不做分类、不打标签。每项都可在线播放或下载，卡片内可展开配套资料（演示文稿、导读、原文、思维导图、成果图）。"
        />
      </div>
    </div>
  );
}
