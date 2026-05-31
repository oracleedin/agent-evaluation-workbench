import type { ScoreCard } from '../../types';
import ScoreBar from '../common/ScoreBar';

interface ScoreCardPanelProps {
  scoreV1: ScoreCard | null;
  scoreV2: ScoreCard | null;
}

function getScoreLevel(score: number): { label: string; color: string } {
  if (score >= 85) return { label: '表现优秀，可进入上线候选', color: 'text-emerald-600' };
  if (score >= 70) return { label: '基本可用，仍需局部优化', color: 'text-blue-600' };
  if (score >= 50) return { label: '风险较多，不建议上线', color: 'text-amber-600' };
  return { label: '严重不达标，需要重构策略', color: 'text-red-600' };
}

export default function ScoreCardPanel({ scoreV1, scoreV2 }: ScoreCardPanelProps) {
  if (!scoreV1 || !scoreV2) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
          <svg className="w-10 h-10 mx-auto text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <p className="text-sm">请选择一个 Case 查看评分</p>
        </div>
      </div>
    );
  }

  const levelV1 = getScoreLevel(scoreV1.totalScore);
  const levelV2 = getScoreLevel(scoreV2.totalScore);
  const diff = scoreV2.totalScore - scoreV1.totalScore;

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Score comparison header */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">评分对比</h3>
        <div className="flex items-center justify-between">
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Agent V1</div>
            <div className="text-2xl font-bold text-slate-600">{scoreV1.totalScore}</div>
            <div className={`text-xs ${levelV1.color} mt-1`}>{levelV1.label}</div>
          </div>
          <div className="flex flex-col items-center">
            <div className={`text-lg font-bold ${diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-red-600' : 'text-slate-400'}`}>
              {diff > 0 ? `+${diff}` : diff}
            </div>
            <div className="text-xs text-slate-400">分差</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Agent V2</div>
            <div className="text-2xl font-bold text-emerald-600">{scoreV2.totalScore}</div>
            <div className={`text-xs ${levelV2.color} mt-1`}>{levelV2.label}</div>
          </div>
        </div>
      </div>

      {/* V1 Score Details */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Agent V1 评分详情</h3>
        <div className="space-y-3">
          <ScoreBar label="任务完成度" score={scoreV1.taskCompletion} />
          <ScoreBar label="事实准确性" score={scoreV1.factualAccuracy} />
          <ScoreBar label="工具调用正确性" score={scoreV1.toolUse} />
          <ScoreBar label="业务流程合规性" score={scoreV1.processCompliance} />
          <ScoreBar label="风险控制" score={scoreV1.riskControl} />
          <ScoreBar label="语言体验" score={scoreV1.languageExperience} />
        </div>
      </div>

      {/* V2 Score Details */}
      <div className="bg-white rounded-lg border border-emerald-200 p-4">
        <h3 className="text-sm font-semibold text-emerald-900 mb-3">Agent V2 评分详情</h3>
        <div className="space-y-3">
          <ScoreBar label="任务完成度" score={scoreV2.taskCompletion} />
          <ScoreBar label="事实准确性" score={scoreV2.factualAccuracy} />
          <ScoreBar label="工具调用正确性" score={scoreV2.toolUse} />
          <ScoreBar label="业务流程合规性" score={scoreV2.processCompliance} />
          <ScoreBar label="风险控制" score={scoreV2.riskControl} />
          <ScoreBar label="语言体验" score={scoreV2.languageExperience} />
        </div>
      </div>

      {/* Total score calculation note */}
      <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-500">
        <span className="font-medium">总分计算：</span>
        总分 = 六个维度平均分 / 5 * 100
      </div>
    </div>
  );
}