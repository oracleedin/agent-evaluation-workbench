interface ScoreBarProps {
  label: string;
  score: number;
  maxScore?: number;
  showValue?: boolean;
}

export default function ScoreBar({
  label,
  score,
  maxScore = 5,
  showValue = true,
}: ScoreBarProps) {
  const percentage = (score / maxScore) * 100;

  const getColor = () => {
    if (score >= 4) return 'bg-emerald-500';
    if (score >= 3) return 'bg-brand-500';
    if (score >= 2) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs text-surface-500">{label}</span>
        {showValue && (
          <span className="text-xs font-semibold text-surface-700">{score}/{maxScore}</span>
        )}
      </div>
      <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${getColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}