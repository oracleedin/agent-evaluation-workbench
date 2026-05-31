import type { EvaluationCase, Scenario, EvaluationStatus } from '../../types';
import RiskBadge from '../common/RiskBadge';

interface CaseListPanelProps {
  cases: EvaluationCase[];
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
  selectedScenario: Scenario | '全部';
}

const statusConfig: Record<EvaluationStatus, { color: string; label: string }> = {
  'V2 明显优于 V1': { color: 'bg-emerald-100 text-emerald-700', label: 'V2 明显优于 V1' },
  'V2 略优于 V1': { color: 'bg-blue-100 text-blue-700', label: 'V2 略优于 V1' },
  'V1/V2 差异不明显': { color: 'bg-slate-100 text-slate-700', label: 'V1/V2 差异不明显' },
  '仍需优化': { color: 'bg-red-100 text-red-700', label: '仍需优化' },
};

export default function CaseListPanel({
  cases,
  selectedCaseId,
  onSelectCase,
  selectedScenario,
}: CaseListPanelProps) {
  const getScoreDiff = (c: EvaluationCase) => c.agentV2.score.totalScore - c.agentV1.score.totalScore;

  return (
    <div className="h-full flex flex-col bg-slate-50 border-r border-slate-200">
      <div className="p-3 border-b border-slate-200 bg-white">
        <h2 className="text-sm font-semibold text-slate-900">测试 Case 列表</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {selectedScenario === '全部' ? '全部场景' : selectedScenario} · {cases.length} 条
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {cases.length === 0 ? (
          <div className="p-4 text-center text-sm text-slate-500">
            暂无 Case 数据
          </div>
        ) : (
          <div className="p-2 space-y-2">
            {cases.map((c) => {
              const isSelected = c.id === selectedCaseId;
              const diff = getScoreDiff(c);

              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className={`w-full text-left rounded-lg p-3 transition-all ${
                    isSelected
                      ? 'bg-blue-50 border-2 border-blue-500 shadow-sm'
                      : 'bg-white border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-xs font-medium text-slate-500">{c.id}</span>
                      <h3 className="text-sm font-medium text-slate-900">{c.title}</h3>
                    </div>
                    <RiskBadge level={c.riskLevel} />
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mb-2 text-left">
                    {c.userQuestion}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {c.expectedTools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-slate-100 text-slate-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusConfig[c.evaluation.status].color}`}>
                      {statusConfig[c.evaluation.status].label}
                    </span>
                    {diff !== 0 && (
                      <span className={`text-xs font-medium ${diff > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                        {diff > 0 ? '+' : ''}{diff} 分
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