import type { EvaluationResult } from '../../types';
import Badge from '../common/Badge';

interface BadCasePanelProps {
  evaluation: EvaluationResult | null;
}

export default function BadCasePanel({ evaluation }: BadCasePanelProps) {
  if (!evaluation) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
          <svg className="w-10 h-10 mx-auto text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-sm">请选择一个 Case 查看归因</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Error types */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">错误类型</h3>
        <div className="flex flex-wrap gap-2">
          {evaluation.errorTypes.map((type, idx) => (
            <Badge key={idx} variant="danger" size="sm">
              {type}
            </Badge>
          ))}
        </div>
      </div>

      {/* Root causes */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">归因来源</h3>
        <div className="flex flex-wrap gap-2">
          {evaluation.rootCauses.map((cause, idx) => (
            <Badge key={idx} variant="warning" size="sm">
              {cause}
            </Badge>
          ))}
        </div>
      </div>

      {/* Failure reason */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">失败原因说明</h3>
        <p className="text-sm text-slate-600">{evaluation.failureReason}</p>
      </div>

      {/* Impact risk */}
      <div className="bg-red-50 rounded-lg border border-red-200 p-4">
        <h3 className="text-sm font-semibold text-red-900 mb-2">影响风险说明</h3>
        <p className="text-sm text-red-700">{evaluation.impactRisk}</p>
      </div>

      {/* Optimization suggestions */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">优化建议</h3>
        <ul className="space-y-2">
          {evaluation.optimizationSuggestions.map((suggestion, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-blue-500 mt-0.5">·</span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}