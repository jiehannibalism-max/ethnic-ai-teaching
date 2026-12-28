import WorkflowDiagram from "@/components/WorkflowDiagram";
import { Info, GitBranch } from "lucide-react";

export default function WorkflowVisualization() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <GitBranch className="w-8 h-8 text-primary" />
          LangGraph 工作流可视化
        </h1>
        <p className="text-muted-foreground mt-1">
          多代理智能体工作流的完整展示与交互
        </p>
      </div>

      {/* Main Workflow */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          8节点智能体工作流
        </h2>
        <WorkflowDiagram />
      </div>

      {/* Technical Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Architecture */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            架构设计
          </h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                多代理设计模式
              </h3>
              <p className="text-muted-foreground">
                采用LangGraph框架实现8个独立代理节点，支持并行与串行处理。每个代理专注于特定任务，通过消息队列进行协调。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Skill自动入库机制
              </h3>
              <p className="text-muted-foreground">
                生成的教学资源自动转化为可复用的Skill，存储在分布式知识库中，支持版本控制和性能追踪。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                人机协同闭环
              </h3>
              <p className="text-muted-foreground">
                教师反馈自动反馈到工作流，优化后续的资源生成和学生干预策略。
              </p>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            性能指标
          </h2>
          <div className="space-y-4">
            {[
              { label: "平均处理时间", value: "2.3s", unit: "秒/请求" },
              { label: "资源生成成功率", value: "94.2%", unit: "%" },
              { label: "学生干预有效率", value: "87.6%", unit: "%" },
              { label: "Skill复用率", value: "76.3%", unit: "%" },
            ].map((metric, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  {metric.label}
                </span>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{metric.unit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Node Details */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          各节点详细说明
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "学生数据采集",
              details: [
                "收集学习行为日志",
                "民族背景信息",
                "学习进度数据",
                "交互模式分析",
              ],
            },
            {
              title: "多维分析引擎",
              details: [
                "知识掌握度评估",
                "学习障碍识别",
                "学习风格分析",
                "预测性干预建议",
              ],
            },
            {
              title: "CARE-KNOW-DO匹配",
              details: [
                "情感关怀评估",
                "知识框架映射",
                "实践能力评估",
                "个性化路径生成",
              ],
            },
            {
              title: "个性化资源生成",
              details: [
                "双语教材生成",
                "文化融合案例",
                "微课视频制作",
                "交互式练习题",
              ],
            },
            {
              title: "Skill自动入库",
              details: [
                "资源标签化",
                "版本管理",
                "性能评估",
                "知识图谱更新",
              ],
            },
            {
              title: "人机协同教学",
              details: [
                "课堂实时干预",
                "一对一辅导",
                "小组协作支持",
                "教师决策支持",
              ],
            },
            {
              title: "实时反馈机制",
              details: [
                "学生学习反馈",
                "教师评价收集",
                "干预效果评估",
                "数据实时同步",
              ],
            },
            {
              title: "效果评估与迭代",
              details: [
                "学习成果评估",
                "模型性能优化",
                "资源库更新",
                "工作流改进",
              ],
            },
          ].map((node, idx) => (
            <div key={idx} className="p-4 border border-border rounded-lg">
              <h3 className="font-semibold text-foreground mb-3">{node.title}</h3>
              <ul className="space-y-2">
                {node.details.map((detail, didx) => (
                  <li key={didx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Points */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          与其他模块的集成
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h3 className="font-semibold text-foreground mb-2">AI助手管理</h3>
            <p className="text-muted-foreground">
              工作流生成的Skill自动集成到AI助手，支持实时调用和版本更新。
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">学生监控</h3>
            <p className="text-muted-foreground">
              工作流的分析结果直接驱动学生监控面板的数据展示和预警机制。
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">资源库</h3>
            <p className="text-muted-foreground">
              生成的资源自动入库，支持搜索、分类、版本管理和离线下载。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
