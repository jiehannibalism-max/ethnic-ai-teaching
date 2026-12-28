import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  BookOpen,
  FileText,
  Wrench,
  Globe2,
  Users,
  FlaskConical,
  ArrowRight,
  TrendingUp,
  School,
  Cpu,
  MapPin,
  Sparkles,
  Target,
  Lightbulb,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import { useImageWithFallback } from "@/hooks/useImageWithFallback";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HERO_IMG = `${import.meta.env.BASE_URL}images/hero-banner.svg`;
const TOOLS_IMG = `${import.meta.env.BASE_URL}images/tools-section.svg`;
const COMMUNITY_IMG = `${import.meta.env.BASE_URL}images/community-section.svg`;
const FALLBACK_IMG = `${import.meta.env.BASE_URL}og-image.svg`;

function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0, 0, 0.2, 1] as const },
  }),
};

const sections = [
  {
    icon: BookOpen,
    title: "培训课程体系",
    desc: "基于TPACK框架和柯氏四级评估模型，系统设计的12模块AI素养培训课程",
    href: "/courses",
    color: "bg-ocean/10 text-ocean",
  },
  {
    icon: FileText,
    title: "政策研究中心",
    desc: "追踪教育部数字化赋能六大行动、AI通识教育指南等最新政策动态",
    href: "/policy",
    color: "bg-warm/10 text-warm",
  },
  {
    icon: Wrench,
    title: "AI教学工具库",
    desc: "精选适合民族地区教师使用的AI工具集合，含操作指南与教学案例",
    href: "/tools",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Globe2,
    title: "国际视野对标",
    desc: "UNESCO教师AI能力框架、OECD数字教育展望、芬兰Elements of AI等",
    href: "/international",
    color: "bg-ocean/10 text-ocean",
  },
  {
    icon: Users,
    title: "教师学习社区",
    desc: "经验分享、教学讨论、资源协作的在线社区空间",
    href: "/community",
    color: "bg-warm/10 text-warm",
  },
  {
    icon: FlaskConical,
    title: "学术研究支撑",
    desc: "项目研究方法论、可发表期刊指南、发展路径规划",
    href: "/research",
    color: "bg-teal/10 text-teal",
  },
];

const stats = [
  { value: 56, suffix: "", label: "中国民族", icon: MapPin },
  { value: 698, suffix: "+", label: "调研教师样本", icon: School },
  { value: 15, suffix: "", label: "UNESCO AI能力维度", icon: Cpu },
  { value: 12, suffix: "", label: "培训课程模块", icon: BookOpen },
];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;
  const heroImg = useImageWithFallback(HERO_IMG, FALLBACK_IMG);
  const toolsImg = useImageWithFallback(TOOLS_IMG, FALLBACK_IMG);
  const communityImg = useImageWithFallback(COMMUNITY_IMG, FALLBACK_IMG);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg.src}
            alt="民族地区教师AI教学"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1B2D]/90 via-[#0F1B2D]/70 to-[#0F1B2D]/40" />
        </div>

        <div className="container relative z-10 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl">
            <motion.div
              {...motionProps({
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
              })}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                中央民族大学 大学生创新创业训练计划
              </div>
            </motion.div>

            <motion.h1
              {...motionProps({
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.1 },
              })}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
            >
              以AI赋能民族地区
              <br />
              <span className="text-[#E8733A]">教育公平</span>新未来
            </motion.h1>

            <motion.p
              {...motionProps({
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.2 },
              })}
              className="text-base md:text-lg text-white/70 leading-relaxed mb-8 max-w-xl"
            >
              面向中国少数民族地区中小学教师的人工智能素养培训课程开发与边疆校落地验证项目。
              通过系统化的课程设计、智能化的教学工具和持续性的社区支持，
              弥合数字鸿沟，推动教育公平。
            </motion.p>

            <motion.div
              {...motionProps({
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.3 },
              })}
              className="flex flex-wrap gap-3"
            >
              <Link href="/courses">
                <Button size="lg" className="gradient-warm text-white border-0 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-shadow">
                  探索培训课程
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white backdrop-blur-sm"
                >
                  了解项目详情
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-6 z-20">
        <div className="container">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-border/50 p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    {...motionProps({
                      custom: i,
                      initial: "hidden",
                      whileInView: "visible",
                      viewport: { once: true },
                      variants: fadeInUp,
                    })}
                    key={stat.label}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/8 mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="font-display text-2xl md:text-3xl font-bold text-foreground">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              {...motionProps({
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                variants: fadeInUp,
                custom: 0,
              })}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-medium mb-5">
                <Target className="w-3.5 h-3.5" />
                项目使命
              </div>
            </motion.div>
            <motion.h2
              {...motionProps({
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                variants: fadeInUp,
                custom: 1,
              })}
              className="font-display text-2xl md:text-3xl font-bold text-foreground mb-5"
            >
              让每一位民族地区教师
              <br className="hidden sm:block" />
              都能自信地拥抱AI时代
            </motion.h2>
            <motion.p
              {...motionProps({
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                variants: fadeInUp,
                custom: 2,
              })}
              className="text-muted-foreground leading-relaxed"
            >
              中国有56个民族，民族地区教师面临着网络基础设施不足、语言障碍、文化差异、培训资源匮乏等多重挑战。
              我们的项目基于教育测量与评价、课程与教学论的专业理论，结合UNESCO教师AI能力框架，
              为民族地区教师量身定制AI素养培训方案，通过"理论学习—工具实操—教学应用—反思提升"的闭环路径，
              帮助教师从AI的"旁观者"转变为"实践者"。
            </motion.p>
          </div>
        </div>
      </section>

      {/* Platform Sections Grid */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-medium mb-3">
                <Lightbulb className="w-3.5 h-3.5" />
                平台功能
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                六大核心模块
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sections.map((section, i) => {
              const Icon = section.icon;
              return (
                <motion.div
                  {...motionProps({
                    custom: i,
                    initial: "hidden",
                    whileInView: "visible",
                    viewport: { once: true },
                    variants: fadeInUp,
                  })}
                  key={section.title}
                >
                  <Link href={section.href}>
                    <Card className="group h-full border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer">
                      <CardContent className="p-6">
                        <div
                          className={`w-11 h-11 rounded-xl ${section.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}
                        >
                          <Icon className="w-5.5 h-5.5" />
                        </div>
                        <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {section.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {section.desc}
                        </p>
                        <div className="flex items-center gap-1 mt-4 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          进入模块
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Workflow Highlight */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              {...motionProps({
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
              })}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-warm/10 text-warm text-xs font-medium mb-4">
                <Cpu className="w-3.5 h-3.5" />
                AI驱动工作流
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-5">
                智能化内容管理
                <br />
                <span className="text-warm">自动化工作流引擎</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                平台内置AI驱动的自动化工作流，帮助项目团队高效管理内容更新。
                从政策追踪、新闻聚合到学术论文推荐，AI工作流可以自动完成信息筛选、分类和推送，
                让教育学专业的团队成员无需技术背景也能轻松运营平台。
              </p>

              <div className="space-y-3">
                {[
                  { icon: TrendingUp, text: "政策动态自动追踪与分类推送" },
                  { icon: Sparkles, text: "AI辅助内容筛选与质量评估" },
                  { icon: Target, text: "个性化学习路径智能推荐" },
                ].map((item, i) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-warm/8 flex items-center justify-center shrink-0">
                        <ItemIcon className="w-4 h-4 text-warm" />
                      </div>
                      <span className="text-sm text-foreground">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              {...motionProps({
                initial: { opacity: 0, x: 20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6, delay: 0.2 },
              })}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
                <img
                  src={toolsImg.src}
                  alt="AI教育工具集"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      AI自动化
                    </div>
                    <div className="text-xs text-muted-foreground">
                      零代码运营管理
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Preview */}
      <section className="py-16 md:py-20 gradient-subtle">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              {...motionProps({
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
              })}
              className="order-2 lg:order-1"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
                <img
                  src={communityImg.src}
                  alt="教师协作社区"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </motion.div>

            <motion.div
              {...motionProps({
                initial: { opacity: 0, x: 20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6, delay: 0.2 },
              })}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal/10 text-teal text-xs font-medium mb-4">
                <Users className="w-3.5 h-3.5" />
                教师社区
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-5">
                连接全国民族地区教师
                <br />
                <span className="text-teal">共建AI教学实践社区</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                借鉴GitHub的协作模式，为民族地区教师打造专属的学习与分享空间。
                教师可以在这里交流AI教学经验、分享教案资源、参与主题讨论，
                形成互助共进的专业学习共同体。
              </p>
              <Link href="/community">
                <Button className="gradient-teal text-white border-0">
                  加入教师社区
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="relative rounded-2xl overflow-hidden gradient-ocean p-10 md:p-14">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                加入我们，共同推动教育公平
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                无论您是民族地区的一线教师、教育研究者、还是关注教育公平的志愿者，
                都欢迎加入我们的平台，共同为民族地区教育数字化转型贡献力量。
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/courses">
                  <Button
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90"
                  >
                    开始学习
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    了解更多
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
