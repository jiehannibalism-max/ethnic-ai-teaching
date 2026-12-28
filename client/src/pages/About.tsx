import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Info,
  GraduationCap,
  Users,
  Target,
  Heart,
  BookOpen,
  Award,
  MapPin,
  Calendar,
  Building,
  Lightbulb,
  ArrowRight,
  Mail,
  Globe2,
} from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const teamMembers = [
  {
    name: "解嘉怡",
    role: "项目负责人",
    dept: "教育学院",
    avatar: "解",
    desc: "负责项目整体规划、课程设计与协调推进",
  },
  {
    name: "魏顺平",
    role: "指导教师",
    dept: "教育学院",
    avatar: "魏",
    desc: "提供学术指导、研究方法论支持与质量把控",
  },
  {
    name: "团队成员",
    role: "课程开发",
    dept: "教育学院",
    avatar: "A",
    desc: "参与培训课程内容开发与教案编写",
  },
  {
    name: "团队成员",
    role: "技术支持",
    dept: "教育学院",
    avatar: "B",
    desc: "负责平台技术开发与AI工具集成",
  },
  {
    name: "团队成员",
    role: "调研执行",
    dept: "教育学院",
    avatar: "C",
    desc: "负责民族地区实地调研与数据收集",
  },
];

const milestones = [
  { date: "2025.01", event: "项目立项，获批大学生创新创业训练计划", icon: Award },
  { date: "2025.02", event: "完成文献综述与理论框架构建", icon: BookOpen },
  { date: "2025.03", event: "课程大纲设计与教案开发启动", icon: GraduationCap },
  { date: "2025.04", event: "AI教育公平平台上线", icon: Globe2 },
  { date: "2025.06", event: "课程体系初稿完成", icon: Target },
  { date: "2025.07", event: "内蒙古实地调研（计划）", icon: MapPin },
  { date: "2025.10", event: "边疆校落地验证（计划）", icon: Building },
  { date: "2026.03", event: "项目结题与成果推广（计划）", icon: Heart },
];

const projectHighlights = [
  {
    title: "理论驱动",
    desc: "基于TPACK框架、UNESCO AI-CFT、柯氏四级评估等成熟理论框架",
    icon: BookOpen,
  },
  {
    title: "需求导向",
    desc: "深入民族地区一线，了解教师真实需求与困境",
    icon: Target,
  },
  {
    title: "技术赋能",
    desc: "AI驱动的自动化工作流，降低平台运营门槛",
    icon: Lightbulb,
  },
  {
    title: "落地验证",
    desc: "在内蒙古等民族地区学校进行实地教学实践验证",
    icon: MapPin,
  },
];

export default function About() {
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
              <Info className="w-3.5 h-3.5" />
              关于项目
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              针对民族地区教师的
              <br />人工智能素养培训课程
              <br />开发与边疆校落地验证
            </h1>
            <p className="text-white/70 leading-relaxed">
              中央民族大学大学生创新创业训练计划项目，由教育学院团队承担，
              致力于为中国少数民族地区中小学教师开发系统化的AI素养培训课程，
              并在边疆学校进行落地验证。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="relative -mt-6 z-20">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectHighlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <motion.div
                  {...motionProps({
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.1 },
                  })}
                  key={h.title}
                >
                  <Card className="bg-white shadow-lg shadow-black/5 border-border/50">
                    <CardContent className="p-5 text-center">
                      <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center mx-auto mb-3">
                        <Icon className="w-5.5 h-5.5 text-primary" />
                      </div>
                      <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                        {h.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{h.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Background */}
      <section className="py-14 md:py-18">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-6">
              项目背景
            </h2>
            <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
              <p className="leading-relaxed">
                中国有56个民族，民族地区教师面临着独特的挑战：网络基础设施不足、
                语言障碍、文化差异、培训资源匮乏等多重困境。随着人工智能技术的快速发展，
                教师AI素养已成为教育数字化转型的关键要素。然而，现有的AI培训课程多面向城市教师设计，
                缺乏对民族地区特殊需求的关注。
              </p>
              <p className="leading-relaxed">
                2025年，教育部发布《数字化赋能教师发展行动》，提出六大行动推进教师数字素养提升；
                UNESCO发布《教师AI能力框架》，定义了教师在AI时代必须掌握的15项能力。
                这些政策和框架为我们的项目提供了重要的理论依据和方向指引。
              </p>
              <p className="leading-relaxed">
                本项目旨在填补这一空白，基于教育测量与评价、课程与教学论等教育学专业理论，
                结合国际先进框架，为民族地区教师量身定制AI素养培训课程，
                并通过在内蒙古等边疆学校的落地验证，确保课程的实效性和可推广性。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8 text-center">
            项目团队
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {teamMembers.map((member, i) => (
              <motion.div
                {...motionProps({
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.05 },
                })}
                key={member.name + i}
              >
                <Card className="h-full border-border/50 text-center">
                  <CardContent className="p-5">
                    <Avatar className="w-14 h-14 mx-auto mb-3">
                      <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-lg">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-display font-semibold text-foreground text-sm">
                      {member.name}
                    </h3>
                    <Badge variant="outline" className="text-[10px] mt-1 mb-2">
                      {member.role}
                    </Badge>
                    <p className="text-[11px] text-muted-foreground">
                      {member.dept}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-2">
                      {member.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-8 text-center">
            项目里程碑
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-6">
                {milestones.map((ms, i) => {
                  const Icon = ms.icon;
                  const isPast = ms.date <= "2025.04";
                  return (
                    <motion.div
                      {...motionProps({
                        initial: { opacity: 0, x: -16 },
                        whileInView: { opacity: 1, x: 0 },
                        viewport: { once: true },
                        transition: { delay: i * 0.05 },
                      })}
                      key={ms.date}
                      className="relative flex items-start gap-4 pl-12"
                    >
                      <div
                        className={`absolute left-4 top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                          isPast ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">
                            {ms.date}
                          </span>
                          {!isPast && (
                            <Badge variant="outline" className="text-[9px]">
                              计划中
                            </Badge>
                          )}
                        </div>
                        <p className={`text-sm ${isPast ? "text-foreground" : "text-muted-foreground"}`}>
                          {ms.event}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Info */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="border-border/50">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-ocean flex items-center justify-center shrink-0">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-foreground text-lg mb-2">
                      中央民族大学
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      中央民族大学是国家"双一流"建设高校，以民族教育研究为特色。
                      教育学院在民族教育、教师教育领域具有深厚的学术积淀，
                      为本项目提供了坚实的学术支撑和实践平台。
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        北京市海淀区中关村南大街27号
                      </div>
                      <div className="flex items-center gap-2">
                        <Building className="w-3.5 h-3.5 text-primary" />
                        教育学院
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-primary" />
                        大学生创新创业训练计划
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        2025年度项目
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-18">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">
              加入我们，共同推动教育公平
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              如果您是民族地区的一线教师、教育研究者、或关注教育公平的志愿者，
              欢迎通过以下方式参与我们的项目。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/community">
                <Button className="gradient-ocean text-white border-0">
                  <Users className="w-4 h-4 mr-1" />
                  加入教师社区
                </Button>
              </Link>
              <Link href="/courses">
                <Button variant="outline">
                  <BookOpen className="w-4 h-4 mr-1" />
                  浏览培训课程
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
