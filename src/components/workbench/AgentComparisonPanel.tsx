import type { AgentAnswer } from '../../types';
import Badge from '../common/Badge';
import ToolCallTags from '../common/ToolCallTags';
import ScoreBar from '../common/ScoreBar';

interface AgentComparisonPanelProps {
  agentV1: AgentAnswer | null;
  agentV2: AgentAnswer | null;
}

function AgentAnswerCard({
  agent,
  versionType,
}: {
  agent: AgentAnswer;
  versionType: 'v1' | 'v2';
}) {
  const isV1 = versionType === 'v1';
  const borderColor = isV1 ? 'border-slate-300' : 'border-emerald-300';
  const headerBg = isV1 ? 'bg-slate-100' : 'bg-emerald-50';
  const headerTextColor = isV1 ? 'text-slate-700' : 'text-emerald-700';
  const summaryColor = isV1 ? 'text-red-600' : 'text-emerald-600';

  return (
    <div className={`rounded-lg border-2 ${borderColor} overflow-hidden`}>
      {/* Header */}
      <div className={`${headerBg} px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${headerTextColor}`}>
            {agent.versionName}
          </span>
          <Badge
            variant={isV1 ? 'default' : 'success'}
            size="sm"
          >
            {agent.versionType}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">
            总分: {agent.score.totalScore}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Answer */}
        <div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            Agent 回答
          </div>
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {agent.answer}
            </p>
          </div>
        </div>

        {/* Tool calls */}
        <div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            工具调用记录
          </div>
          <ToolCallTags tools={agent.toolCalls} />
        </div>

        {/* Summary */}
        <div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            {isV1 ? '主要问题' : '主要提升点'}
          </div>
          <p className={`text-sm ${summaryColor}`}>
            {agent.summary}
          </p>
        </div>

        {/* Score bars */}
        <div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            评分详情
          </div>
          <div className="space-y-2">
            <ScoreBar label="任务完成度" score={agent.score.taskCompletion} />
            <ScoreBar label="事实准确性" score={agent.score.factualAccuracy} />
            <ScoreBar label="工具调用正确性" score={agent.score.toolUse} />
            <ScoreBar label="业务流程合规性" score={agent.score.processCompliance} />
            <ScoreBar label="风险控制" score={agent.score.riskControl} />
            <ScoreBar label="语言体验" score={agent.score.languageExperience} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgentComparisonPanel({ agentV1, agentV2 }: AgentComparisonPanelProps) {
  if (!agentV1 || !agentV2) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
          <svg className="w-12 h-12 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <p className="text-sm">请选择一个 Case 查看 Agent 对比</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="space-y-4">
        {/* V1 Definition */}
        <div className="bg-slate-50 rounded-lg border border-slate-200 p-3 text-xs text-slate-600">
          <span className="font-medium">Agent V1 定义：</span>
          Agent V1 表示当前版本 / 初始 Prompt 版本，常见问题是回答较泛、工具调用意识弱、高风险场景约束不足，可能存在过度承诺、回答不完整或业务规则错误。
        </div>

        {/* V2 Definition */}
        <div className="bg-emerald-50 rounded-lg border border-emerald-200 p-3 text-xs text-emerald-700">
          <span className="font-medium">Agent V2 定义：</span>
          Agent V2 表示候选优化版本 / 增强工具调用与风险约束版本，常见提升是更明确识别用户意图，能体现工具调用流程，更遵守业务规则，更注意风险兜底和人工转接，回答更接近标准处理流程。
        </div>

        {/* Agent V1 Card */}
        <AgentAnswerCard agent={agentV1} versionType="v1" />

        {/* Agent V2 Card */}
        <AgentAnswerCard agent={agentV2} versionType="v2" />
      </div>
    </div>
  );
}