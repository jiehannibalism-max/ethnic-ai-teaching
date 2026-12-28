import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Calendar,
  ExternalLink,
  Building2,
  TrendingUp,
  BookOpen,
  Shield,
  Landmark,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const POLICY_IMG = `${import.meta.env.BASE_URL}images/hero-banner.svg`;

const nationalPolicies = [
  {
    title: "数字化赋能教师发展行动",
    issuer: "教育部办公厅",
    date: "2025年7月",
    code: "教师厅函〔2025〕13号",
    summary: "聚焦集成化、智能化、国际化，提出六大行动：教师数字素养提升、数字赋能教育教学改革、教师发展模式数字转型、教师发展数字资源供给、教师发展数字治理、数字教育教师国际合作。目标3至5年教师数字素养全面提升。",
    tags: ["数字素养", "六大行动", "教师发展"],
    importance: "核心",
    url: "http://www.moe.gov.cn/",
  },
  {
    title: "中小学人工智能通识教育指南",
    issuer: "教育部基础教育教学指导委员会",
    date: "2025年5月",
    code: "",
    summary: "构建\"知识—技能—思维—价值观\"四位一体的AI通识教育框架，分学段设计：小学（兴趣培养）→初中（技术原理）→高中（系统探究），首次系统性提出中小学AI通识教育体系。",
    tags: ["AI通识教育", "分学段设计", "四位一体"],
    importance: "核心",
    url: "http://www.moe.gov.cn/",
  },
  {
    title: "教师数字素养标准",
    issuer: "教育部",
    date: "2022年12月",
    code: "JY/T 0646-2022",
    summary: "行业标准，定义教师数字素养五个维度：数字化意识、数字技术知识与技能、数字化应用、数字社会责任、专业发展。为教师数字能力评估提供标准化框架。",
    tags: ["行业标准", "五维度", "评估框架"],
    importance: "基础",
    url: "http://www.moe.gov.cn/",
  },
  {
    title: "首批184个中小学AI教育基地",
    issuer: "教育部",
    date: "2025年2月",
    code: "",
    summary: "遴选184所中小学作为AI教育基地，要求基地校\"探索教师人工智能素养培育模式\"，首次明确教师培训的示范责任。",
    tags: ["AI教育基地", "示范校", "教师培训"],
    importance: "重要",
    url: "http://www.moe.gov.cn/",
  },
  {
    title: "中小学生成式人工智能使用指南",
    issuer: "教育部",
    date: "2025年5月",
    code: "",
    summary: "分学段规范生成式AI使用：小学禁止独自使用开放式内容生成功能；初中适度探索生成内容的逻辑性分析；高中允许结合技术原理开展探究。",
    tags: ["生成式AI", "使用规范", "分学段"],
    importance: "重要",
    url: "http://www.moe.gov.cn/",
  },
  {
    title: "国家中小学智慧教育平台全域应用",
    issuer: "教育部",
    date: "2024年",
    code: "",
    summary: "推进西藏、内蒙古、青海、宁夏、新疆五省份和兵团实施国家中小学智慧教育平台全域应用，助推民族地区深入实施国家教育数字化战略。",
    tags: ["智慧教育平台", "民族地区", "全域应用"],
    importance: "重要",
    url: "https://www.smartedu.cn/",
  },
];

const localPractices = [
  {
    region: "四川省",
    title: "虚拟教研室赋能民族地区教师发展",
    desc: "通过虚拟教研室模式，解决民族地区教师数字素养不足和设备闲置的结构性困境，实现跨区域教研协作。",
    source: "四川省教育厅",
  },
  {
    region: "内蒙古",
    title: "国家智慧教育平台全域应用试点",
    desc: "在全区范围内推进智慧教育平台应用，重点培训牧区教师的数字化教学能力。",
    source: "内蒙古教育厅",
  },
  {
    region: "新疆",
    title: "双语教师数字素养提升工程",
    desc: "针对双语教学环境，开发适配维吾尔语、哈萨克语等多语言的数字教学资源。",
    source: "新疆教育厅",
  },
  {
    region: "西藏",
    title: "高海拔地区远程教研网络",
    desc: "利用卫星网络和5G技术，为高海拔偏远学校提供远程教研支持和教师培训。",
    source: "西藏教育厅",
  },
  {
    region: "青海",
    title: "三江源地区教育信息化推进",
    desc: "在三江源生态保护区学校推进教育信息化，结合生态教育与数字技术融合教学。",
    source: "青海省教育厅",
  },
  {
    region: "宁夏",
    title: "\"互联网+教育\"示范区建设",
    desc: "作为全国首个\"互联网+教育\"示范区，探索AI赋能教师专业发展的宁夏模式。",
    source: "宁夏教育厅",
  },
];

const timeline = [
  { year: "2022.12", event: "《教师数字素养》行业标准发布", type: "标准" },
  { year: "2023.07", event: "《生成式人工智能服务管理暂行办法》发布", type: "法规" },
  { year: "2024.03", event: "政府工作报告首提\"AI+\"行动", type: "战略" },
  { year: "2024.09", event: "全国教育大会召开，强调教育数字化", type: "会议" },
  { year: "2025.02", event: "首批184个中小学AI教育基地公布", type: "实施" },
  { year: "2025.05", event: "AI通识教育指南和生成式AI使用指南发布", type: "指南" },
  { year: "2025.07", event: "数字化赋能教师发展六大行动发布", type: "行动" },
  { year: "2025.12", event: "\"十四五\"教育数字化收官评估", type: "评估" },
];

export default function Policy() {
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0">
          <img src={POLICY_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1B2D]/95 via-[#0F1B2D]/80 to-[#0F1B2D]/60" />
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
              <FileText className="w-3.5 h-3.5" />
              政策研究中心
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              教育数字化政策追踪
              <br />与民族地区实践
            </h1>
            <p className="text-white/70 leading-relaxed">
              系统梳理国家教育数字化战略、教师AI素养相关政策文件，
              追踪民族地区教育信息化实践进展，为项目提供政策依据和方向指引。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policy Timeline */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8">
            政策发展时间线
          </h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <motion.div
                  {...motionProps({
                    initial: { opacity: 0, x: i % 2 === 0 ? -20 : 20 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.05 },
                  })}
                  key={item.year}
                  className={`relative flex items-center gap-4 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`hidden md:block flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                    <Card className="inline-block border-border/50">
                      <CardContent className="p-4">
                        <Badge variant="outline" className="text-[10px] mb-2">
                          {item.type}
                        </Badge>
                        <p className="text-sm text-foreground">{item.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-white shadow-sm z-10" />
                  <div className="flex-1 pl-10 md:pl-0">
                    <span className="text-xs font-mono text-muted-foreground">
                      {item.year}
                    </span>
                    <div className="md:hidden mt-1">
                      <Badge variant="outline" className="text-[10px] mb-1">
                        {item.type}
                      </Badge>
                      <p className="text-sm text-foreground">{item.event}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <Tabs defaultValue="national" className="w-full">
            <TabsList className="mb-8 bg-white/80">
              <TabsTrigger value="national" className="gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                国家政策
              </TabsTrigger>
              <TabsTrigger value="local" className="gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                地方实践
              </TabsTrigger>
            </TabsList>

            <TabsContent value="national">
              <div className="space-y-4">
                {nationalPolicies.map((policy, i) => (
                  <motion.div
                    {...motionProps({
                      initial: { opacity: 0, y: 12 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { delay: i * 0.05 },
                    })}
                    key={policy.title}
                  >
                    <Card className="border-border/50 hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                className={`text-[10px] ${
                                  policy.importance === "核心"
                                    ? "bg-red-100 text-red-700 border-red-200"
                                    : policy.importance === "基础"
                                    ? "bg-blue-100 text-blue-700 border-blue-200"
                                    : "bg-amber-100 text-amber-700 border-amber-200"
                                }`}
                                variant="outline"
                              >
                                {policy.importance}
                              </Badge>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {policy.date}
                              </span>
                            </div>
                            <h3 className="font-display font-semibold text-foreground mb-1">
                              {policy.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-2">
                              {policy.issuer}
                              {policy.code && ` · ${policy.code}`}
                            </p>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                              {policy.summary}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {policy.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-md bg-muted text-[11px] text-muted-foreground"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="shrink-0 text-xs"
                            onClick={() => window.open(policy.url, "_blank")}
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            查看原文
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="local">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {localPractices.map((practice, i) => (
                  <motion.div
                    {...motionProps({
                      initial: { opacity: 0, y: 12 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { delay: i * 0.05 },
                    })}
                    key={practice.region}
                  >
                    <Card className="h-full border-border/50 hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <Badge variant="outline" className="text-[10px] mb-3 bg-teal/8 text-teal border-teal/20">
                          {practice.region}
                        </Badge>
                        <h3 className="font-display font-semibold text-foreground text-sm mb-2">
                          {practice.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                          {practice.desc}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          来源：{practice.source}
                        </p>
                      </CardContent>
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
