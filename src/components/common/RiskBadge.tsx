import type { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel;
}

const levelConfig: Record<RiskLevel, { bg: string; text: string; border: string }> = {
  '低风险': { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
  '中风险': { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
  '高风险': { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
};

export default function RiskBadge({ level }: RiskBadgeProps) {
  const config = levelConfig[level];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}
    >
      {level}
    </span>
  );
}