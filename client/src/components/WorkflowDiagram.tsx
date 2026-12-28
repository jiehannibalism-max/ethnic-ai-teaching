import { useState } from "react";
import { ChevronRight, Info } from "lucide-react";

const workflowNodes = [
  {
    id: 1,
    label: "学生数据采集",
    description: "收集学生学习行为、民族背景、学习进度等多维度数据",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    label: "多维分析引擎",
    description: "分析学生学习模式、知识掌握程度、学习障碍点",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: 3,
    label: "CARE-KNOW-DO匹配",
    description: "根据教育测量框架匹配个性化学习路径",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 4,
    label: "个性化资源生成",
    description: "生成符合民族地区特色的教学资源和微课",
    color: "from-pink-500 to-pink-600",
  },
  {
    id: 5,
    label: "Skill自动入库",
    description: "将生成的资源自动入库为可复用的教学技能",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 6,
    label: "人机协同教学",
    description: "AI助手与教师协同进行课堂干预和个别辅导",
    color: "from-green-500 to-green-600",
  },
  {
    id: 7,
    label: "实时反馈机制",
    description: "收集学生反馈、教师评价、干预效果数据",
    color: "from-teal-500 to-teal-600",
  },
  {
    id: 8,
    label: "效果评估与迭代",
    description: "评估教学效果，优化AI模型和资源库",
    color: "from-indigo-500 to-indigo-600",
  },
];

export default function WorkflowDiagram() {
  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {/* Desktop View - Horizontal Flow */}
      <div className="hidden lg:block overflow-x-auto pb-4">
        <div className="flex gap-2 min-w-max">
          {workflowNodes.map((node, idx) => (
            <div key={node.id} className="flex items-center gap-2">
              <button
                onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                className={`flex-shrink-0 w-32 px-4 py-3 rounded-lg text-white font-semibold text-sm text-center cursor-pointer transition-all hover:shadow-lg ${
                  selectedNode === node.id ? "ring-2 ring-offset-2 ring-primary" : ""
                } bg-gradient-to-br ${node.color}`}
              >
                {node.label}
              </button>
              {idx < workflowNodes.length - 1 && (
                <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View - Vertical Flow */}
      <div className="lg:hidden space-y-2">
        {workflowNodes.map((node, idx) => (
          <div key={node.id}>
            <button
              onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              className={`w-full px-4 py-3 rounded-lg text-white font-semibold text-sm text-left transition-all ${
                selectedNode === node.id ? "ring-2 ring-offset-2 ring-primary" : ""
              } bg-gradient-to-br ${node.color}`}
            >
              {node.label}
            </button>
            {idx < workflowNodes.length - 1 && (
              <div className="flex justify-center py-1">
                <ChevronRight className="w-5 h-5 text-muted-foreground rotate-90" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Node Details */}
      {selectedNode && (
        <div className="mt-6 p-4 bg-muted rounded-lg border border-border">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground">
                {workflowNodes.find((n) => n.id === selectedNode)?.label}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {workflowNodes.find((n) => n.id === selectedNode)?.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <p className="text-xs text-muted-foreground">
          <strong>技术亮点：</strong> 本工作流采用LangGraph多代理架构，支持8个节点的并行与串行处理。每个节点均可独立扩展，支持自定义Skill调用、民族文化适配、低带宽优化等功能。完整闭环确保教学效果的持续改进。
        </p>
      </div>
    </div>
  );
}
