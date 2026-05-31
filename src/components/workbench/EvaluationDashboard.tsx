import type { EvaluationCase } from '../../types';

interface EvaluationDashboardProps {
  cases: EvaluationCase[];
}

function StatCard({
  label,
  value,
  subLabel,
  highlight,
}: {
  label: string;
  value: string | number;
  subLabel?: string;
  highlight?: 'success' | 'warning' | 'danger';
}) {
  const valueColor = highlight === 'success' ? 'text-emerald-600' :
    highlight === 'warning' ? 'text-amber-600' :
    highlight === 'danger' ? 'text-red-600' : 'text-slate-900';

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`text-xl font-bold ${valueColor}`}>{value}</div>
      {subLabel && <div className="text-xs text-slate-400 mt-0.5">{subLabel}</div>}
    </div>
  );
}

export default function EvaluationDashboard({ cases }: EvaluationDashboardProps) {
  if (!cases || cases.length === 0) {
    return (
      <div className="bg-slate-50 border-t border-slate-200 p-4">
        <div className="text-center text-sm text-slate-500 py-4">
          暂无评测数据
        </div>
      </div>
    );
  }

  // Calculate dashboard stats
  const v1Scores = cases.map(c => c.agentV1.score.totalScore);
  const v2Scores = cases.map(c => c.agentV2.score.totalScore);
  const v1Avg = Math.round(v1Scores.reduce((a, b) => a + b, 0) / v1Scores.length);
  const v2Avg = Math.round(v2Scores.reduce((a, b) => a + b, 0) / v2Scores.length);
  const improvement = v2Avg - v1Avg;

  const overallPassRate = Math.round(
    (cases.filter(c => c.agentV2.score.totalScore >= 70).length / cases.length) * 100
  );

  const highRiskCases = cases.filter(c => c.riskLevel === '高风险');
  const highRiskPassRate = highRiskCases.length > 0
    ? Math.round(
        (highRiskCases.filter(c => c.agentV2.score.totalScore >= 70).length / highRiskCases.length) * 100
      )
    : 0;

  const toolCallAccuracy = Math.round(
    (cases.filter(c => c.agentV2.toolCalls.length > 0).length / cases.length) * 100
  );

  const hallucinationRate = Math.round(
    (cases.filter(c => c.evaluation.errorTypes.includes('幻觉回答')).length / cases.length) * 100
  );

  const badCaseCount = cases.filter(c => c.agentV1.score.totalScore < 70).length;

  // Calculate top error types
  const errorTypeCount: Record<string, number> = {};
  cases.forEach(c => {
    c.evaluation.errorTypes.forEach(e => {
      errorTypeCount[e] = (errorTypeCount[e] || 0) + 1;
    });
  });
  const topErrorTypes = Object.entries(errorTypeCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([type, count]) => ({ type, count }));

  return (
    <div className="bg-slate-50 border-t border-slate-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-900">评测看板</h3>
        <span className="text-xs text-slate-500">
          共 {cases.length} 条 Case
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3 mb-4">
        <StatCard label="Agent V1 平均分" value={v1Avg} subLabel="当前版本" />
        <StatCard label="Agent V2 平均分" value={v2Avg} subLabel="候选版本" highlight="success" />
        <StatCard label="V2 提升幅度" value={`+${improvement}`} subLabel="分" highlight={improvement > 0 ? 'success' : undefined} />
        <StatCard label="总体通过率" value={`${overallPassRate}%`} subLabel=">=70 分通过" highlight={overallPassRate >= 70 ? 'success' : 'warning'} />
        <StatCard label="高风险 Case 通过率" value={`${highRiskPassRate}%`} subLabel="高风险场景" highlight={highRiskPassRate >= 60 ? 'success' : 'danger'} />
        <StatCard label="工具调用准确率" value={`${toolCallAccuracy}%`} subLabel="有工具调用" />
        <StatCard label="幻觉率" value={`${hallucinationRate}%`} subLabel="幻觉回答占比" highlight={hallucinationRate < 10 ? 'success' : 'warning'} />
        <StatCard label="Bad Case 数量" value={badCaseCount} subLabel="V1 不达标" highlight={badCaseCount > 0 ? 'danger' : undefined} />
      </div>

      {/* V1 vs V2 comparison bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 mb-4">
        <div className="text-xs text-slate-500 mb-2">V1 vs V2 平均分对比</div>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600">V1: {v1Avg}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-400 rounded-full"
                style={{ width: `${v1Avg}%` }}
              />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-emerald-600">V2: {v2Avg}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${v2Avg}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Top error types */}
      {topErrorTypes.length > 0 && (
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="text-xs text-slate-500 mb-2">Top 错误类型</div>
          <div className="space-y-2">
            {topErrorTypes.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs text-slate-600 w-24 truncate">{item.type}</span>
                <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-400 rounded-full"
                    style={{ width: `${(item.count / cases.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 w-8 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}