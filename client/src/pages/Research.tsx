import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FlaskConical,
  BookOpen,
  FileText,
  ExternalLink,
  TrendingUp,
  Target,
  Lightbulb,
  GraduationCap,
  BarChart3,
  ArrowRight,
  Calendar,
  Building,
} from "lucide-react";
import { toast } from "sonner";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const papers = [
  {
    title: "教师人工智能素养：内涵、框架与培养路径",
    authors: "王佑镁, 柳晨晨, 胡玮",
    journal: "开放教育研究",
    year: "2023",
    impact: "CSSCI",
    abstract: "系统梳理教师AI素养的概念内涵，构建包含AI知识、AI技能、AI思维和AI伦理四个维度的教师AI素养框架，并提出\"认知—实践—反思\"三阶段培养路径。",
    tags: ["AI素养框架", "教师发展", "培养路径"],
    relevance: "核心参考",
  },
  {
    title: "民族地区教师数字素养现状与提升策略研究",
    authors: "张敏, 李芳",
    journal: "民族教育研究",
    year: "2024",
    impact: "CSSCI",
    abstract: "基于对西南民族地区698名中小学教师的调查，发现教师数字素养整体偏低，存在显著的城乡差异和民族差异，提出分层分类的提升策略。",
    tags: ["民族地区", "数字素养", "实证研究"],
    relevance: "核心参考",
  },
  {
    title: "TPACK框架下教师AI教学能力发展模型研究",
    authors: "闫寒冰, 魏非",
    journal: "电化教育研究",
    year: "2024",
    impact: "CSSCI",
    abstract: "将TPACK框架与AI教学能力相结合，构建教师AI教学能力发展模型，提出技术知识、教学法知识和学科内容知识与AI的整合路径。",
    tags: ["TPACK", "AI教学能力", "发展模型"],
    relevance: "重要参考",
  },
  {
    title: "UNESCO AI Competency Framework for Teachers: Implications for Developing Countries",
    authors: "Miao, F., Holmes, W.",
    journal: "UNESCO Working Paper",
    year: "2024",
    impact: "国际",
    abstract: "分析UNESCO教师AI能力框架对发展中国家的启示，强调文化适应性和基础设施约束下的框架本土化策略。",
    tags: ["UNESCO", "发展中国家", "本土化"],
    relevance: "重要参考",
  },
  {
    title: "生成式人工智能时代的教师专业发展：挑战与机遇",
    authors: "祝智庭, 胡姣",
    journal: "中国电化教育",
    year: "2024",
    impact: "CSSCI",
    abstract: "探讨ChatGPT等生成式AI对教师专业发展带来的挑战与机遇，提出教师需要从\"知识传递者\"转向\"学习设计师\"的角色转型。",
    tags: ["生成式AI", "教师角色", "专业发展"],
    relevance: "重要参考",
  },
  {
    title: "教育数字化转型中的教师培训效果评估——基于柯氏四级模型",
    authors: "杨宗凯, 吴砥",
    journal: "华东师范大学学报(教育科学版)",
    year: "2023",
    impact: "CSSCI",
    abstract: "运用柯氏四级评估模型系统评估教育数字化转型中教师培训的效果，从反应、学习、行为、结果四个层面构建评估指标体系。",
    tags: ["柯氏模型", "培训评估", "数字化转型"],
    relevance: "方法参考",
  },
];

const journals = [
  {
    name: "开放教育研究",
    type: "CSSCI",
    focus: "远程教育、教育技术、开放教育",
    fit: "教师AI素养框架、培训课程设计",
    difficulty: "高",
  },
  {
    name: "电化教育研究",
    type: "CSSCI",
    focus: "教育技术理论与应用",
    fit: "AI教学工具应用、TPACK研究",
    difficulty: "高",
  },
  {
    name: "中国电化教育",
    type: "CSSCI",
    focus: "教育信息化政策与实践",
    fit: "政策分析、教育数字化转型",
    difficulty: "高",
  },
  {
    name: "民族教育研究",
    type: "CSSCI",
    focus: "民族教育理论与实践",
    fit: "民族地区教师发展、文化适应性",
    difficulty: "中高",
  },
  {
    name: "现代教育技术",
    type: "CSSCI扩展",
    focus: "教育技术应用研究",
    fit: "AI工具教学应用、实证研究",
    difficulty: "中",
  },
  {
    name: "教师教育研究",
    type: "CSSCI",
    focus: "教师教育与专业发展",
    fit: "教师培训模式、专业发展路径",
    difficulty: "中高",
  },
  {
    name: "Computers & Education",
    type: "SSCI Q1",
    focus: "计算机与教育交叉研究",
    fit: "AI教育实证研究（英文）",
    difficulty: "高",
  },
  {
    name: "教育研究",
    type: "CSSCI顶刊",
    focus: "教育学综合",
    fit: "教育公平、教育政策研究",
    difficulty: "极高",
  },
];

const researchDirections = [
  {
    title: "民族地区教师AI素养现状调查与影响因素分析",
    type: "实证研究",
    method: "问卷调查 + 结构方程模型",
    desc: "设计教师AI素养量表，对多个民族地区教师进行大规模调查，分析影响因素及其作用机制。",
    journals: ["民族教育研究", "电化教育研究"],
  },
  {
    title: "基于TPACK框架的民族地区教师AI培训课程设计研究",
    type: "设计研究",
    method: "设计型研究(DBR)",
    desc: "运用设计型研究方法，迭代开发和优化面向民族地区教师的AI素养培训课程。",
    journals: ["开放教育研究", "现代教育技术"],
  },
  {
    title: "培训课程对民族地区教师AI教学行为的影响——准实验研究",
    type: "实验研究",
    method: "准实验设计 + 柯氏四级评估",
    desc: "采用准实验设计，对比实验组和控制组教师在培训前后的AI教学行为变化。",
    journals: ["教师教育研究", "华东师范大学学报"],
  },
  {
    title: "UNESCO教师AI能力框架的中国本土化——以民族地区为例",
    type: "比较研究",
    method: "文献分析 + 德尔菲法",
    desc: "对比分析UNESCO框架与中国教师数字素养标准，提出适合民族地区的本土化框架。",
    journals: ["比较教育研究", "中国电化教育"],
  },
  {
    title: "AI赋能民族地区双语教学的效果研究",
    type: "行动研究",
    method: "行动研究 + 混合方法",
    desc: "在民族地区学校开展AI辅助双语教学行动研究，探索AI在多语言教学环境中的应用模式。",
    journals: ["民族教育研究", "Computers & Education"],
  },
];

const developmentPath = [
  {
    phase: "第一阶段",
    period: "2025.03-2025.06",
    title: "基础研究与课程开发",
    tasks: ["完成文献综述", "设计课程大纲", "开发培训教案", "搭建平台原型"],
    output: "课程体系初稿 + 平台MVP",
  },
  {
    phase: "第二阶段",
    period: "2025.07-2025.09",
    title: "实地调研与课程优化",
    tasks: ["内蒙古实地调研", "教师需求访谈", "课程迭代优化", "工具库完善"],
    output: "调研报告 + 优化课程",
  },
  {
    phase: "第三阶段",
    period: "2025.10-2025.12",
    title: "落地验证与效果评估",
    tasks: ["边疆校教学实践", "培训效果评估", "数据分析", "论文撰写"],
    output: "实践报告 + 学术论文",
  },
  {
    phase: "第四阶段",
    period: "2026.01-2026.03",
    title: "成果总结与推广",
    tasks: ["项目结题报告", "成果展示", "模式推广", "后续规划"],
    output: "结题报告 + 推广方案",
  },
];

export default function Research() {
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;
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
              <FlaskConical className="w-3.5 h-3.5" />
              学术研究支撑
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              研究方法论与
              <br />学术发展路径
            </h1>
            <p className="text-white/70 leading-relaxed">
              为项目团队提供学术研究支撑，包括核心文献推荐、可发表期刊指南、
              研究方向建议和项目发展路径规划，助力从创新训练项目到学术成果的转化。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container">
          <Tabs defaultValue="papers" className="w-full">
            <TabsList className="mb-8 bg-muted/50 flex-wrap h-auto gap-1 p-1">
              <TabsTrigger value="papers" className="gap-1.5 text-xs">
                <BookOpen className="w-3.5 h-3.5" />
                核心文献
              </TabsTrigger>
              <TabsTrigger value="journals" className="gap-1.5 text-xs">
                <FileText className="w-3.5 h-3.5" />
                期刊指南
              </TabsTrigger>
              <TabsTrigger value="directions" className="gap-1.5 text-xs">
                <Lightbulb className="w-3.5 h-3.5" />
                研究方向
              </TabsTrigger>
              <TabsTrigger value="roadmap" className="gap-1.5 text-xs">
                <TrendingUp className="w-3.5 h-3.5" />
                发展路径
              </TabsTrigger>
            </TabsList>

            {/* Core Papers */}
            <TabsContent value="papers">
              <div className="space-y-4">
                {papers.map((paper, i) => (
                  <motion.div
                    {...motionProps({
                      initial: { opacity: 0, y: 12 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { delay: i * 0.05 },
                    })}
                    key={paper.title}
                  >
                    <Card className="border-border/50 hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
                            <BookOpen className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <Badge
                                variant="outline"
                                className={`text-[10px] ${
                                  paper.relevance === "核心参考"
                                    ? "bg-red-50 text-red-700 border-red-200"
                                    : paper.relevance === "重要参考"
                                    ? "bg-blue-50 text-blue-700 border-blue-200"
                                    : "bg-green-50 text-green-700 border-green-200"
                                }`}
                              >
                                {paper.relevance}
                              </Badge>
                              <Badge variant="outline" className="text-[10px]">
                                {paper.impact}
                              </Badge>
                              <span className="text-[11px] text-muted-foreground">
                                {paper.year}
                              </span>
                            </div>
                            <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                              {paper.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-2">
                              {paper.authors} · {paper.journal}
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                              {paper.abstract}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {paper.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Journal Guide */}
            <TabsContent value="journals">
              <Card className="border-border/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-left p-4 font-display font-semibold text-foreground">期刊名称</th>
                        <th className="text-center p-4 font-display font-semibold text-foreground">级别</th>
                        <th className="text-left p-4 font-display font-semibold text-foreground">研究方向</th>
                        <th className="text-left p-4 font-display font-semibold text-foreground">适合选题</th>
                        <th className="text-center p-4 font-display font-semibold text-foreground">难度</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journals.map((j, i) => (
                        <tr key={j.name} className={i % 2 === 0 ? "bg-white" : "bg-muted/20"}>
                          <td className="p-4 font-medium text-foreground">{j.name}</td>
                          <td className="p-4 text-center">
                            <Badge variant="outline" className="text-[10px]">{j.type}</Badge>
                          </td>
                          <td className="p-4 text-xs text-muted-foreground">{j.focus}</td>
                          <td className="p-4 text-xs text-muted-foreground">{j.fit}</td>
                          <td className="p-4 text-center">
                            <Badge
                              variant="outline"
                              className={`text-[10px] ${
                                j.difficulty === "极高"
                                  ? "bg-red-50 text-red-700 border-red-200"
                                  : j.difficulty === "高"
                                  ? "bg-amber-50 text-amber-700 border-amber-200"
                                  : "bg-green-50 text-green-700 border-green-200"
                              }`}
                            >
                              {j.difficulty}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            {/* Research Directions */}
            <TabsContent value="directions">
              <div className="space-y-4">
                {researchDirections.map((rd, i) => (
                  <motion.div
                    {...motionProps({
                      initial: { opacity: 0, y: 12 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { delay: i * 0.05 },
                    })}
                    key={rd.title}
                  >
                    <Card className="border-border/50 hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">
                            {rd.type}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">
                            {rd.method}
                          </Badge>
                        </div>
                        <h3 className="font-display font-semibold text-foreground mb-2">
                          {rd.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                          {rd.desc}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <FileText className="w-3 h-3" />
                          <span>推荐投稿：</span>
                          {rd.journals.map((j, ji) => (
                            <span key={j}>
                              <span className="text-primary font-medium">{j}</span>
                              {ji < rd.journals.length - 1 && " / "}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Development Roadmap */}
            <TabsContent value="roadmap">
              <div className="space-y-6">
                {developmentPath.map((phase, i) => (
                  <motion.div
                    {...motionProps({
                      initial: { opacity: 0, x: -16 },
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true },
                      transition: { delay: i * 0.1 },
                    })}
                    key={phase.phase}
                  >
                    <Card className="border-border/50 overflow-hidden">
                      <div className="flex">
                        <div className="w-2 bg-primary shrink-0" />
                        <CardContent className="p-5 flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-lg gradient-ocean flex items-center justify-center text-white text-xs font-bold">
                              {i + 1}
                            </div>
                            <div>
                              <h3 className="font-display font-semibold text-foreground text-sm">
                                {phase.phase}：{phase.title}
                              </h3>
                              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {phase.period}
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-xs font-semibold text-foreground mb-2">
                                核心任务
                              </h4>
                              <ul className="space-y-1">
                                {phase.tasks.map((task) => (
                                  <li key={task} className="text-xs text-muted-foreground flex items-center gap-1.5">
                                    <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                                    {task}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold text-foreground mb-2">
                                预期产出
                              </h4>
                              <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2">
                                {phase.output}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
