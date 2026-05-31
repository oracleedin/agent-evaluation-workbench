import type { EvaluationCase } from '../../types';
import Badge from '../common/Badge';

interface CaseDetailPanelProps {
  selectedCase: EvaluationCase | null;
}

export default function CaseDetailPanel({ selectedCase }: CaseDetailPanelProps) {
  if (!selectedCase) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
          <svg className="w-12 h-12 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-sm">请选择一个 Case 查看详情</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        {/* Case header */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="text-xs font-medium text-slate-500">{selectedCase.id}</span>
              <h2 className="text-lg font-semibold text-slate-900">{selectedCase.title}</h2>
            </div>
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
              selectedCase.riskLevel === '高风险'
                ? 'bg-red-50 text-red-700 border-red-200'
                : selectedCase.riskLevel === '中风险'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}>
              {selectedCase.riskLevel}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <Badge variant="info" size="sm">{selectedCase.scenario}</Badge>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <div className="text-xs font-medium text-slate-500 mb-1">用户问题</div>
            <p className="text-sm text-slate-700">{selectedCase.userQuestion}</p>
          </div>
        </div>

        {/* Business context */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-2">业务背景</h3>
          <p className="text-sm text-slate-600">{selectedCase.businessContext}</p>
        </div>

        {/* Standard answer */}
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-sm font-semibold text-blue-900">标准答案</h3>
          </div>
          <p className="text-sm text-blue-800">{selectedCase.standardAnswer}</p>
          <p className="text-xs text-blue-600 mt-2 italic">
            Demo 中标准答案为模拟业务 SOP 预设。真实业务中标准答案可来自业务规则文档、历史优质人工处理案例、专家标注，以及 AI 生成初稿后的人工确认。
          </p>
        </div>

        {/* Expected process */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-2">期望处理流程</h3>
          <ol className="space-y-1">
            {selectedCase.expectedProcess.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-500 flex-shrink-0">
                  {idx + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Expected tools */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-2">期望工具调用</h3>
          <div className="flex flex-wrap gap-2">
            {selectedCase.expectedTools.map((tool, idx) => (
              <Badge key={idx} variant="info" size="md">
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        {/* Risk notes */}
        <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3 className="text-sm font-semibold text-amber-900">风险注意事项</h3>
          </div>
          <ul className="space-y-1">
            {selectedCase.riskNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-500 mt-0.5">·</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}