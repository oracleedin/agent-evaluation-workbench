import { useState, useEffect } from 'react';
import type { Scenario } from '../../types';
import { mockCases } from '../../data/mockCases';
import WorkbenchHeader from './WorkbenchHeader';
import CaseListPanel from './CaseListPanel';
import CaseDetailPanel from './CaseDetailPanel';
import AgentComparisonPanel from './AgentComparisonPanel';
import ScoreCardPanel from './ScoreCardPanel';
import BadCasePanel from './BadCasePanel';
import EvaluationDashboard from './EvaluationDashboard';

export default function WorkbenchPage() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('C001');
  const [selectedScenario, setSelectedScenario] = useState<Scenario | '全部'>('全部');
  const [isRunningEvaluation, setIsRunningEvaluation] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredCases = selectedScenario === '全部'
    ? mockCases
    : mockCases.filter(c => c.scenario === selectedScenario);

  const selectedCase = mockCases.find(c => c.id === selectedCaseId) || null;

  useEffect(() => {
    // If selected case is not in filtered list, select first one
    if (!filteredCases.find(c => c.id === selectedCaseId) && filteredCases.length > 0) {
      setSelectedCaseId(filteredCases[0].id);
    }
  }, [selectedScenario, filteredCases, selectedCaseId]);

  const handleScenarioChange = (scenario: Scenario | '全部') => {
    setSelectedScenario(scenario);
  };

  const handleReset = () => {
    setSelectedScenario('全部');
    setSelectedCaseId('C001');
    showToast('Demo 已重置');
  };

  const handleRunEvaluation = () => {
    setIsRunningEvaluation(true);
    setTimeout(() => {
      setIsRunningEvaluation(false);
      showToast('评测完成，已更新看板');
    }, 1000);
  };

  const handleToggleJson = () => {
    setShowJson(!showJson);
  };

  const handleAddToRegression = () => {
    showToast('已加入回归测试集');
  };

  const handleExportReport = () => {
    showToast('评测报告已导出');
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100">
      <WorkbenchHeader
        selectedScenario={selectedScenario}
        onScenarioChange={handleScenarioChange}
        onReset={handleReset}
      />

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel - Case list */}
        <div className="w-[22%] min-w-[200px]">
          <CaseListPanel
            cases={filteredCases}
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            selectedScenario={selectedScenario}
          />
        </div>

        {/* Middle panel - Case detail + Agent comparison */}
        <div className="w-[48%] min-w-[400px] flex flex-col border-l border-slate-200">
          {/* Tabs */}
          <div className="bg-white border-b border-slate-200 px-4">
            <div className="flex gap-4">
              <button className="py-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
                Case 详情
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <CaseDetailPanel selectedCase={selectedCase} />

            {/* Agent comparison section */}
            <div className="border-t border-slate-200 mt-4 pt-4">
              <div className="px-4 pb-2">
                <h3 className="text-sm font-semibold text-slate-900">Agent V1/V2 回答对比</h3>
              </div>
              <AgentComparisonPanel
                agentV1={selectedCase?.agentV1 || null}
                agentV2={selectedCase?.agentV2 || null}
              />
            </div>
          </div>
        </div>

        {/* Right panel - Score + Bad case */}
        <div className="w-[30%] min-w-[280px] flex flex-col border-l border-slate-200">
          {/* Score card section */}
          <div className="border-b border-slate-200">
            <div className="bg-white px-4 py-2 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">多维评分</h3>
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              <ScoreCardPanel
                scoreV1={selectedCase?.agentV1.score || null}
                scoreV2={selectedCase?.agentV2.score || null}
              />
            </div>
          </div>

          {/* Bad case section */}
          <div className="flex-1 flex flex-col">
            <div className="bg-white px-4 py-2 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">Bad Case 归因</h3>
            </div>
            <div className="flex-1 overflow-y-auto">
              <BadCasePanel evaluation={selectedCase?.evaluation || null} />
            </div>
          </div>

          {/* Action buttons */}
          <div className="bg-white border-t border-slate-200 p-3 space-y-2">
            <div className="flex gap-2">
              <button
                onClick={handleRunEvaluation}
                disabled={isRunningEvaluation}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg disabled:opacity-50"
              >
                {isRunningEvaluation ? (
                  <>
                    <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    评测中...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    开始批量评测
                  </>
                )}
              </button>
              <button
                onClick={handleAddToRegression}
                className="inline-flex items-center justify-center px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-300"
              >
                加入回归测试集
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExportReport}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-300"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                导出评测报告
              </button>
              <button
                onClick={handleToggleJson}
                className="inline-flex items-center justify-center px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-300"
              >
                {showJson ? '收起 JSON' : '查看原始 JSON'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom dashboard */}
      <EvaluationDashboard cases={filteredCases} />

      {/* JSON viewer */}
      {showJson && selectedCase && (
        <div className="border-t border-slate-200 bg-slate-800 p-4 max-h-64 overflow-auto">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-white">原始 JSON</h3>
            <button
              onClick={handleToggleJson}
              className="text-slate-400 hover:text-white"
            >
              收起
            </button>
          </div>
          <pre className="text-xs text-slate-300 overflow-x-auto">
            {JSON.stringify(selectedCase, null, 2)}
          </pre>
        </div>
      )}

      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
          {toastMessage}
        </div>
      )}
    </div>
  );
}