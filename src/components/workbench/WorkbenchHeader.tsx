import { Link } from 'react-router-dom';
import type { Scenario } from '../../types';

interface WorkbenchHeaderProps {
  selectedScenario: Scenario | '全部';
  onScenarioChange: (scenario: Scenario | '全部') => void;
  onReset: () => void;
}

const scenarios: (Scenario | '全部')[] = ['全部', '售后客服', '商家经营', '风险审核'];

export default function WorkbenchHeader({
  selectedScenario,
  onScenarioChange,
  onReset,
}: WorkbenchHeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回首页
          </Link>

          <div className="h-6 w-px bg-slate-200" />

          <h1 className="text-base font-semibold text-slate-900">
            交易平台 Agent 评测与优化工作台
          </h1>

          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700 border border-amber-200">
            Mock Agent Evaluation Demo
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Scenario filter */}
          <div className="flex items-center gap-1">
            <span className="text-sm text-slate-500 mr-2">场景筛选:</span>
            {scenarios.map((scenario) => (
              <button
                key={scenario}
                onClick={() => onScenarioChange(scenario)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  selectedScenario === scenario
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {scenario}
              </button>
            ))}
          </div>

          <div className="h-6 w-px bg-slate-200" />

          {/* Agent version info */}
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span>V1 当前版本</span>
            <span className="text-slate-400">vs</span>
            <span className="text-emerald-600">V2 候选版本</span>
          </div>

          <div className="h-6 w-px bg-slate-200" />

          <button
            onClick={onReset}
            className="inline-flex items-center px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            重置 Demo
          </button>
        </div>
      </div>
    </header>
  );
}