import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Users,
  Zap,
  BookOpen,
  TrendingUp,
  Plus,
  MessageSquare,
  Award,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AIAssistant {
  id: string;
  name: string;
  description: string;
  usageCount: number;
  students: number;
  status: "active" | "draft";
}

interface StudentStatus {
  id: string;
  name: string;
  progress: number;
  lastActive: string;
  status: "on-track" | "at-risk" | "completed";
}

const initialAssistants: AIAssistant[] = [
  {
    id: "1",
    name: "藏族文化AI讲师",
    description: "融合藏族文化特色的AI教学助手，支持双语教学",
    usageCount: 342,
    students: 28,
    status: "active",
  },
  {
    id: "2",
    name: "维吾尔语数学辅导",
    description: "针对维吾尔族学生的数学概念解释和习题讲解",
    usageCount: 218,
    students: 15,
    status: "active",
  },
  {
    id: "3",
    name: "蒙古族历史探究",
    description: "交互式蒙古族历史学习工具，支持沉浸式体验",
    usageCount: 156,
    students: 12,
    status: "draft",
  },
];

const initialStudents: StudentStatus[] = [
  {
    id: "1",
    name: "扎西德吉",
    progress: 85,
    lastActive: "2小时前",
    status: "on-track",
  },
  {
    id: "2",
    name: "阿依古丽",
    progress: 62,
    lastActive: "1天前",
    status: "at-risk",
  },
  {
    id: "3",
    name: "巴雅尔",
    progress: 100,
    lastActive: "30分钟前",
    status: "completed",
  },
  {
    id: "4",
    name: "卓玛央宗",
    progress: 78,
    lastActive: "3小时前",
    status: "on-track",
  },
  {
    id: "5",
    name: "热比娅",
    progress: 45,
    lastActive: "3天前",
    status: "at-risk",
  },
];

const DASHBOARD_KEYS = {
  ASSISTANTS: "dashboard_assistants",
  STUDENTS: "dashboard_students",
} as const;

export default function Dashboard() {
  const [assistants, setAssistants] = useLocalStorage<AIAssistant[]>(
    DASHBOARD_KEYS.ASSISTANTS,
    initialAssistants
  );
  const [studentStatuses] = useLocalStorage<StudentStatus[]>(
    DASHBOARD_KEYS.STUDENTS,
    initialStudents
  );

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newAssistant, setNewAssistant] = useState({
    name: "",
    description: "",
  });

  const reduceMotion = useReducedMotion();
  const motionProps = (props: Record<string, unknown>) =>
    reduceMotion ? {} : props;

  const handleCreate = () => {
    if (!newAssistant.name.trim()) {
      toast.error("请输入助手名称");
      return;
    }
    const created: AIAssistant = {
      id: `${Date.now()}`,
      name: newAssistant.name.trim(),
      description: newAssistant.description.trim() || "（暂无描述）",
      usageCount: 0,
      students: 0,
      status: "draft",
    };
    setAssistants((prev) => [created, ...prev]);
    setNewAssistant({ name: "", description: "" });
    setIsCreateOpen(false);
    toast.success("AI 助手已创建（草稿状态）");
  };

  const handleDelete = (id: string) => {
    if (!confirm("确定要删除这个 AI 助手吗？")) return;
    setAssistants((prev) => prev.filter((a) => a.id !== id));
    toast.success("已删除");
  };

  const handlePublishToggle = (id: string) => {
    setAssistants((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: a.status === "active" ? "draft" : "active",
            }
          : a
      )
    );
  };

  // 汇总统计：基于 useLocalStorage 后的真实数据，跟着持久化值走
  const totalStudents = studentStatuses.length;
  const activeAssistants = assistants.filter((a) => a.status === "active")
    .length;
  const completedRate =
    totalStudents > 0
      ? Math.round(
          (studentStatuses.filter((s) => s.status === "completed").length /
            totalStudents) *
            100
        )
      : 0;

  const stats = [
    {
      icon: Users,
      label: "学生总数",
      value: `${totalStudents}`,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Zap,
      label: "已发布AI助手",
      value: `${activeAssistants}`,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      icon: BookOpen,
      label: "课程完成率",
      value: `${completedRate}%`,
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: TrendingUp,
      label: "教学影响力",
      value: "+24%",
      color: "from-purple-500 to-purple-600",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track":
        return "bg-green-100 text-green-800";
      case "at-risk":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "on-track":
        return "进行中";
      case "at-risk":
        return "需关注";
      case "completed":
        return "已完成";
      default:
        return "未知";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 pt-24 pb-12">
      <div className="container">
        {/* Header */}
        <motion.div
          {...motionProps({
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
          })}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            欢迎回来，教师
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            这是你的个人教学看板，实时展示学生学习进度和AI助手使用情况
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                {...motionProps({
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: idx * 0.1 },
                })}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow border-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold text-slate-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Assistants Section */}
          <motion.div
            {...motionProps({
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.5, delay: 0.4 },
            })}
            className="lg:col-span-2"
          >
            <Card className="p-6 border-0">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    我创建的AI助手
                  </h2>
                </div>
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="w-4 h-4 mr-2" />
                      新建助手
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>新建 AI 教学助手</DialogTitle>
                      <DialogDescription>
                        填写助手基本信息，创建后默认为草稿状态。所有助手列表保存在你的浏览器本地。
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          助手名称 *
                        </label>
                        <input
                          type="text"
                          placeholder="例：藏区语文阅读理解助手"
                          value={newAssistant.name}
                          onChange={(e) =>
                            setNewAssistant({
                              ...newAssistant,
                              name: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          描述
                        </label>
                        <textarea
                          placeholder="简要说明这个助手的用途、面向的学生群体、核心能力..."
                          rows={4}
                          value={newAssistant.description}
                          onChange={(e) =>
                            setNewAssistant({
                              ...newAssistant,
                              description: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsCreateOpen(false)}
                      >
                        取消
                      </Button>
                      <Button
                        onClick={handleCreate}
                        className="bg-emerald-600 hover:bg-emerald-700"
                      >
                        创建（草稿）
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {assistants.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Zap className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">还没有 AI 助手</p>
                    <p className="text-xs mt-1">
                      点击右上角「新建助手」开始
                    </p>
                  </div>
                ) : (
                  assistants.map((assistant) => (
                    <motion.div
                      key={assistant.id}
                      {...motionProps({ whileHover: { x: 4 } })}
                      className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-300 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2 gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {assistant.name}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                            {assistant.description}
                          </p>
                        </div>
                        <Badge
                          className={
                            assistant.status === "active"
                              ? "bg-emerald-100 text-emerald-800 cursor-pointer"
                              : "bg-slate-200 text-slate-700 cursor-pointer"
                          }
                          onClick={() => handlePublishToggle(assistant.id)}
                          title="点击切换发布状态"
                        >
                          {assistant.status === "active" ? "已发布" : "草稿"}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
                          <span className="flex items-center gap-1">
                            <Zap className="w-4 h-4" />
                            使用次数: {assistant.usageCount}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            学生: {assistant.students}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDelete(assistant.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          title="删除"
                          aria-label={`删除 ${assistant.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </Card>
          </motion.div>

          {/* Impact Module */}
          <motion.div
            {...motionProps({
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.5, delay: 0.5 },
            })}
          >
            <Card className="p-6 border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/40 dark:to-purple-900/30">
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  教育影响力
                </h2>
              </div>

              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-900 rounded-lg p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    本月学生进度提升
                  </p>
                  <p className="text-2xl font-bold text-purple-600">+18%</p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-lg p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    AI助手满意度
                  </p>
                  <p className="text-2xl font-bold text-purple-600">4.8/5.0</p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-lg p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    教学创新指数
                  </p>
                  <p className="text-2xl font-bold text-purple-600">92分</p>
                </div>
                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700 mt-4"
                  onClick={() =>
                    toast.info(
                      "详细影响力报告将在数据采集完成后开放（预计 2026 Q3）"
                    )
                  }
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  查看详细报告
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Student Status Table */}
        <motion.div
          {...motionProps({
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.6 },
          })}
          className="mt-8"
        >
          <Card className="p-6 border-0">
            <div className="flex items-center gap-2 mb-6">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                学生学习状态
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      学生姓名
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      学习进度
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      状态
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      最后活动
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {studentStatuses.map((student) => (
                    <motion.tr
                      key={student.id}
                      {...motionProps({
                        whileHover: { backgroundColor: "rgba(248,250,252,0.6)" },
                      })}
                      className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-4 px-4 text-sm text-slate-900 dark:text-white font-medium">
                        {student.name}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                              style={{ width: `${student.progress}%` }}
                            />
                          </div>
                          <span className="text-sm text-slate-600 dark:text-slate-400">
                            {student.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className={getStatusColor(student.status)}>
                          {getStatusLabel(student.status)}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">
                        {student.lastActive}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
