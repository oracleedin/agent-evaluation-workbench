import type { EvaluationCase, Scenario, EvaluationStatus } from '../../types';
import RiskBadge from '../common/RiskBadge';

interface CaseListPanelProps {
  cases: EvaluationCase[];
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
  selectedScenario: Scenario | '全部';
}

const statusConfig: Record<EvaluationStatus, { color: string; label: string }> = {
  'V2 明显优于 V1': { color: 'bg-emerald-50 text-emerald-600 border-emerald-200', label: 'V2 明显优于 V1' },
  'V2 略优于 V1': { color: 'bg-brand-50 text-brand-600 border-brand-200', label: 'V2 略优于 V1' },
  'V1/V2 差异不明显': { color: 'bg-surface-100 text-surface-500 border-surface-200', label: 'V1/V2 差异不明显' },
  '仍需优化': { color: 'bg-red-50 text-red-600 border-red-200', label: '仍需优化' },
};

export default function CaseListPanel({
  cases,
  selectedCaseId,
  onSelectCase,
  selectedScenario,
}: CaseListPanelProps) {
  const getScoreDiff = (c: EvaluationCase) => c.agentV2.score.totalScore - c.agentV1.score.totalScore;

  return (
    <div className="h-full flex flex-col bg-surface-50 border-r border-surface-200">
      <div className="px-4 py-3 border-b border-surface-200 bg-white">
        <h2 className="text-xs font-semibold text-surface-900">测试 Case 列表</h2>
        <p className="text-xs text-surface-400 mt-0.5">
          {selectedScenario === '全部' ? '全部场景' : selectedScenario} · {cases.length} 条
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {cases.length === 0 ? (
          <div className="p-4 text-center text-xs text-surface-400">
            暂无 Case 数据
          </div>
        ) : (
          <div className="p-2 space-y-1.5">
            {cases.map((c) => {
              const isSelected = c.id === selectedCaseId;
              const diff = getScoreDiff(c);

              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className={`w-full text-left rounded-xl p-3 transition-all duration-150 ${
                    isSelected
                      ? 'bg-white shadow-card-active border-2 border-brand-300'
                      : 'bg-white border border-surface-200 hover:border-surface-300 hover:shadow-card'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-xs font-medium text-surface-400">{c.id}</span>
                      <h3 className="text-xs font-semibold text-surface-900 leading-tight mt-0.5">{c.title}</h3>
                    </div>
                    <RiskBadge level={c.riskLevel} />
                  </div>

                  <p className="text-xs text-surface-500 line-clamp-2 mb-2.5 text-left leading-relaxed">
                    {c.userQuestion}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {c.expectedTools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-surface-100 text-surface-500"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${statusConfig[c.evaluation.status].color}`}>
                      {statusConfig[c.evaluation.status].label}
                    </span>
                    {diff !== 0 && (
                      <span className={`text-xs font-semibold ${diff > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {diff > 0 ? '+' : ''}{diff}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}