import type { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel;
}

const levelConfig: Record<RiskLevel, { variant: 'success' | 'warning' | 'danger'; label: string }> = {
  '低风险': { variant: 'success', label: '低风险' },
  '中风险': { variant: 'warning', label: '中风险' },
  '高风险': { variant: 'danger', label: '高风险' },
};

export default function RiskBadge({ level }: RiskBadgeProps) {
  const config = levelConfig[level];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
        config.variant === 'success'
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : config.variant === 'warning'
          ? 'bg-amber-50 text-amber-700 border-amber-200'
          : 'bg-red-50 text-red-700 border-red-200'
      }`}
    >
      {config.label}
    </span>
  );
}