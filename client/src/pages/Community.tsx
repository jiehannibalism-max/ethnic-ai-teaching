import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Users,
  MessageCircle,
  Heart,
  Share2,
  BookOpen,
  Lightbulb,
  HelpCircle,
  Megaphone,
  Pin,
  Clock,
  ThumbsUp,
  Eye,
  PenLine,
} from "lucide-react";
import { toast } from "sonner";
import { useState, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { STORAGE_KEYS } from "@/lib/storage";

const COMMUNITY_IMG = `${import.meta.env.BASE_URL}images/community-section.svg`;

interface Discussion {
  id: number;
  pinned: boolean;
  category: string;
  title: string;
  author: string;
  avatar: string;
  time: string;
  replies: number;
  views: number;
  likes: number;
  preview: string;
  /** 完整正文，详情 Dialog 展示。preview 之外的部分由初始数据带；用户新发的帖子也会写满。 */
  content?: string;
}

const initialDiscussions: Discussion[] = [
  {
    id: 1,
    pinned: true,
    category: "公告",
    title: "欢迎加入AI教育公平平台教师社区！",
    author: "平台管理员",
    avatar: "管",
    time: "2025-03-01",
    replies: 24,
    views: 356,
    likes: 45,
    preview:
      "亲爱的老师们，欢迎来到AI教育公平平台教师社区。这里是一个专为民族地区教师打造的学习交流空间...",
    content:
      "亲爱的老师们：\n\n欢迎来到AI教育公平平台教师社区！这里是一个专为民族地区教师打造的学习与交流空间。\n\n本社区围绕四个目标建设：\n1. 经验分享 —— 一线 AI 教学实践与反思\n2. 资源共享 —— 教案、工具、案例的协同沉淀\n3. 互助答疑 —— 任何关于 AI 工具上手、教学落地的问题\n4. 主题讨论 —— 教育公平、AI 伦理、民族文化融合等话题\n\n请大家遵守《社区公约》（页面底部），尊重彼此，分享真实经验。期待与你共建。",
  },
  {
    id: 2,
    pinned: true,
    category: "资源",
    title: "【资源汇总】民族地区教师AI教学资源包（持续更新）",
    author: "解嘉怡",
    avatar: "解",
    time: "2025-03-05",
    replies: 18,
    views: 289,
    likes: 38,
    preview:
      "整理了一份适合民族地区教师使用的AI教学资源包，包含教案模板、工具指南、视频教程等...",
    content:
      "整理了一份适合民族地区教师使用的 AI 教学资源包，本帖会持续更新，欢迎大家在评论区补充。\n\n【一、教案模板】\n· 双语教学教案模板（汉-藏 / 汉-蒙 / 汉-维）\n· AI 融合学科教案模板（语文 / 数学 / 英语）\n· 课后反思模板（柯氏四级评估对应）\n\n【二、工具指南】\n· 文心一言民族地区使用指南\n· DeepSeek-V3 教学场景提示词集\n· Coze 零代码搭建教学助手手册\n\n【三、视频教程】\n· 「30 分钟上手 AI 教学」（B 站）\n· 「双语 AI 教学课例」7 节\n\n【四、政策与标准对照】\n· 《教师数字素养》行业标准要点\n· UNESCO AI 教师能力框架中文译本\n· 国培计划相关文件\n\n获取方式：跟帖留言邮箱，每周日统一发送。",
  },
  {
    id: 3,
    pinned: false,
    category: "经验",
    title: "在牧区学校用文心一言辅助蒙古语-汉语双语教学的实践",
    author: "巴图老师",
    avatar: "巴",
    time: "2025-03-08",
    replies: 12,
    views: 178,
    likes: 29,
    preview:
      "我在内蒙古锡林郭勒盟的一所牧区小学任教，学生以蒙古族为主。尝试用文心一言来辅助双语教学...",
    content:
      "我在内蒙古锡林郭勒盟的一所牧区小学任教，学生以蒙古族为主，从一年级开始接触汉语。最近半年我尝试用文心一言辅助双语教学，分享几个有效的做法：\n\n1. 课文释义双语对照\n   把课文段落丢给 AI，让它先用蒙古语解释关键句、再回到汉语句型对应。学生先用熟悉的语言「看懂意思」，再回到课文做朗读和默写。\n\n2. 应用题「翻译」\n   数学应用题里很多生活情境对牧区学生不熟（比如「超市」「地铁」），我会让 AI 把题目改写成蒙古族牧区生活场景，保留数学结构不变。\n\n3. 课堂提问差异化\n   课前让 AI 按学生汉语水平生成 3 档问题，课上分组提问，避免一刀切。\n\n注意点：\n· AI 的蒙古语生成有时会有错译，要老师把关\n· 网络不稳的时候我会提前一天把生成内容存成 Word\n· 不要让学生直接对着 AI 说话替代人际交流\n\n欢迎同样在牧区任教的老师交流。",
  },
  {
    id: 4,
    pinned: false,
    category: "求助",
    title: "网络条件差的情况下，有哪些可以离线使用的AI教学工具？",
    author: "阿依古丽",
    avatar: "阿",
    time: "2025-03-07",
    replies: 8,
    views: 145,
    likes: 15,
    preview:
      "我在新疆南疆的一所乡村学校，网络信号不太稳定。想问问大家有没有可以离线使用的AI工具推荐...",
    content:
      "各位老师好，我在新疆南疆的一所乡村学校任教，网络信号不太稳定，经常掉线。想请教大家：\n\n1. 有没有可以本地运行的开源大模型？硬件要求多高？\n2. 教案、习题等内容能不能「提前批量生成、离线使用」？\n3. 是否有一些 PWA / 离线缓存版本的 AI 工具？\n\n学校有一台配置普通的台式机（i5、16G 内存、无独显），手机端是普通安卓机。预算非常有限，希望免费或低成本方案。\n\n非常感谢任何线索！",
  },
  {
    id: 5,
    pinned: false,
    category: "经验",
    title: "用DeepSeek帮助学生理解数学应用题——藏区教学实录",
    author: "扎西老师",
    avatar: "扎",
    time: "2025-03-06",
    replies: 15,
    views: 203,
    likes: 32,
    preview:
      "在青海玉树的教学中，很多藏族学生在理解汉语数学应用题时存在困难。我尝试用DeepSeek...",
    content:
      "在青海玉树的教学中，很多藏族学生听说读写汉语都没问题，但一遇到数学应用题就卡住——不是不会算，是读不懂题。\n\n我尝试用 DeepSeek-V3 做了三件事，效果还不错：\n\n一、题干「分层解析」\n输入应用题，让模型按「已知 / 求什么 / 关键数量关系 / 干扰信息」分四块输出，学生像填表一样把题目拆开。\n\n二、生活情境「本地化」\n把「小明从北京坐火车到上海」这种学生没体验过的题，改成「扎西从玉树骑摩托车到结古镇」，距离单位、交通方式都换。题型不变，理解门槛大幅下降。\n\n三、错题反向出题\n学生做错的题，让 AI 根据错误类型再出 3 道相同结构的题。比错题本好用。\n\n附一份我做的 prompt 模板，需要的同行回帖留邮箱我发。",
  },
  {
    id: 6,
    pinned: false,
    category: "讨论",
    title: "AI会不会让教师失业？民族地区教师如何看待这个问题",
    author: "李明华",
    avatar: "李",
    time: "2025-03-05",
    replies: 22,
    views: 267,
    likes: 18,
    preview:
      "最近参加了一次培训，有老师提出担忧：AI这么强大，以后还需要老师吗？我想听听大家的看法...",
    content:
      "最近参加了一次省里的 AI 培训，茶歇时几位同事都在聊一个担忧：AI 这么强大，以后是不是不需要老师了？我自己在民族地区教书 12 年，有几个想法想抛出来一起讨论：\n\n1. AI 替代不了的是「关系」。我们带的孩子很多是留守儿童，他们需要的是有人记得他们昨天的情绪、能蹲下来听他们说话。\n\n2. AI 替代不了的是「文化语境」。一个汉语 AI 不知道我们这里端午要赛龙舟还是要射箭，不知道学生家里这周是不是在转场。\n\n3. 但 AI 一定会替代「重复性、低附加值」的部分。批改、初稿、模板化的练习题。这部分释放出来的时间，老师应该往哪里去？\n\n抛砖引玉，等大家来聊。",
  },
  {
    id: 7,
    pinned: false,
    category: "资源",
    title: "分享：用Coze零代码搭建的「民族文化AI小助手」",
    author: "卓玛老师",
    avatar: "卓",
    time: "2025-03-04",
    replies: 10,
    views: 156,
    likes: 25,
    preview:
      "用字节跳动的Coze平台，我零代码搭建了一个「民族文化AI小助手」，可以回答学生关于各民族文化的问题...",
    content:
      "用字节跳动的 Coze 平台，我零代码搭建了一个「民族文化 AI 小助手」，专门回答学生关于各民族节日、服饰、饮食、礼仪、艺术等方面的问题。搭建过程其实很简单：\n\n1. 在 Coze 里新建 Bot，写人设：「你是一个温和、耐心的民族文化讲解员，面向小学高年级学生」。\n2. 上传知识库：我把《中国民族志》节选 + 教材附录 + 部分论文摘要做成 PDF 上传。\n3. 配置触发关键词：节日、服饰、舞蹈、史诗 等。\n4. 发布到飞书 / 微信测试群。\n\n学生最爱问的问题前三：\n- 那达慕大会上摔跤选手为什么要穿「卓得格」？\n- 火把节是哪几个民族都过？\n- 唐卡里的颜色是怎么调出来的？\n\n这个小助手目前在我们班用得很好，欢迎复用，需要 Bot 链接的同行直接回帖。",
  },
  {
    id: 8,
    pinned: false,
    category: "求助",
    title: "如何说服学校领导支持AI教学改革？",
    author: "王秀英",
    avatar: "王",
    time: "2025-03-03",
    replies: 14,
    views: 198,
    likes: 20,
    preview:
      "我很想在教学中引入AI工具，但学校领导比较保守，担心影响教学质量和考试成绩...",
    content:
      "我很想在教学中引入 AI 工具，但学校领导比较保守，主要担心两件事：\n\n1. 影响考试成绩——觉得 AI 是「花架子」\n2. 学生作业作弊——怕学生用 AI 代写\n\n我自己想了一些应对方法，但效果有限：\n· 给领导看了几个公开课视频\n· 提议先在自己班「小范围试点」\n\n想问问已经成功推动 AI 教学的同行：\n- 你们是先从哪个角度切入的？\n- 怎么用数据让领导信服？\n- 学生作弊问题如何回应？\n\n非常感谢！",
  },
];

const categoryColors: Record<string, string> = {
  公告: "bg-red-100 text-red-700 border-red-200",
  资源: "bg-blue-100 text-blue-700 border-blue-200",
  经验: "bg-green-100 text-green-700 border-green-200",
  求助: "bg-amber-100 text-amber-700 border-amber-200",
  讨论: "bg-purple-100 text-purple-700 border-purple-200",
};

const categoryIcons: Record<string, typeof MessageCircle> = {
  公告: Megaphone,
  资源: BookOpen,
  经验: Lightbulb,
  求助: HelpCircle,
  讨论: MessageCircle,
};

const communityStats = [
  { label: "注册教师", value: "1,200+", icon: Users },
  { label: "讨论帖数", value: "350+", icon: MessageCircle },
  { label: "资源分享", value: "180+", icon: BookOpen },
  { label: "互助解答", value: "520+", icon: Heart },
];

// Tab 值 → 中文分类
const tabToCategory: Record<string, string> = {
  experience: "经验",
  resource: "资源",
  help: "求助",
  discuss: "讨论",
};

export default function Community() {
  const [allDiscussions, setAllDiscussions] = useLocalStorage<Discussion[]>(
    STORAGE_KEYS.COMMUNITY_POSTS,
    initialDiscussions
  );
  // 点赞状态：单独存储，避免和帖子主体冲突
  const [likedIds, setLikedIds] = useLocalStorage<number[]>(
    STORAGE_KEYS.COMMUNITY_LIKES,
    []
  );

  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [activePost, setActivePost] = useState<Discussion | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "讨论",
    content: "",
    author: "",
  });

  const reduceMotion = useReducedMotion();
  // 动画 prop 工厂：reduce 模式下统一返回空对象，等于关闭动画
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.content.trim() ||
      !formData.author.trim()
    ) {
      toast.error("请填写所有必填项");
      return;
    }

    const newPost: Discussion = {
      id: Math.max(...allDiscussions.map((d) => d.id), 0) + 1,
      pinned: false,
      category: formData.category,
      title: formData.title.trim(),
      author: formData.author.trim(),
      avatar: formData.author.trim().charAt(0),
      time: new Date().toISOString().split("T")[0],
      replies: 0,
      views: 0,
      likes: 0,
      preview:
        formData.content.substring(0, 100) +
        (formData.content.length > 100 ? "..." : ""),
      content: formData.content.trim(),
    };

    // 把新帖插到首位（在所有 pinned 之后）
    setAllDiscussions((prev) => {
      const pinned = prev.filter((d) => d.pinned);
      const others = prev.filter((d) => !d.pinned);
      return [...pinned, newPost, ...others];
    });

    setFormData({ title: "", category: "讨论", content: "", author: "" });
    setIsComposeOpen(false);
    toast.success("讨论已发布！");
  };

  // 打开详情时浏览数 +1
  const openPostDetail = (post: Discussion) => {
    setActivePost(post);
    setAllDiscussions((prev) =>
      prev.map((d) => (d.id === post.id ? { ...d, views: d.views + 1 } : d))
    );
  };

  const toggleLike = (postId: number) => {
    const isLiked = likedIds.includes(postId);
    setLikedIds((prev) =>
      isLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
    setAllDiscussions((prev) =>
      prev.map((d) =>
        d.id === postId
          ? { ...d, likes: Math.max(0, d.likes + (isLiked ? -1 : 1)) }
          : d
      )
    );
  };

  // 4 个分类 Tab 各自的过滤结果
  const filteredByTab = useMemo(
    () => ({
      experience: allDiscussions.filter((d) => d.category === "经验"),
      resource: allDiscussions.filter((d) => d.category === "资源"),
      help: allDiscussions.filter((d) => d.category === "求助"),
      discuss: allDiscussions.filter((d) => d.category === "讨论"),
    }),
    [allDiscussions]
  );

  // 单条帖子的渲染（被 5 个 Tab 共用）
  const renderPostList = (posts: Discussion[]) => {
    if (posts.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">这个分类下还没有讨论</p>
          <p className="text-xs mt-1">点击右上角「发起讨论」成为第一个</p>
        </div>
      );
    }
    return (
      <div className="space-y-3">
        {posts.map((post, i) => {
          const CatIcon = categoryIcons[post.category] || MessageCircle;
          return (
            <motion.div
              key={post.id}
              {...motionProps({
                initial: { opacity: 0, y: 8 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: Math.min(i * 0.03, 0.3) },
              })}
            >
              <Card
                className={`border-border/50 hover:shadow-md transition-all cursor-pointer ${
                  post.pinned ? "border-l-4 border-l-primary" : ""
                }`}
                onClick={() => openPostDetail(post)}
              >
                <CardContent className="p-4 md:p-5">
                  <div className="flex gap-3 md:gap-4">
                    <Avatar className="w-9 h-9 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                        {post.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {post.pinned && (
                          <Pin className="w-3 h-3 text-primary shrink-0" />
                        )}
                        <Badge
                          variant="outline"
                          className={`text-[10px] shrink-0 ${
                            categoryColors[post.category] || ""
                          }`}
                        >
                          <CatIcon className="w-2.5 h-2.5 mr-0.5" />
                          {post.category}
                        </Badge>
                        <h3 className="font-medium text-sm text-foreground truncate">
                          {post.title}
                        </h3>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {post.preview}
                      </p>
                      <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
                        <span>{post.author}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.replies}
                        </span>
                        <span
                          className={`flex items-center gap-1 ${
                            likedIds.includes(post.id) ? "text-rose-500" : ""
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          {post.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0">
          <img
            src={COMMUNITY_IMG}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1B2D]/90 via-[#0F1B2D]/75 to-[#0F1B2D]/50" />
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
              <Users className="w-3.5 h-3.5" />
              教师学习社区
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              连接 · 分享 · 共成长
            </h1>
            <p className="text-white/70 leading-relaxed">
              借鉴GitHub的协作模式，为全国民族地区教师打造专属的学习与分享空间。
              在这里交流AI教学经验、分享教案资源、参与主题讨论，形成互助共进的专业学习共同体。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="relative -mt-6 z-20">
        <div className="container">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-border/50 p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {communityStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/8 mb-2">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="font-display text-xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Discussion Forum */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
              社区讨论
            </h2>
            <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
              <DialogTrigger asChild>
                <Button
                  className="gradient-ocean text-white border-0"
                  size="sm"
                >
                  <PenLine className="w-3.5 h-3.5 mr-1" />
                  发起讨论
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>发起新讨论</DialogTitle>
                  <DialogDescription>
                    讨论会保存在你的浏览器本地（localStorage），刷新或重启浏览器都不会丢失。
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      讨论主题 *
                    </label>
                    <input
                      type="text"
                      placeholder="请输入讨论主题..."
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      分类 *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>讨论</option>
                      <option>经验</option>
                      <option>资源</option>
                      <option>求助</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      你的名字 *
                    </label>
                    <input
                      type="text"
                      placeholder="请输入你的名字..."
                      value={formData.author}
                      onChange={(e) =>
                        setFormData({ ...formData, author: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      讨论内容 *
                    </label>
                    <textarea
                      placeholder="分享你的想法、经验或问题..."
                      value={formData.content}
                      onChange={(e) =>
                        setFormData({ ...formData, content: e.target.value })
                      }
                      rows={6}
                      className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsComposeOpen(false)}
                    >
                      取消
                    </Button>
                    <Button
                      type="submit"
                      className="gradient-ocean text-white border-0"
                    >
                      发布讨论
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-6 bg-muted/50">
              <TabsTrigger value="all">
                全部 ({allDiscussions.length})
              </TabsTrigger>
              <TabsTrigger value="experience">
                经验分享 ({filteredByTab.experience.length})
              </TabsTrigger>
              <TabsTrigger value="resource">
                资源共享 ({filteredByTab.resource.length})
              </TabsTrigger>
              <TabsTrigger value="help">
                互助求助 ({filteredByTab.help.length})
              </TabsTrigger>
              <TabsTrigger value="discuss">
                主题讨论 ({filteredByTab.discuss.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {renderPostList(allDiscussions)}
            </TabsContent>

            {Object.keys(tabToCategory).map((tabValue) => (
              <TabsContent key={tabValue} value={tabValue}>
                {renderPostList(
                  filteredByTab[tabValue as keyof typeof filteredByTab]
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Post Detail Dialog */}
      <Dialog
        open={activePost !== null}
        onOpenChange={(open) => !open && setActivePost(null)}
      >
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {activePost && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  {activePost.pinned && (
                    <Pin className="w-3.5 h-3.5 text-primary" />
                  )}
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      categoryColors[activePost.category] || ""
                    }`}
                  >
                    {activePost.category}
                  </Badge>
                </div>
                <DialogTitle className="text-left">
                  {activePost.title}
                </DialogTitle>
                <DialogDescription asChild>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                        {activePost.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <span>{activePost.author}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {activePost.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {activePost.views}
                    </span>
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="prose prose-sm dark:prose-invert max-w-none mt-2">
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {activePost.content || activePost.preview}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-border/50 mt-4">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={
                      likedIds.includes(activePost.id) ? "default" : "outline"
                    }
                    onClick={() => toggleLike(activePost.id)}
                    className={
                      likedIds.includes(activePost.id)
                        ? "bg-rose-500 hover:bg-rose-600 text-white border-0"
                        : ""
                    }
                  >
                    <ThumbsUp className="w-3.5 h-3.5 mr-1.5" />
                    {likedIds.includes(activePost.id) ? "已点赞" : "点赞"} (
                    {activePost.likes})
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (navigator.share) {
                        navigator
                          .share({
                            title: activePost.title,
                            text: activePost.preview,
                            url: window.location.href,
                          })
                          .catch(() => {
                            /* 用户取消分享 */
                          });
                      } else if (navigator.clipboard) {
                        navigator.clipboard.writeText(window.location.href);
                        toast.success("链接已复制");
                      } else {
                        toast.info("当前浏览器不支持分享，请手动复制链接");
                      }
                    }}
                  >
                    <Share2 className="w-3.5 h-3.5 mr-1.5" />
                    分享
                  </Button>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    toast.info(
                      "评论功能尚未上线，目前可以发起新讨论与作者交流"
                    )
                  }
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                  {activePost.replies} 条回复
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Community Guidelines */}
      <section className="py-12 md:py-16 gradient-subtle">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-xl font-bold text-foreground mb-6 text-center">
              社区公约
            </h2>
            <Card className="border-border/50">
              <CardContent className="p-6 space-y-4">
                {[
                  { title: "尊重多元文化", desc: "尊重各民族文化差异，促进文化交流与理解" },
                  { title: "分享真实经验", desc: "鼓励分享一线教学实践，真实案例最有价值" },
                  { title: "互助共进", desc: "积极回答他人问题，共建学习共同体" },
                  { title: "负责任地使用AI", desc: "遵守AI使用伦理，保护学生隐私" },
                  { title: "持续学习", desc: "保持开放心态，拥抱技术变革" },
                ].map((rule, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {rule.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {rule.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
