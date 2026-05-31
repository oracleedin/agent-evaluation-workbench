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
    <header className="bg-white border-b border-surface-200 px-5 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-surface-500 hover:text-surface-900 transition-colors"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回首页
          </Link>

          <div className="h-5 w-px bg-surface-200" />

          <h1 className="text-sm font-semibold text-surface-900">
            交易平台 Agent 评测与优化工作台
          </h1>

          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            Mock Demo
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Scenario filter */}
          <div className="flex items-center gap-1 bg-surface-50 rounded-lg p-0.5">
            {scenarios.map((scenario) => (
              <button
                key={scenario}
                onClick={() => onScenarioChange(scenario)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  selectedScenario === scenario
                    ? 'bg-white text-surface-900 shadow-card'
                    : 'text-surface-500 hover:text-surface-700'
                }`}
              >
                {scenario}
              </button>
            ))}
          </div>

          <div className="h-5 w-px bg-surface-200" />

          {/* Agent version info */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-surface-400" />
              <span className="text-surface-500">V1 当前版本</span>
            </div>
            <span className="text-surface-300">vs</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-400" />
              <span className="text-brand-600 font-medium">V2 候选版本</span>
            </div>
          </div>

          <div className="h-5 w-px bg-surface-200" />

          <button
            onClick={onReset}
            className="inline-flex items-center px-3 py-1.5 text-xs text-surface-500 hover:text-surface-900 hover:bg-surface-50 rounded-lg transition-all"
          >
            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            重置
          </button>
        </div>
      </div>
    </header>
  );
}