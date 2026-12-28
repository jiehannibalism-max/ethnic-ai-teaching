import { X, TrendingUp, AlertCircle, BookOpen, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const performanceData = [
  { date: "周一", score: 65 },
  { date: "周二", score: 68 },
  { date: "周三", score: 72 },
  { date: "周四", score: 70 },
  { date: "周五", score: 75 },
];

interface StudentReportModalProps {
  student: any;
  onClose: () => void;
}

export default function StudentReportModal({
  student,
  onClose,
}: StudentReportModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{student.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {student.ethnicity} • 学习进度：{student.progress}%
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* CARE-KNOW-DO Framework */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              CARE-KNOW-DO 学习路径
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">CARE（关心）</h4>
                <p className="text-sm text-muted-foreground">
                  学生对数学应用题的理解困难，需要更多的文化背景支持和个性化关注。
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">KNOW（了解）</h4>
                <p className="text-sm text-muted-foreground">
                  掌握基础概念，但在复杂问题解决上存在短板。建议加强逻辑推理训练。
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">DO（实践）</h4>
                <p className="text-sm text-muted-foreground">
                  需要更多实践机会，建议使用AI助手进行个性化练习和即时反馈。
                </p>
              </div>
            </div>
          </div>

          {/* Performance Trend */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-secondary" />
              本周学习趋势
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* AI Intervention Records */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent" />
              AI干预记录
            </h3>
            <div className="space-y-3">
              {[
                {
                  time: "今天 14:30",
                  assistant: "维吾尔语数学辅导",
                  action: "解答应用题 3 道",
                  result: "理解度提升 15%",
                },
                {
                  time: "昨天 10:15",
                  assistant: "双语作文批改助手",
                  action: "批改数学日记 1 篇",
                  result: "表达清晰度提升",
                },
                {
                  time: "周三 15:45",
                  assistant: "维吾尔语数学辅导",
                  action: "讲解几何概念",
                  result: "掌握度 70%",
                },
              ].map((record, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-border rounded-lg bg-muted/30"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {record.assistant}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {record.time}
                      </p>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                      {record.action}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    结果：{record.result}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/50 rounded-lg">
            <h3 className="font-semibold text-orange-900 dark:text-orange-100 flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5" />
              教师建议
            </h3>
            <ul className="text-sm text-orange-800 dark:text-orange-200 space-y-1 list-disc list-inside">
              <li>建议本周加强与"维吾尔语数学辅导"AI助手的互动</li>
              <li>可尝试使用"民族文化融合案例"资源库中的双语教材</li>
              <li>建议在周五进行一次一对一的学习进度评估</li>
              <li>考虑将该学生纳入"个性化学习路径"计划</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
              启动AI干预
            </button>
            <button className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors text-sm font-medium">
              生成学习资源
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-sm font-medium"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
