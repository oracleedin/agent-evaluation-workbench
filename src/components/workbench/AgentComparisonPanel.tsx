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
  const borderColor = isV1 ? 'border-surface-300' : 'border-brand-300';
  const headerBg = isV1 ? 'bg-surface-100' : 'bg-brand-50';
  const headerTextColor = isV1 ? 'text-surface-600' : 'text-brand-700';
  const summaryBg = isV1 ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100';
  const summaryTextColor = isV1 ? 'text-red-600' : 'text-emerald-600';
  const cardShadow = isV1 ? 'shadow-card' : 'shadow-v2-glow';

  return (
    <div className={`rounded-2xl border-2 ${borderColor} overflow-hidden ${cardShadow}`}>
      {/* Header */}
      <div className={`${headerBg} px-4 py-3 flex items-center justify-between border-b border-inherit`}>
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${isV1 ? 'bg-surface-400' : 'bg-brand-500'}`} />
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
          <span className={`text-sm font-bold ${isV1 ? 'text-surface-600' : 'text-brand-600'}`}>
            {agent.score.totalScore}
          </span>
          <span className="text-xs text-surface-400">分</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Answer */}
        <div>
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">
            Agent 回答
          </div>
          <div className="bg-surface-50 rounded-xl p-3 border border-surface-100">
            <p className="text-sm text-surface-700 whitespace-pre-line leading-relaxed">
              {agent.answer}
            </p>
          </div>
        </div>

        {/* Tool calls */}
        <div>
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">
            工具调用记录
          </div>
          <ToolCallTags tools={agent.toolCalls} />
        </div>

        {/* Summary */}
        <div className={`${summaryBg} rounded-xl p-3 border`}>
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-1.5">
            {isV1 ? '主要问题' : '主要提升点'}
          </div>
          <p className={`text-sm ${summaryTextColor} leading-relaxed`}>
            {agent.summary}
          </p>
        </div>

        {/* Score bars */}
        <div>
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">
            评分详情
          </div>
          <div className="space-y-2.5">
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
      <div className="h-full flex items-center justify-center text-surface-400">
        <div className="text-center">
          <svg className="w-10 h-10 mx-auto text-surface-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <p className="text-sm">请选择一个 Case 查看 Agent 对比</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* V1 Definition */}
      <div className="bg-surface-100 rounded-xl border border-surface-200 p-3">
        <span className="text-xs font-semibold text-surface-500">Agent V1：</span>
        <span className="text-xs text-surface-500">当前版本 / 初始 Prompt 版本，常见问题是回答较泛、工具调用意识弱、高风险场景约束不足。</span>
      </div>

      {/* V2 Definition */}
      <div className="bg-brand-50 rounded-xl border border-brand-100 p-3">
        <span className="text-xs font-semibold text-brand-600">Agent V2：</span>
        <span className="text-xs text-brand-600/80">候选优化版本 / 增强工具调用与风险约束版本，更明确识别用户意图，更遵守业务规则。</span>
      </div>

      {/* Agent V1 Card */}
      <AgentAnswerCard agent={agentV1} versionType="v1" />

      {/* Agent V2 Card */}
      <AgentAnswerCard agent={agentV2} versionType="v2" />
    </div>
  );
}