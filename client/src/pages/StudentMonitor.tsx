import { useState } from "react";
import { Search, Filter, ArrowUpDown, AlertCircle, CheckCircle2 } from "lucide-react";
import StudentReportModal from "@/components/StudentReportModal";

const students = [
  {
    name: "阿依古丽",
    ethnicity: "维吾尔族",
    progress: 45,
    status: "需关注",
    lastActive: "2小时前",
    courses: 3,
    score: 62,
  },
  {
    name: "扎西",
    ethnicity: "藏族",
    progress: 82,
    status: "进行中",
    lastActive: "30分钟前",
    courses: 4,
    score: 88,
  },
  {
    name: "乌兰",
    ethnicity: "蒙古族",
    progress: 28,
    status: "需关注",
    lastActive: "4小时前",
    courses: 2,
    score: 55,
  },
  {
    name: "李明",
    ethnicity: "汉族",
    progress: 91,
    status: "进行中",
    lastActive: "5分钟前",
    courses: 5,
    score: 95,
  },
  {
    name: "玛丽亚",
    ethnicity: "维吾尔族",
    progress: 68,
    status: "进行中",
    lastActive: "1小时前",
    courses: 4,
    score: 78,
  },
  {
    name: "格桑",
    ethnicity: "藏族",
    progress: 35,
    status: "需关注",
    lastActive: "6小时前",
    courses: 2,
    score: 48,
  },
];

type FilterStatus = "all" | "ongoing" | "attention" | "completed";
type SortBy = "name" | "progress" | "lastActive";

export default function StudentMonitor() {
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [sortBy, setSortBy] = useState<SortBy>("progress");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const filteredStudents = students
    .filter((student) => {
      if (filterStatus === "all") return true;
      if (filterStatus === "ongoing") return student.status === "进行中";
      if (filterStatus === "attention") return student.status === "需关注";
      if (filterStatus === "completed") return student.status === "已完成";
      return true;
    })
    .filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.ethnicity.includes(searchTerm)
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "progress") return b.progress - a.progress;
      if (sortBy === "lastActive") return 0; // Simplified
      return 0;
    });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">学生学习监控</h1>
        <p className="text-muted-foreground mt-1">
          实时监控学生学习进度，支持过滤、排序和个性化干预
        </p>
      </div>

      {/* Controls */}
      <div className="bg-card rounded-lg border border-border p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索学生名字或民族..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Filters and Sort */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              <Filter className="w-4 h-4 inline mr-2" />
              筛选状态
            </label>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: "all" as FilterStatus, label: "全部" },
                { value: "ongoing" as FilterStatus, label: "进行中" },
                { value: "attention" as FilterStatus, label: "需关注" },
                { value: "completed" as FilterStatus, label: "已完成" },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setFilterStatus(filter.value)}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filterStatus === filter.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              <ArrowUpDown className="w-4 h-4 inline mr-2" />
              排序方式
            </label>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: "progress" as SortBy, label: "进度" },
                { value: "name" as SortBy, label: "姓名" },
                { value: "lastActive" as SortBy, label: "最后活跃" },
              ].map((sort) => (
                <button
                  key={sort.value}
                  onClick={() => setSortBy(sort.value)}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    sortBy === sort.value
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {sort.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  学生名字
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  民族
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  学习进度
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  平均分
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  最后活跃
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map((student) => (
                <tr
                  key={student.name}
                  className="hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                        {student.name[0]}
                      </div>
                      <span className="font-medium text-foreground">
                        {student.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">
                      {student.ethnicity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground w-10">
                        {student.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">
                      {student.score}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">
                      {student.lastActive}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors"
                      >
                        查看报告
                      </button>
                      {student.status === "需关注" && (
                        <AlertCircle className="w-5 h-5 text-orange-500" />
                      )}
                      {student.status === "进行中" && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Report Modal */}
      {selectedStudent && (
        <StudentReportModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
