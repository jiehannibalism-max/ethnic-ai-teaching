import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Globe2,
  ExternalLink,
  Building,
  BookOpen,
  Users,
  Award,
  ArrowRight,
  Layers,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const INTL_IMG = `${import.meta.env.BASE_URL}images/hero-banner.svg`;

const frameworks = [
  {
    org: "UNESCO",
    name: "AI Competency Framework for Teachers",
    year: "2024",
    desc: "全球首个教师AI能力框架，定义教师在AI时代必须掌握的知识、技能和价值观。包含15项能力，分布在5个维度，设置3个进阶层级。",
    dimensions: [
      "以人为本的思维 (Human-centred Mindset)",
      "AI伦理 (Ethics of AI)",
      "AI基础与应用 (AI Foundations & Applications)",
      "AI教学法 (AI Pedagogy)",
      "AI促进专业学习 (AI for Professional Learning)",
    ],
    levels: ["获取 (Acquire)", "深化 (Deepen)", "创造 (Create)"],
    url: "https://www.unesco.org/en/articles/ai-competency-framework-teachers",
    color: "border-blue-200 bg-blue-50/50",
  },
  {
    org: "OECD",
    name: "AILit Framework & Digital Education Outlook",
    year: "2025-2026",
    desc: "OECD推出的AI素养框架(AILit)面向中小学生的知识、技能和态度，同时《数字教育展望2026》探索生成式AI在教育中的应用和教师数字能力的正式发展路径。",
    dimensions: [
      "AI知识与理解",
      "AI技能与实践",
      "AI态度与价值观",
      "批判性AI思维",
    ],
    levels: ["基础认知", "应用实践", "批判创新"],
    url: "https://www.oecd.org/en/topics/digital-education.html",
    color: "border-teal-200 bg-teal-50/50",
  },
  {
    org: "欧盟",
    name: "DigCompEdu Framework",
    year: "2017/更新中",
    desc: "欧盟教育者数字能力框架，为教育工作者的数字能力提供全面的参考标准，涵盖6大领域22项能力。",
    dimensions: [
      "专业参与 (Professional Engagement)",
      "数字资源 (Digital Resources)",
      "教学与学习 (Teaching & Learning)",
      "评估 (Assessment)",
      "赋能学习者 (Empowering Learners)",
      "促进学习者数字能力 (Facilitating Learners' Digital Competence)",
    ],
    levels: ["新手 (A1)", "探索者 (A2)", "整合者 (B1)", "专家 (B2)", "领导者 (C1)", "先驱者 (C2)"],
    url: "https://joint-research-centre.ec.europa.eu/digcompedu_en",
    color: "border-indigo-200 bg-indigo-50/50",
  },
];

const countryPractices = [
  {
    country: "芬兰",
    flag: "🇫🇮",
    program: "Elements of AI",
    desc: "全民AI教育项目，提供免费在线课程，已覆盖170+国家。将AI素养教育纳入国民教育体系，教师培训与AI素养紧密结合。",
    highlights: ["全民免费", "170+国家覆盖", "教师优先"],
    url: "https://www.elementsofai.com/",
  },
  {
    country: "韩国",
    flag: "🇰🇷",
    program: "AI教育全面推进计划",
    desc: "计划2026年前为所有层级教师提供AI教育培训，大规模投资教师AI准备度。开发AI数字教科书，推进智慧教育。",
    highlights: ["全员培训", "AI教科书", "大规模投资"],
    url: "https://www.moe.go.kr/",
  },
  {
    country: "新加坡",
    flag: "🇸🇬",
    program: "AI for Education (AI4E)",
    desc: "将AI融入教育系统的国家战略，为教师提供系统化的AI培训路径，开发适应性学习平台。",
    highlights: ["国家战略", "系统化培训", "适应性学习"],
    url: "https://www.moe.gov.sg/",
  },
  {
    country: "美国",
    flag: "🇺🇸",
    program: "ISTE Standards + AI Guidance",
    desc: "国际教育技术协会(ISTE)将AI相关能力嵌入教师标准，教育部发布AI教育使用指南，强调负责任的AI使用。",
    highlights: ["ISTE标准", "联邦指南", "负责任AI"],
    url: "https://www.iste.org/",
  },
  {
    country: "英国",
    flag: "🇬🇧",
    program: "AI in Education Programme",
    desc: "教育部与Alan Turing研究所合作，开展AI教育研究项目，为教师提供AI教学资源和专业发展支持。",
    highlights: ["研究驱动", "Turing合作", "教师资源"],
    url: "https://www.gov.uk/government/organisations/department-for-education",
  },
  {
    country: "日本",
    flag: "🇯🇵",
    program: "GIGA School构想 + AI战略",
    desc: "通过GIGA School计划实现一人一台设备，在此基础上推进AI教育，重点关注教师的AI应用能力提升。",
    highlights: ["一人一机", "AI战略", "渐进推进"],
    url: "https://www.mext.go.jp/",
  },
];

const benchmarkTable = [
  { dimension: "框架完整性", china: "★★★☆", unesco: "★★★★★", finland: "★★★★", korea: "★★★★" },
  { dimension: "教师培训覆盖", china: "★★☆☆", unesco: "N/A", finland: "★★★★★", korea: "★★★★" },
  { dimension: "民族/弱势群体关注", china: "★★★☆", unesco: "★★★★", finland: "★★★☆", korea: "★★☆☆" },
  { dimension: "实践落地程度", china: "★★☆☆", unesco: "★★★☆", finland: "★★★★★", korea: "★★★★" },
  { dimension: "评估体系完善", china: "★★★☆", unesco: "★★★★", finland: "★★★★", korea: "★★★☆" },
  { dimension: "技术基础设施", china: "★★★☆", unesco: "N/A", finland: "★★★★★", korea: "★★★★★" },
];

export default function International() {
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0">
          <img src={INTL_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D]/95 via-[#0F1B2D]/70 to-[#0F1B2D]/50" />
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
              <Globe2 className="w-3.5 h-3.5" />
              国际视野对标
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              全球AI教育框架
              <br />与各国实践对标
            </h1>
            <p className="text-white/70 leading-relaxed">
              对标UNESCO、OECD、欧盟等国际组织的教师AI能力框架，
              梳理芬兰、韩国、新加坡等国家的AI教育实践，
              为我国民族地区教师AI素养培训提供国际参照。
            </p>
          </motion.div>
        </div>
      </section>

      {/* International Frameworks */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8">
            国际教师AI能力框架
          </h2>
          <div className="space-y-6">
            {frameworks.map((fw, i) => (
              <motion.div
                {...motionProps({
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.1 },
                })}
                key={fw.org}
              >
                <Card className={`border ${fw.color}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="text-xs font-semibold">
                            {fw.org}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {fw.year}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-lg text-foreground mb-2">
                          {fw.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {fw.desc}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => window.open(fw.url, "_blank")}
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          查看详情
                        </Button>
                      </div>
                      <div className="lg:w-80 space-y-4">
                        <div>
                          <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-primary" />
                            核心维度
                          </h4>
                          <div className="space-y-1">
                            {fw.dimensions.map((d) => (
                              <div
                                key={d}
                                className="text-[11px] text-muted-foreground px-2 py-1 rounded bg-white/80"
                              >
                                {d}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-warm" />
                            进阶层级
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {fw.levels.map((l, li) => (
                              <Badge
                                key={l}
                                variant="outline"
                                className="text-[10px]"
                              >
                                L{li + 1}: {l}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Country Practices */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8">
            各国AI教育实践
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {countryPractices.map((cp, i) => (
              <motion.div
                {...motionProps({
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.05 },
                })}
                key={cp.country}
              >
                <Card className="h-full border-border/50 hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{cp.flag}</span>
                      <div>
                        <h3 className="font-display font-semibold text-foreground text-sm">
                          {cp.country}
                        </h3>
                        <span className="text-[11px] text-muted-foreground">
                          {cp.program}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {cp.desc}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {cp.highlights.map((h) => (
                        <Badge
                          key={h}
                          variant="outline"
                          className="text-[10px] bg-primary/5"
                        >
                          {h}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs h-7 p-0 text-primary"
                      onClick={() => window.open(cp.url, "_blank")}
                    >
                      了解更多
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmark Comparison Table */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8">
            对标比较矩阵
          </h2>
          <Card className="border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left p-4 font-display font-semibold text-foreground">
                      评估维度
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-foreground">
                      中国
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-foreground">
                      UNESCO
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-foreground">
                      芬兰
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-foreground">
                      韩国
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {benchmarkTable.map((row, i) => (
                    <tr
                      key={row.dimension}
                      className={i % 2 === 0 ? "bg-white" : "bg-muted/20"}
                    >
                      <td className="p-4 font-medium text-foreground">
                        {row.dimension}
                      </td>
                      <td className="p-4 text-center">{row.china}</td>
                      <td className="p-4 text-center">{row.unesco}</td>
                      <td className="p-4 text-center">{row.finland}</td>
                      <td className="p-4 text-center">{row.korea}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <p className="text-xs text-muted-foreground mt-3">
            注：评级基于公开资料综合评估，仅供参考。★代表相对水平，非绝对评分。
          </p>
        </div>
      </section>
    </div>
  );
}
